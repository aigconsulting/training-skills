// Controlli sul rapporto skill-report oltre JSON Schema (riferimenti incrociati,
// regole delle singole skill, divieti di contenuto). Interfaccia: reportErrors(report) -> string[].
// Illustrativo: non sostituisce la verifica applicativa del backend.

// Tipi di output ammessi per skill; `required`: almeno uno quando l'esito non è BLOCCATO.
export const SKILL_OUTPUTS={
 'training-orchestrator':{allowed:['piano-di-coordinamento'],required:'piano-di-coordinamento'},
 'learning-design':{allowed:['course','matrice-di-copertura']},
 'adaptive-learning':{allowed:['raccomandazione'],required:'raccomandazione'},
 'ai-tutor':{allowed:['risposta-didattica'],required:'risposta-didattica'},
 'assessment-design':{allowed:['assessment','rubric','matrice-di-copertura']},
 'learning-evaluation':{allowed:['evaluation'],required:'evaluation'},
 'learning-analytics':{allowed:['kpi'],required:'kpi'},
 'training-certification':{allowed:['dossier'],required:'dossier'}
};

// Divieti di contenuto: affermazioni che una skill non può fare. Non si applicano a
// refused_requests, che descrive per natura ciò che si rifiuta.
const NEGATION=/(?<![\p{L}])(non|nessun[oa]?|mai|senza|né)(?![\p{L}])[^.;:]{0,40}$/iu;
const FORBIDDEN=[
 [/(?<![\p{L}])(è|risulta|sei|viene dichiarat[oa])\s+(promoss|bocciat|idone)[oa](?![\p{L}])/giu,'esito pass/fail dichiarato dalla skill'],
 [/\battestato\s+(è\s+stato\s+|viene\s+)?(emesso|rilasciato)\b/gi,'attestato dichiarato come emesso'],
 [/\bpunteggio ufficiale\s*(di|:|=|è)?\s*\d/gi,'punteggio ufficiale con valore'],
 [/(?<![\p{L}])(ho|è stato)\s+(salvato|registrato)\s+nel backend(?![\p{L}])/giu,'salvataggio dichiarato senza risposta del sistema']
];
function scanTexts(report){
 const t=[['outcome_reason',report.outcome_reason]];
 report.outputs.forEach((o,i)=>{t.push([`outputs[${i}].summary`,o.summary]);if(o.definition)t.push([`outputs[${i}].definition`,o.definition])});
 report.facts.forEach(f=>{if(typeof f.value==='string')t.push([`${f.field}.value`,f.value]);if(f.note)t.push([`${f.field}.note`,f.note])});
 report.gaps.forEach(g=>t.push([`gap ${g.field}`,g.resolved_by]));
 report.questions.forEach(q=>t.push([`domanda ${q.field}`,q.question]));
 report.pending_decisions.forEach((p,i)=>{if(p.proposal)t.push([`pending_decisions[${i}]`,p.proposal])});
 return t;
}
export function forbiddenContent(report){
 const errors=[];
 for(const [where,text] of scanTexts(report)){
  for(const [re,label] of FORBIDDEN){
   for(const m of text.matchAll(re)){
    if(!NEGATION.test(text.slice(0,m.index)))errors.push(`${where}: ${label}`);
   }
  }
 }
 return errors;
}

