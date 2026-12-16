// Controlli sul rapporto skill-report oltre JSON Schema (riferimenti incrociati).
// Illustrativo: non sostituisce la verifica applicativa del backend.
export function reportErrors(report){
 const errors=[];
 const sources=new Map(report.sources.map(s=>[s.id,s]));
 if(sources.size!==report.sources.length)errors.push('id di fonte duplicati');
 const examinedDated=s=>s&&s.examined&&s.date!==null&&s.status==='VERIFICATO';
 for(const f of report.facts){
  for(const id of f.source_ids)if(!sources.has(id))errors.push(`${f.field}: fonte ${id} inesistente`);
  if(f.status==='VERIFICATO'&&!f.source_ids.every(id=>examinedDated(sources.get(id))))errors.push(`${f.field}: VERIFICATO senza fonte esaminata e datata`);
  if(f.status==='CONFLITTO_FONTI'&&!f.source_ids.some(id=>sources.get(id)?.examined))errors.push(`${f.field}: CONFLITTO_FONTI senza testo esaminato`);
 }
 const open=new Set(report.gaps.map(g=>g.field));
 for(const q of report.questions)if(!open.has(q.field))errors.push(`domanda su dato non aperto: ${q.field}`);
 return errors;
}
