import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import YAML from 'yaml';
import {checkReadiness} from './reference-gate.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const names=['training-orchestrator','learning-design','adaptive-learning','ai-tutor','assessment-design','learning-evaluation','learning-analytics','training-certification'];
const ajv=new Ajv2020({strict:true,strictRequired:false,allErrors:true});
addFormats(ajv);
const validators={};
for(const n of readdirSync(new URL('../schemas',import.meta.url)).filter(n=>n.endsWith('.schema.json'))){validators[n.replace('.schema.json','')]=ajv.compile(read('schemas/'+n))}
test('all eight Agent Skills have discoverable metadata and matching names',()=>{
 assert.deepEqual(readdirSync(new URL('../skills',import.meta.url)).sort(),[...names].sort());
 for(const n of names){
  const s=readFileSync(new URL('../skills/'+n+'/SKILL.md',import.meta.url),'utf8');
  const match=s.match(/^---\n([\s\S]*?)\n---\n/);assert.ok(match,n);
  const meta=YAML.parse(match[1]);assert.equal(meta.name,n);assert.match(n,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(meta.description.length>0&&meta.description.length<=1024);assert.ok(s.slice(match[0].length).trim().length>300);
 }
});
test('all draft examples validate; source references and objectives resolve',()=>{
 for(const n of ['course','assessment','rubric','evaluation','progress','adaptive-recommendation','dossier','orchestration','coverage-matrix','public-assessment','item-explanations']){const validate=validators[n];assert.ok(validate(read('examples/'+n+'.json')),JSON.stringify(validate.errors))}
 const c=read('examples/course.json'),a=read('examples/assessment.json'),r=read('examples/rubric.json');
 for(const m of c.modules){assert.ok(m.objectiveIds.every(id=>c.objectives.some(o=>o.id===id)));assert.ok(m.prerequisiteIds.every(id=>c.modules.some(x=>x.id===id)))}
 for(const i of a.items){assert.ok(i.objectiveIds.every(id=>c.objectives.some(o=>o.id===id)));assert.ok(i.sourceRefs.every(id=>c.modules.some(m=>m.sourceRefs.includes(id))));if(i.type==='single-choice')assert.equal(i.options.filter(o=>o.id===i.correctOptionId).length,1);else assert.equal(i.rubricId,r.id)}
});
test('public package without keys, reserved package with keys and explanations, coverage matrix with identifiers only',()=>{
 const a=read('examples/assessment.json'),pub=read('examples/public-assessment.json'),ex=read('examples/item-explanations.json');
 assert.deepEqual(pub.items.map(i=>i.id),a.items.map(i=>i.id));
 const withKey=structuredClone(pub);withKey.items[0].correctOptionId='a';assert.equal(validators['public-assessment'](withKey),false,'chiave nel pacchetto pubblico');
 const withRubric=structuredClone(pub);withRubric.items[1].rubricId='r1';assert.equal(validators['public-assessment'](withRubric),false,'rubrica nel pacchetto pubblico');
 assert.ok(ex.explanations.every(e=>a.items.some(i=>i.id===e.itemId)));const ex2=structuredClone(ex);ex2.reserved=false;assert.equal(validators['item-explanations'](ex2),false);
 const m=read('examples/coverage-matrix.json');assert.ok(m.rows.every(r=>a.items.some(i=>r.itemIds.includes(i.id))));
 const only={id:'blueprint',courseId:null,courseVersion:null,purpose:null,status:'draft',rows:[{objectiveId:'o1',objectiveText:null,moduleIds:[],itemIds:[],evidence:null,format:null,sourceRefs:[]}]};
 assert.ok(validators['coverage-matrix'](only),'matrice con i soli identificativi');
 only.status='approved';assert.equal(validators['coverage-matrix'](only),false);
 only.status='draft';only.rows=[];assert.equal(validators['coverage-matrix'](only),false);
});
test('invalid structures fail closed',()=>{
 const a=read('examples/assessment.json');delete a.items[0].correctOptionId;assert.equal(validators.assessment(a),false);
 const e=read('examples/evaluation.json');e.reviewRequired=false;assert.equal(validators.evaluation(e),false);e.reviewRequired=true;e.officialPercent=100;assert.equal(validators.evaluation(e),false);
 const c=read('examples/course.json');c.policy.passingPercent=101;assert.equal(validators.course(c),false);
 assert.equal(validators.certificate({status:'issued'}),false);
});
test('domain schemas never force invented values',()=>{
 const c=read('examples/course.json');assert.equal(c.policy.passingPercent,null,'nessuna soglia arbitraria nell esempio');
 delete c.policy;assert.ok(validators.course(c),'bozza senza policy');
 c.status='approved';assert.equal(validators.course(c),false,'corso approvato senza policy');
 const c2=read('examples/course.json');c2.status=c2.policy.status='approved';assert.equal(validators.course(c2),false,'policy approvata senza soglia');
 c2.policy.passingPercent=80;assert.ok(validators.course(c2));
 const e=read('examples/evaluation.json');e.attemptId=null;assert.ok(validators.evaluation(e),'tentativo ignoto = null');
 const d=read('examples/dossier.json');d.issuedAt='2026-12-10T10:00:00Z';assert.equal(validators.dossier(d),false,'il dossier non è un attestato');
 const d3=read('examples/dossier.json');assert.deepEqual(d3.reviewRefs,['review-1']);delete d3.reviewRefs;assert.ok(validators.dossier(d3),'reviewRefs facoltativo');d3.reviewRefs=['review 1'];assert.equal(validators.dossier(d3),false,'riferimento non opaco');
 const d2=read('examples/dossier.json');d2.validity='tre anni';assert.ok(validators.dossier(d2));d2.status='approved';assert.equal(validators.dossier(d2),false);
 const a=read('examples/adaptive-recommendation.json');const r=a.objectives[0].recommendation;a.objectives[0].recommendation=[...r,...r];assert.equal(validators['adaptive-recommendation'](a),false,'al massimo tre interventi');
 const a2=read('examples/adaptive-recommendation.json');a2.objectives[1].certainty='sufficient';assert.equal(validators['adaptive-recommendation'](a2),false,'senza evidenze certainty insufficient');
 const a3=read('examples/adaptive-recommendation.json');a3.objectives[0].recommendation[0].certifying=true;assert.equal(validators['adaptive-recommendation'](a3),false);
 const o=read('examples/orchestration.json');o.steps[0].actor='tool-x';assert.equal(validators.orchestration(o),false);
 assert.equal(validators.certificate({id:'demo',learnerId:'opaque',courseId:'c',courseVersion:'1.0.0',policyVersion:'1.0.0',kind:'completion-attestation',issuedAt:'2026-01-01T10:00:00Z',status:'issued',evidenceRefs:['ev-1']}),true);
});
test('illustrative gate denies draft, visits alone, pending review, wrong versions, low scores and ambiguous results',()=>{
 const c=read('examples/course.json'),p=read('examples/progress.json'),a=read('examples/assessment.json');
 assert.equal(checkReadiness(c,p,[a]),false);
 c.status=c.policy.status=a.status='approved';c.policy.passingPercent=80;// valore del test, non una scelta
 p.visitedModuleIds=['m1','m2'];
 assert.equal(checkReadiness(c,p,[a]),false);
 p.completedModuleIds=['m1','m2'];p.results=[{assessmentId:'final',assessmentVersion:a.version,attemptId:'demo-1',earnedPoints:1000,maxPoints:1000,state:'pending-review',reviewRequired:true}];
 assert.equal(checkReadiness(c,p,[a]),false);
 p.results[0].state='validated';assert.equal(checkReadiness(c,p,[a]),false);
 p.results[0].humanReviewRef='review-1';p.results[0].earnedPoints=799;assert.equal(checkReadiness(c,p,[a]),false);
 p.results[0].earnedPoints=800;assert.equal(checkReadiness(c,p,[a]),true);
 p.results[0].earnedPoints=1001;assert.equal(checkReadiness(c,p,[a]),false);p.results[0].earnedPoints=800;
 p.courseVersion='9.0.0';assert.equal(checkReadiness(c,p,[a]),false);
 p.courseVersion=c.version;p.results.push({...p.results[0],attemptId:'demo-2'});assert.equal(checkReadiness(c,p,[a]),false);
});