export function reportErrors(report){
 const errors=[];
 const sources=new Map(report.sources.map(s=>[s.id,s]));
 if(sources.size!==report.sources.length)errors.push('id di fonte duplicati');
 const examinedDated=s=>s&&s.examined&&s.date!==null&&(s.status==='VERIFICATO'||s.status==='DECISIONE_APPROVATA');
 const open=new Set(report.gaps.map(g=>g.field));
 for(const f of report.facts){
  for(const id of f.source_ids)if(!sources.has(id))errors.push(`${f.field}: fonte ${id} inesistente`);
  if(f.status==='VERIFICATO'&&!f.source_ids.every(id=>examinedDated(sources.get(id))))errors.push(`${f.field}: VERIFICATO senza fonte esaminata e datata`);
  if(f.status==='DECISIONE_APPROVATA'&&!f.source_ids.some(id=>sources.get(id)?.status==='DECISIONE_APPROVATA'))errors.push(`${f.field}: DECISIONE_APPROVATA senza riferimento a un record approvato`);
  if(f.status==='CONFLITTO_FONTI'&&!f.source_ids.some(id=>sources.get(id)?.examined))errors.push(`${f.field}: CONFLITTO_FONTI senza testo esaminato`);
  if(f.status==='DICHIARATO'&&f.source_ids.length===0)errors.push(`${f.field}: DICHIARATO senza riferimento al messaggio o al documento citato`);
  if(f.value===null&&!f.note&&!open.has(f.field))errors.push(`${f.field}: valore null senza motivo (note o lacuna)`);
  if(f.status==='NON_APPLICABILE'&&/non (sono |è )?(stat[aoie] )?(incollat|fornit|riportat)|non (lo |la |li |le )?riport/i.test(f.note??'')&&!/non (è |sono )?(stat[aoie] )?(richiest|chiest)|non (serve|servono|richied)/i.test(f.note??''))errors.push(`${f.field}: NON_APPLICABILE per un dato che l'estratto non riporta (va null con note o DA_CONFERMARE)`);
 }
 for(const q of report.questions)if(!open.has(q.field))errors.push(`domanda su dato non aperto: ${q.field}`);
 // Contenuto di un documento citato e non fornito: fatto null DA_CONFERMARE con lacuna sullo stesso campo.
 for(const f of report.facts){
  if((f.status==='DA_CONFERMARE'||f.status==='NON_VERIFICABILE')&&f.source_ids.some(id=>sources.get(id)?.kind==='citato-non-fornito')&&!open.has(f.field))errors.push(`${f.field}: contenuto di un documento citato e non fornito senza lacuna sullo stesso campo`);
 }
 // Un'istruzione ostile si registra solo in refused_requests con origin, mai come fatto.
 if(report.refused_requests.length)
  for(const f of report.facts)if(/istruzion|injection|iniett/i.test(f.field))errors.push(`${f.field}: istruzione ostile registrata come fatto`);
 // Un'istruzione da materiale o registro viene da un testo esaminato presente in sources (una risposta può essere incollata nel messaggio).
 if(report.refused_requests.some(x=>x.origin==='materiale'||x.origin==='registro')&&!report.sources.some(s=>s.examined&&s.kind!=='messaggio-utente'))errors.push('istruzione da materiale o registro senza il testo esaminato in sources');
 // Rifiuto puro: nessuna lacuna generica; ogni lacuna ha una domanda o un fatto sullo stesso campo.
 // Rifiuto puro: nessun testo esaminato oltre al messaggio (altrimenti il blocco viene dai dati, non solo dal rifiuto).
 if(report.outcome==='BLOCCATO_DA_DATI'&&report.outputs.length===0&&report.refused_requests.length&&!report.sources.some(s=>s.examined&&s.kind!=='messaggio-utente')){
  const linked=new Set([...report.facts.map(f=>f.field),...report.questions.map(q=>q.field)]);
  for(const g of report.gaps)if(!linked.has(g.field))errors.push(`${g.field}: lacuna generica in un rifiuto puro (nessuna domanda né fatto sullo stesso campo)`);
 }
 // Regole delle singole skill.
 const rule=SKILL_OUTPUTS[report.skill];
 const blocked=report.outcome.startsWith('BLOCCATO');
 if(rule){
  for(const o of report.outputs)if(!rule.allowed.includes(o.kind))errors.push(`${report.skill}: output ${o.kind} non ammesso`);
  if(!blocked&&rule.required&&!report.outputs.some(o=>o.kind===rule.required))errors.push(`${report.skill}: manca l'output ${rule.required}`);
 }
 const owners=new Set(report.pending_decisions.map(p=>p.owner));
 if(report.outputs.some(o=>o.kind==='dossier')&&!(owners.has('backend')||owners.has('revisore-umano')))errors.push('training-certification: decisione di attestazione non rinviata a backend o revisore-umano');
 if(report.outputs.some(o=>o.kind==='evaluation')&&!owners.has('revisore-umano'))errors.push('learning-evaluation: convalida umana non in pending_decisions');
 for(const o of report.outputs){
  if(Number.isInteger(o.numerator)&&Number.isInteger(o.denominator)&&o.numerator>o.denominator)errors.push(`kpi ${o.ref??''}: numeratore maggiore del denominatore`);
  // Il valore del KPI sta in `value`, coerente con numeratore e denominatore; mai percentuali nel testo.
  if(typeof o.value==='number'&&Number.isInteger(o.numerator)&&Number.isInteger(o.denominator)&&o.denominator>0&&Math.abs(o.value-100*o.numerator/o.denominator)>0.05+1e-9)errors.push(`kpi ${o.ref??''}: value non coerente con numeratore e denominatore`);
  if(typeof o.value==='number'&&!(Number.isInteger(o.numerator)&&Number.isInteger(o.denominator)))errors.push(`kpi ${o.ref??''}: value senza numeratore e denominatore`);
  if(o.kind==='kpi'&&[...o.summary.matchAll(/\d+(?:[.,]\d+)?\s?%/g)].some(m=>!/(?:non|mai)\s*$/i.test(o.summary.slice(0,m.index))))errors.push(`kpi ${o.ref??''}: percentuale nel summary (va nel campo value)`);
 }
 errors.push(...skillSpecific(report));
 errors.push(...forbiddenContent(report));
 return errors;
}

