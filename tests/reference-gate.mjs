// Illustrative fail-closed gate for already authenticated, validated and trusted records.
export function checkReadiness(course,progress,approvedAssessments){
 if(course.status!=='approved'||course.policy.status!=='approved')return false;
 if(progress.courseId!==course.id||progress.courseVersion!==course.version)return false;
 const policy=course.policy;
 if(!policy.requiredModuleIds.length||!policy.requiredAssessmentIds.length)return false;
 if(!policy.requiredModuleIds.every(id=>course.modules.some(m=>m.id===id)&&progress.completedModuleIds.includes(id)))return false;
 return policy.requiredAssessmentIds.every(id=>{
  const assessments=approvedAssessments.filter(a=>a.id===id&&a.courseId===course.id&&a.courseVersion===course.version&&a.status==='approved'&&a.purpose==='summative');
  if(assessments.length!==1)return false;
  const a=assessments[0];
  const results=progress.results.filter(r=>r.assessmentId===id&&r.assessmentVersion===a.version&&r.state==='validated');
  // No implicit selection policy: ambiguity fails closed.
  if(results.length!==1)return false;
  const r=results[0];
  return (!(r.reviewRequired||a.items.some(i=>i.type==='open'))||!!r.humanReviewRef)&&Number.isInteger(r.earnedPoints)&&Number.isInteger(r.maxPoints)&&r.maxPoints>0&&r.earnedPoints>=0&&r.earnedPoints<=r.maxPoints&&100*r.earnedPoints>=policy.passingPercent*r.maxPoints;
 });
}
