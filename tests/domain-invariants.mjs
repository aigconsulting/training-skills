// Controlli sull'oggetto di dominio prodotto accanto al rapporto skill-report.
// Interfaccia: domainErrors(report, domain, validators) -> string[]; `validators` mappa
// il nome dello schema (senza .schema.json) a una funzione di validazione Ajv compilata.
// Illustrativo: non sostituisce la verifica applicativa del backend.

// Schema di default per skill e chiavi ammesse quando il file raccoglie più oggetti.
export const DOMAIN_SCHEMAS={
 'adaptive-learning':{default:'adaptive-recommendation',keys:{adaptiveRecommendation:'adaptive-recommendation'}},
 'training-orchestrator':{default:'orchestration',keys:{orchestration:'orchestration'}},
 'training-certification':{default:'dossier',keys:{dossier:'dossier'}},
 'learning-evaluation':{default:'evaluation',keys:{evaluation:'evaluation'}},
 'learning-design':{default:'course',keys:{course:'course',coverageMatrix:'coverage-matrix'}},
 'assessment-design':{default:'assessment',keys:{assessment:'assessment',rubric:'rubric',coverageMatrix:'coverage-matrix',publicAssessment:'public-assessment',itemExplanations:'item-explanations'}}
};

// Restituisce [[schema, oggetto, percorso]] oppure un errore di forma.
export function splitDomain(skill,domain){
 const conf=DOMAIN_SCHEMAS[skill];
 if(!conf)return {error:`${skill}: la skill non prevede un oggetto di dominio`};
 if(domain===null||typeof domain!=='object'||Array.isArray(domain))return {error:'oggetto di dominio non è un oggetto JSON'};
 const keys=Object.keys(domain);
 const bundle=keys.some(k=>k in conf.keys);
 if(!bundle)return {parts:[[conf.default,domain,'']]};
 const parts=[];const extra=[];
 for(const k of keys){
  if(k==='note'){if(typeof domain.note!=='string'||!domain.note.trim())extra.push('note');continue}
  if(k in conf.keys)parts.push([conf.keys[k],domain[k],k]);else extra.push(k);
 }
 if(extra.length)return {error:`chiavi non previste nell'oggetto di dominio di ${skill}: ${extra.join(', ')} (ammesse: ${Object.keys(conf.keys).join(', ')}, note)`};
 return {parts};
}

export function domainErrors(report,domain,validators){
 const errors=[];
 const split=splitDomain(report.skill,domain);
 if(split.error)return [split.error];
 for(const [schema,obj,path] of split.parts){
  const v=validators[schema];
  if(!v){errors.push(`schema ${schema} non disponibile`);continue}
  if(!v(obj))for(const e of v.errors??[])errors.push(`${schema}${path?' ('+path+')':''}${e.instancePath} ${e.message}`);
 }
 const get=name=>split.parts.filter(([s])=>s===name).map(([,o])=>o);
 const open=report.gaps.map(g=>g.field);
 // adaptive-learning: certainty insufficient ⇒ almeno una lacuna nel rapporto.
 for(const a of get('adaptive-recommendation'))
  for(const o of a.objectives??[])if(o.certainty==='insufficient'&&open.length===0)errors.push(`adaptive-learning: obiettivo ${o.objectiveId} con certainty insufficient senza lacuna in gaps`);
 // learning-evaluation: attemptId null ⇒ lacuna sul tentativo.
 for(const e of get('evaluation'))if(e.attemptId===null&&!open.some(f=>/attempt|tentativ/i.test(f)))errors.push('learning-evaluation: attemptId null senza lacuna sul tentativo');
 // assessment-design: prova sommativa mai COMPLETO senza validazione registrata.
 const validated=report.facts.some(f=>/validazion/i.test(f.field)&&f.status==='DECISIONE_APPROVATA');
 if(report.skill==='assessment-design'&&report.outcome==='COMPLETO'&&!validated&&[...get('assessment'),...get('coverage-matrix')].some(a=>a.purpose==='summative'))errors.push('assessment-design: prova sommativa COMPLETO senza validazione umana registrata');
 return errors;
}
