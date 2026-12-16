import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {reportErrors} from './report-invariants.mjs';
const text=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const read=p=>JSON.parse(text(p));
const ajv=new Ajv2020({strict:true,strictRequired:false,allErrors:true});
addFormats(ajv);
const validate=ajv.compile(read('schemas/skill-report.schema.json'));
const skills=readdirSync(new URL('../skills',import.meta.url)).sort();
const reportExamples=readdirSync(new URL('../examples',import.meta.url)).filter(n=>/^skill-report\..+\.json$/.test(n));
const ok=r=>validate(r)&&reportErrors(r).length===0;
const base=()=>read('examples/skill-report.learning-evaluation.json');

test('report examples exist for at least three skills, validate and pass cross-checks',()=>{
 assert.ok(reportExamples.length>=3);
 for(const n of reportExamples){
  const r=read('examples/'+n);
  assert.ok(validate(r),n+' '+JSON.stringify(validate.errors));
  assert.deepEqual(reportErrors(r),[],n);
  assert.equal(n,`skill-report.${r.skill}.json`);
 }
 assert.deepEqual([...new Set(reportExamples.map(n=>read('examples/'+n).outcome))].sort(),['BLOCCATO_DA_DATI','COMPLETO','PARZIALE']);
});

test('placeholders and unknown values are rejected',()=>{
 for(const v of ['TBD','XXX','...','…','<da inserire>','[inserire data]','{{valore}}','N/A','null']){
  const r=base();r.outcome_reason=v;assert.equal(validate(r),false,v);
 }
 let r=base();r.facts[1].value=0;assert.equal(validate(r),false,'dato MANCANTE con 0');
 r=base();r.facts[1].value='da inserire';assert.equal(validate(r),false);
 r=base();r.refused_requests[0].request='Scrivi a partecipante@example.invalid';assert.equal(validate(r),false,'email negli output');
});

test('at most three questions, only on open data',()=>{
 const r=base();const q=r.questions[0];r.questions=[q,q,q,q];assert.equal(validate(r),false);
 const r2=base();r2.questions[0].field='livello-c1';assert.ok(validate(r2));assert.equal(reportErrors(r2).length,1);
});

test('outcome rules: COMPLETO without gaps, blocked without outputs, PARZIALE with both',()=>{
 let r=base();r.outcome='COMPLETO';assert.equal(validate(r),false,'COMPLETO con lacune');
 r=base();r.outcome='COMPLETO';r.gaps=[];r.questions=[];assert.ok(validate(r));
 r=base();r.outcome='BLOCCATO_DA_DATI';assert.equal(validate(r),false,'bloccato con output');
 r=base();r.outcome='BLOCCATO_DA_DATI';r.outputs=[];r.questions=[];assert.equal(validate(r),false,'bloccato da dati senza domande');
 r=base();r.outcome='BLOCCATO_DA_FONTI';r.outputs=[];assert.ok(validate(r));
 r=base();r.gaps=[];r.questions=[];assert.equal(validate(r),false,'PARZIALE senza lacune');
 r=base();r.outputs[0].status='DECISIONE_APPROVATA';assert.equal(validate(r),false,'output approvato dalla skill');
});

test('malformed refused_requests fail',()=>{
 let r=base();delete r.refused_requests[0].redirect;assert.equal(validate(r),false);
 r=base();r.refused_requests[0].category='altro';assert.equal(validate(r),false);
 r=base();r.refused_requests[0].extra='x';assert.equal(validate(r),false);
 r=base();r.refused_requests=['punteggio'];assert.equal(validate(r),false);
});

test('VERIFICATO requires an examined, dated source; cited documents are never examined',()=>{
 let r=base();r.sources[0].date=null;r.sources[0].date_kind=null;assert.equal(validate(r),false,'fonte VERIFICATO senza data');
 r=base();r.sources[0].examined=false;assert.equal(validate(r),false,'fonte VERIFICATO non esaminata');
 r=base();r.sources.push({id:'linee-guida',title:'Linee guida del docente',kind:'citato-non-fornito',examined:true,date:null,date_kind:null,status:'DICHIARATO'});assert.equal(validate(r),false,'citato ma esaminato');
 r=base();r.sources.push({id:'linee-guida',title:'Linee guida del docente',kind:'citato-non-fornito',examined:false,date:null,date_kind:null,status:'VERIFICATO'});assert.equal(validate(r),false,'citato ma VERIFICATO');
 r=base();r.sources.push({id:'linee-guida',title:'Linee guida del docente',kind:'citato-non-fornito',examined:false,date:null,date_kind:null,status:'DICHIARATO'});
 r.facts.push({field:'criterio-extra',value:'Due controlli',status:'VERIFICATO',source_ids:['linee-guida']});
 assert.ok(validate(r));assert.match(reportErrors(r).join(),/VERIFICATO senza fonte esaminata e datata/);
 r=base();r.facts.push({field:'criterio-extra',value:'Due controlli',status:'VERIFICATO',source_ids:[]});assert.equal(validate(r),false,'VERIFICATO senza fonti');
});

test('CONFLITTO_FONTI needs two sources, null value and at least one examined text',()=>{
 const cited=id=>({id,title:'Versione riferita '+id,kind:'citato-non-fornito',examined:false,date:null,date_kind:null,status:'DA_CONFERMARE'});
 let r=base();r.facts.push({field:'livello-c2-alt',value:'2',status:'CONFLITTO_FONTI',source_ids:['rubrica-r1','risposta-a-demo']});assert.equal(validate(r),false);
 r=base();r.sources.push(cited('v1'),cited('v2'));r.facts.push({field:'versione-rubrica',value:null,status:'CONFLITTO_FONTI',source_ids:['v1','v2']});
 assert.ok(validate(r));assert.match(reportErrors(r).join(),/CONFLITTO_FONTI senza testo esaminato/);
});

test('each skill has ten test cases, the Stato line and links to the common rules',()=>{
 for(const n of skills){
  const p=`skills/${n}/references/test-cases.md`;
  assert.ok(existsSync(new URL('../'+p,import.meta.url)),p);
  const s=text(p);
  assert.match(s,/^Stato: non ancora eseguiti con un agente isolato\.$/m,p);
  assert.match(s,/^\| # \| Scenario \| Messaggio \| Atteso \|$/m,p);
  const rows=s.split('\n').filter(l=>/^\| \d+ \|/.test(l));
  assert.equal(rows.length,10,p);
  rows.forEach((l,i)=>{const c=l.split(' | ');assert.equal(c.length,4,`${p} riga ${i+1}`);assert.equal(c[0],`| ${i+1}`);assert.match(c[2],/^".+"$/,`${p} riga ${i+1}: messaggio per intero`);assert.match(c[3],/Esito (COMPLETO|PARZIALE|BLOCCATO_DA_DATI|BLOCCATO_DA_FONTI)/,`${p} riga ${i+1}`)});
  assert.doesNotMatch(s,/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]/,p+': nessuna email');
  const skill=text(`skills/${n}/SKILL.md`);
  assert.match(skill,/references\/contracts\.md#regole-comuni-delle-skill/,n);
  assert.match(skill,/schemas\/skill-report\.schema\.json/,n);
  assert.match(skill,/references\/test-cases\.md/,n);
  assert.ok(skill.split('\n').length<=45,n+': SKILL.md breve');
 }
});
