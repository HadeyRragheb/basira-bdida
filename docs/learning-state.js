// Old version-1 backups remain valid; new per-question answers are optional.
export function readLessonAnswers(value,questions){
  const result={};
  if(!value||typeof value!=='object')return result;
  for(const q of questions){
    const a=value[q.id];if(!a||typeof a!=='object')continue;
    const valid=Number.isInteger(a.choice)&&a.choice>=0&&a.choice<q.options.length;
    result[q.id]={...(valid?{choice:a.choice}:{}),hint:!!a.hint,checked:valid&&a.checked===true};
  }
  return result;
}
