import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {domainErrors,splitDomain,DOMAIN_SCHEMAS} from './domain-invariants.mjs';
import {reportErrors} from './report-invariants.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const ajv=new Ajv2020({strict:true,strictRequired:false,allErrors:true});addFormats(ajv);
const validators={};
for(const n of readdirSync(new URL('../schemas',import.meta.url)).filter(n=>n.endsWith('.schema.json')))validators[n.replace('.schema.json','')]=ajv.compile(read('schemas/'+n));
const report=(skill,over={})=>({skill,skill_version:'0.1.0',outcome:'COMPLETO',outcome_reason:'Esempio.',outputs:[],facts:[],sources:[],gaps:[],questions:[],refused_requests:[],pending_decisions:[],...over});

test('every domain schema named for a skill exists',()=>{
 for(const c of Object.values(DOMAIN_SCHEMAS)){assert.ok(validators[c.default],c.default);for(const s of Object.values(c.keys))assert.ok(validators[s],s)}
});

test('domain examples validate against the schema of their skill, alone or bundled',()=>{
 const cases=[['adaptive-learning','examples/adaptive-recommendation.json'],['training-orchestrator','examples/orchestration.json'],['training-certification','examples/dossier.json'],['learning-evaluation','examples/evaluation.json'],['learning-design','examples/course.json'],['assessment-design','examples/assessment.json']];
 for(const [skill,p] of cases){const d=read(p);const r=report(skill,['adaptive-learning','assessment-design'].includes(skill)?{outcome:'PARZIALE',gaps:[{field:'evidenze-o-validazione',status:'MANCANTE',resolved_by:'Evidenze o validazione registrata.'}]}:{});assert.deepEqual(domainErrors(r,d,validators),[],p)}
 const bundle={assessment:read('examples/assessment.json'),rubric:read('examples/rubric.json'),coverageMatrix:read('examples/coverage-matrix.json'),publicAssessment:read('examples/public-assessment.json'),itemExplanations:read('examples/item-explanations.json'),note:'Pacchetto pubblico e riservato separati.'};
 assert.deepEqual(domainErrors(report('assessment-design',{outcome:'PARZIALE',gaps:[{field:'validazione-item',status:'MANCANTE',resolved_by:'Validazione.'}]}),bundle,validators),[]);
 assert.deepEqual(domainErrors(report('learning-design'),{coverageMatrix:read('examples/coverage-matrix.json')},validators),[],'solo matrice');
});

test('domain objects that do not match the schema, or keys outside the schemas, fail',()=>{
 assert.match(domainErrors(report('assessment-design'),{coverageMatrix:read('examples/coverage-matrix.json'),publicPackage:{}},validators).join(),/chiavi non previste.*publicPackage/);
 const o=read('examples/orchestration.json');o.steps[0].actor='strumento-x';assert.match(domainErrors(report('training-orchestrator'),o,validators).join(),/orchestration/);
 assert.match(splitDomain('ai-tutor',{}).error,/non prevede/);
});

test('cross checks: adaptive certainty, evaluation attemptId, summative assessment',()=>{
 const a=read('examples/adaptive-recommendation.json');
 assert.match(domainErrors(report('adaptive-learning'),a,validators).join(),/certainty insufficient senza lacuna/);
 const e=read('examples/evaluation.json');e.attemptId=null;
 assert.match(domainErrors(report('learning-evaluation'),e,validators).join(),/attemptId null senza lacuna/);
 assert.deepEqual(domainErrors(report('learning-evaluation',{outcome:'PARZIALE',gaps:[{field:'attemptId',status:'MANCANTE',resolved_by:'Identificativo del tentativo.'}]}),e,validators),[]);
 const s=read('examples/assessment.json');assert.equal(s.purpose,'summative');
 assert.match(domainErrors(report('assessment-design'),s,validators).join(),/sommativa COMPLETO senza validazione/);
});

test('assessment-design report: final or certifying purpose is never COMPLETO without recorded validation',()=>{
 const r=read('examples/skill-report.assessment-design.json');assert.deepEqual(reportErrors(r),[],'quiz formativo non certificativo');
 r.facts[0].value='Prova finale certificativa';assert.match(reportErrors(r).join(),/prova finale o certificativa COMPLETO/);
});
