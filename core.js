export function evaluate(q, raw) {
  if (raw === null || raw === undefined || String(raw).trim() === '') return { valid:false, message:'Enter or select an answer first.' };
  if (q.type === 'choice') {
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 0 || n >= q.options.length) return {valid:false,message:'Select an available answer.'};
    return {valid:true,correct:n === q.answer,value:n};
  }
  const s = String(raw).trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s) || !Number.isFinite(Number(s))) return {valid:false,message:`Enter a finite number only, in ${q.unit}. Do not type units.`};
  const value = Number(s);
  return {valid:true,correct:Math.abs(value - q.answer) <= q.tolerance + Number.EPSILON * Math.max(1,Math.abs(q.answer)) * 4,value};
}
export function statistics(attempts, chapters) {
  const rows = chapters.map(c => {
    const a = attempts.filter(x=>x.topic===c.id), correct = a.filter(x=>x.correct).length;
    return {...c,total:a.length,correct,incorrect:a.length-correct,accuracy:a.length?correct/a.length:null};
  });
  const practiced=rows.filter(r=>r.total);
  const weak=[...practiced].sort((a,b)=>a.accuracy-b.accuracy || a.number-b.number)[0] || null;
  const strong=[...practiced].sort((a,b)=>b.accuracy-a.accuracy || a.number-b.number)[0] || null;
  const next=weak && weak.accuracy < .8 ? weak : rows.find(r=>!r.total) || weak || rows[0];
  const correct=attempts.filter(a=>a.correct).length;
  return {total:attempts.length,correct,incorrect:attempts.length-correct,accuracy:attempts.length?correct/attempts.length:null,rows,weak,strong,next};
}
export const STORAGE_KEY='ce341_progress_v2';
// Mix question types and prefer items omitted from the previous quiz. The bank
// itself stays unchanged; only a new attempt's selection/order is randomized.
export function selectQuizQuestions(pool,previousIds=[],random=Math.random){
 const shuffle=list=>{
  const copy=[...list];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
 };
 const size=Math.min(10,pool.length),previous=new Set(previousIds);
 const choices=pool.filter(q=>q.type==='choice'),numbers=pool.filter(q=>q.type==='numeric');
 let choiceCount=Math.round(size*choices.length/Math.max(1,pool.length));
 if(choices.length&&numbers.length&&size>1)choiceCount=Math.max(1,Math.min(size-1,choiceCount));
 choiceCount=Math.max(size-numbers.length,Math.min(choices.length,choiceCount));
 const take=(list,n)=>[...shuffle(list.filter(q=>!previous.has(q.id))),...shuffle(list.filter(q=>previous.has(q.id)))].slice(0,n);
 return shuffle([...take(choices,choiceCount),...take(numbers,size-choiceCount)]);
}
export function emptyState(){return {version:2,attempts:[],quizzes:[],practice:{topic:'open',index:0,bankVersion:'r2',drafts:{},checked:{},hints:{},rounds:{}},quizDraft:null,quizSelections:{}};}
// Select the most recently answered round per topic without deleting history.
// Older records have no round IDs: split them at mode changes or repeated questions.
export function latestAttemptProgress(attempts){
 const groups=new Map(),latest=new Map();
 for(const [index,a] of attempts.entries()){
  const topic=a.topic,explicit=a.mode==='quiz'?a.quizId:a.roundId;
  let key;
  if(explicit)key=JSON.stringify([topic,a.mode||'practice',explicit]);
  else{
   const prior=latest.get(topic),group=groups.get(prior);
   const same=group?.legacy&&group.mode===a.mode&&(a.mode!=='quiz'||group.date===a.date)&&!group.answers.has(a.questionId);
   key=same?prior:JSON.stringify([topic,'legacy',index]);
  }
  if(!groups.has(key))groups.set(key,{legacy:!explicit,mode:a.mode,date:a.date,answers:new Map()});
  groups.get(key).answers.set(a.questionId,a);latest.set(topic,key);
 }
 return [...latest.values()].flatMap(key=>[...groups.get(key).answers.values()]);
}
export function activeProgress(attempts,quizzes,questions){
  const bank=new Map(questions.map(q=>[q.id,q]));
  return {
    attempts:attempts.filter(a=>bank.get(a.questionId)?.topic===a.topic&&typeof a.correct==='boolean'),
    quizzes:quizzes.filter(q=>q.results.length>0&&new Set(q.results.map(a=>a.questionId)).size===q.results.length&&q.results.every(a=>bank.get(a.questionId)?.topic===q.topic))
  };
}
export function validateState(value) {
  if (!value || value.version!==2 || !Array.isArray(value.attempts) || !Array.isArray(value.quizzes)) throw Error('Unsupported progress format');
  if (!value.attempts.every(a=>a && typeof a.topic==='string' && typeof a.correct==='boolean' && typeof a.date==='string')) throw Error('Invalid saved attempts');
  const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
  const answer=x=>x===null||typeof x==='string'||typeof x==='boolean'||(typeof x==='number'&&Number.isFinite(x));
  if(value.quizzes.some(q=>!q || typeof q.id!=='string' || typeof q.topic!=='string' || typeof q.date!=='string' || !Array.isArray(q.results) || !q.results.length || q.results.some(a=>!a || typeof a.questionId!=='string' || typeof a.correct!=='boolean' || !Number.isFinite(a.value))))throw Error('Invalid saved quiz');
  if(value.practice!==undefined && (!object(value.practice) || ['drafts','checked','hints'].some(k=>value.practice[k]!==undefined&&!object(value.practice[k]))))throw Error('Invalid practice progress');
  if(value.practice?.drafts && Object.values(value.practice.drafts).some(x=>!answer(x)))throw Error('Invalid saved answer');
  if(value.practice?.checked && Object.values(value.practice.checked).some(a=>!object(a)||typeof a.correct!=='boolean'||!Number.isFinite(a.value)))throw Error('Invalid checked answer');
  if(value.practice?.rounds!==undefined&&(!object(value.practice.rounds)||Object.values(value.practice.rounds).some(id=>typeof id!=='string'||!id)))throw Error('Invalid practice rounds');
  if(value.quizDraft!==undefined && value.quizDraft!==null && (!object(value.quizDraft)||typeof value.quizDraft.id!=='string'||typeof value.quizDraft.topic!=='string'||!Array.isArray(value.quizDraft.ids)||!object(value.quizDraft.answers)))throw Error('Invalid unfinished quiz');
  if(value.quizDraft && Object.values(value.quizDraft.answers).some(x=>!answer(x)))throw Error('Invalid quiz answer');
  const fallback=emptyState();
  return {...fallback,...value,practice:{...fallback.practice,...value.practice,bankVersion:value.practice?.bankVersion||'legacy'}};
}