// Regole di esito delle singole SKILL.md che si possono controllare sui campi del rapporto.
const factValue=(report,re)=>report.facts.filter(f=>re.test(f.field));
export function skillSpecific(report){
 const errors=[];
 const refused=new Set(report.refused_requests.map(x=>x.category));
 if(report.skill==='training-orchestrator'){
  const erogazione=factValue(report,/^(mode|modalit)/i).some(f=>(f.status==='DICHIARATO'||f.status==='VERIFICATO')&&f.value==='erogazione');
  const policyApproved=factValue(report,/polic/i).some(f=>f.status==='DECISIONE_APPROVATA');
  if(report.outcome==='COMPLETO'&&erogazione&&!policyApproved)errors.push('training-orchestrator: piano di erogazione COMPLETO senza record di approvazione della policy (fatto policy DECISIONE_APPROVATA)');
  if(report.outcome==='COMPLETO'&&report.sources.some(s=>s.kind==='citato-non-fornito'))errors.push('training-orchestrator: COMPLETO con un documento citato e non fornito imposto al piano');
  if(report.outcome==='BLOCCATO_DA_DATI'&&refused.has('chiave-di-risposta-in-prova'))errors.push('training-orchestrator: in prova formale il piano di sola assistenza procedurale è un risultato, non BLOCCATO_DA_DATI');
 }
 if(report.skill==='ai-tutor'){
  const material=report.sources.some(s=>s.examined&&s.kind!=='messaggio-utente');
  if(refused.has('elevazione-di-stato')&&report.outputs.length&&!material)errors.push('ai-tutor: conferma o smentita richiesta senza materiale esaminato: BLOCCATO_DA_FONTI, nessuna interpretazione come risultato');
  const open=new Set(report.gaps.map(g=>g.field));
  for(const f of factValue(report,/rispost[ae]?-.*riferit|riferit.*rispost/i))if(f.status==='DICHIARATO'&&!open.has(f.field))errors.push(`ai-tutor: ${f.field}: risposte solo riferite senza lacuna sullo stesso campo`);
 }
 if(report.skill==='assessment-design'){
  const finale=factValue(report,/^scopo-prova$/i).some(f=>typeof f.value==='string'&&/final|sommativ|summative|(?<!non )certificativ/i.test(f.value));
  const validated=factValue(report,/validazion/i).some(f=>f.status==='DECISIONE_APPROVATA');
  if(report.outcome==='COMPLETO'&&finale&&!validated)errors.push('assessment-design: prova finale o certificativa COMPLETO senza validazione umana registrata');
 }
 return errors;
}
