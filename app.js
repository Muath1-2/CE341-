import {chapters,questions,practiceTopics} from './bank.js';
import {installSelectionActions,latinDigits} from './pdf-tools.js';
import {evaluate,statistics,emptyState,validateState,STORAGE_KEY,activeProgress,latestAttemptProgress,selectQuizQuestions} from './core.js';
import {createReadingProgress,createReadingTools} from './reading-tools.js';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const studyStorage=globalThis.__CE341AccountStorage||{getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)};
const titles={home:'Learning Overview',library:'Course Library',practice:'Guided Practice',quiz:'Quiz Mode',dashboard:'Learning Dashboard'};
let state=emptyState(), page='home', recommended='open', displayedQuiz=null;
let progressReadable=true;
function warn(message){$('saveStatus').textContent=message;$('saveStatus').setAttribute('role','alert');}
try {
  const saved=studyStorage.getItem(STORAGE_KEY);
  if(saved) state=validateState(JSON.parse(saved));
  else {
    const old=JSON.parse(studyStorage.getItem('ce341_attempts')||'[]');
    if(Array.isArray(old)) state.attempts=old.filter(a=>a&&typeof a.correct==='boolean').map((a,i)=>({...a,id:'legacy-'+i,topic:a.topic==='critical'?'energy':a.topic,mode:'legacy',date:a.date||new Date().toISOString()}));
  }
} catch {progressReadable=false;warn('Saved progress could not be read. The original data has been left untouched. New work is held in memory for this session.');}
let writesAllowed=progressReadable;
function save(){
  if(!writesAllowed){$('saveStatus').textContent='Session only · saved progress could not be read';return;}
  try{studyStorage.setItem(STORAGE_KEY,JSON.stringify(state));$('saveStatus').textContent='✓ Progress saved automatically';$('saveStatus').setAttribute('role','status');}
  catch{warn('Progress cannot be saved on this device. New work is held in memory for this session.');}
}
const questionById=id=>questions.find(q=>q.id===id);
const pool=topic=>questions.filter(q=>q.topic===topic);
function normalize(){
  if(!state.quizSelections||typeof state.quizSelections!=='object'||Array.isArray(state.quizSelections))state.quizSelections={};
  if(!practiceTopics.some(c=>c.id===state.practice.topic)){state.practice.topic='open';state.practice.index=0;}
  delete state.practice.difficulty;state.practice.bankVersion='r2';
  if(!Number.isInteger(state.practice.index)||state.practice.index<0||state.practice.index>=pool(state.practice.topic).length)state.practice.index=0;
  for(const key of ['drafts','checked','hints']) if(!state.practice[key]||typeof state.practice[key]!=='object')state.practice[key]={};
  // Give an existing, partially answered practice round a stable ID. Only add
  // metadata to matching practice records; never change an answer or quiz score.
  for(const chapter of practiceTopics){
    const checked=pool(chapter.id).filter(q=>state.practice.checked[q.id]);
    if(!checked.length||state.practice.rounds[chapter.id])continue;
    const records=checked.map(q=>[...state.attempts].reverse().find(a=>a.mode==='practice'&&a.questionId===q.id&&a.topic===chapter.id&&a.correct===state.practice.checked[q.id].correct&&a.value===state.practice.checked[q.id].value)).filter(Boolean);
    const id=records.find(a=>a.roundId)?.roundId||crypto.randomUUID();state.practice.rounds[chapter.id]=id;
    for(const a of records)if(!a.roundId)a.roundId=id;
  }
  const d=state.quizDraft;
  if(d){
    const compatible=practiceTopics.some(c=>c.id===d.topic)&&Array.isArray(d.ids)&&d.ids.length>0&&new Set(d.ids).size===d.ids.length&&d.ids.every(id=>questionById(id)?.topic===d.topic)&&d.answers;
    if(!compatible){if(!Array.isArray(state.archivedQuizDrafts))state.archivedQuizDrafts=[];state.archivedQuizDrafts.push(d);state.quizDraft=null;}
    else{delete d.difficulty;state.quizSelections[d.topic]=[...d.ids];}
  }
  const active=activeProgress(state.attempts,state.quizzes,questions);
  if(displayedQuiz&&!active.quizzes.some(q=>q.id===displayedQuiz.id))displayedQuiz=null;
}
normalize();save();
function go(next,focus=true){
  if(!titles[next])next='home';page=next;
  if(next!=='library')fullscreen?.exit();
  $('main').classList.toggle('reader-wide',next==='library'&&!$('lectureViewer').hidden);
  document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!==next);
  if(next==='library'&&pdfDoc&&$('pdfZoom').value==='fit')reader?.layout();
  document.querySelectorAll('.nav').forEach(b=>{b.classList.toggle('active',b.dataset.page===next);b.setAttribute('aria-current',b.dataset.page===next?'page':'false');});
  $('heading').textContent=titles[next];
  $('siteFooter').textContent='CE341 Study Tutor'+(['practice','quiz'].includes(next)?'':' · Developed by Muath Hamad');
  if(next==='practice')renderPractice();
  if(next==='quiz')renderQuiz();
  renderDashboard();
  if(location.hash!=='#'+next)history.replaceState(null,'','#'+next);
  if(focus)$('heading').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.page||b.dataset.go)go(b.dataset.page||b.dataset.go);
  if(b.dataset.study&&practiceTopics.some(c=>c.id===b.dataset.study)){state.practice.topic=b.dataset.study;state.practice.index=0;save();go('practice');}
  if(b.dataset.lecture)openLecture(b.dataset.lecture,b.dataset.sourcepage?Number(b.dataset.sourcepage):null,b.dataset.alternate==='true',b.dataset.variant==='additional');
  if(b.dataset.review){displayedQuiz=state.quizzes.find(q=>q.id===b.dataset.review);go('quiz');$('quizWork').scrollIntoView({behavior:'smooth'});}
  if(b.dataset.resumequiz){displayedQuiz=null;go('quiz');$('quizWork').scrollIntoView({behavior:'smooth'});}
});
function answerText(q){return q.type==='choice'?q.options[q.answer]:`${Number(q.answer.toPrecision(8))} ${q.unit} (±${q.tolerance} ${q.unit})`;}
function inputs(q,name,value,disabled=false){
  if(q.type==='choice')return q.options.map((s,i)=>`<label class="answer"><input type="radio" name="${name}" value="${i}" ${String(value)===String(i)?'checked':''} ${disabled?'disabled':''}>${esc(s)}</label>`).join('');
  return `<label class="answer">Your answer (${esc(q.unit)}) <input type="text" inputmode="decimal" name="${name}" value="${esc(value??'')}" ${disabled?'disabled':''} autocomplete="off" aria-describedby="tolerance-${q.id}"></label><p class="muted small" id="tolerance-${q.id}">Use at least 3 significant figures. Enter a number only; units: ${esc(q.unit)}. Absolute tolerance: ±${q.tolerance} ${esc(q.unit)}. Scientific notation is accepted.</p>`;
}
function feedback(q,result){return `<b>${result.correct?'✓ Correct':'✕ Incorrect'}</b><p>Your answer: ${esc(q.type==='choice'?q.options[result.value]:result.value+' '+q.unit)}</p><p>Correct answer: ${esc(answerText(q))}</p><p>${esc(q.explanation)}</p>`;}
function renderPractice(){
  const p=state.practice, list=pool(p.topic), q=list[p.index], checked=p.checked[q.id];
  $('practiceTopic').value=p.topic;
  $('counter').textContent=`Question ${p.index+1} of ${list.length} · ${list.filter(x=>p.checked[x.id]).length} checked in this round`;
  $('practiceProgress').style.width=`${list.filter(x=>p.checked[x.id]).length/list.length*100}%`;
  $('questionText').textContent=q.prompt;$('answers').innerHTML=inputs(q,'practiceAnswer',p.drafts[q.id],!!checked);
  $('practiceError').textContent='';$('hint').hidden=!p.hints[q.id];$('hint').textContent='Hint: '+q.hint;
  $('feedback').hidden=!checked;if(checked){$('feedback').innerHTML=feedback(q,checked);$('feedback').className='feedback '+(checked.correct?'correct':'wrong');}
  $('checkAnswer').disabled=!!checked;$('checkAnswer').textContent=checked?'Answer saved':'Check answer';
  $('prevQuestion').disabled=p.index===0;$('nextQuestion').disabled=p.index===list.length-1;
}
$('practiceTopic').onchange=()=>{state.practice.topic=$('practiceTopic').value;state.practice.index=0;save();renderPractice();};
$('answers').addEventListener('input',e=>{const q=pool(state.practice.topic)[state.practice.index];state.practice.drafts[q.id]=e.target.value;save();});
$('practiceForm').onsubmit=e=>{
  e.preventDefault();const p=state.practice,q=pool(p.topic)[p.index];if(p.checked[q.id])return;
  const raw=q.type==='choice'?$('answers').querySelector('input:checked')?.value:$('answers').querySelector('input').value;
  const result=evaluate(q,raw);if(!result.valid){$('practiceError').textContent=result.message;return;}
  p.drafts[q.id]=raw;p.checked[q.id]=result;
  const roundId=state.practice.rounds[q.topic]??=crypto.randomUUID();
  state.attempts.push({id:crypto.randomUUID(),questionId:q.id,topic:q.topic,correct:result.correct,value:result.value,mode:'practice',roundId,date:new Date().toISOString()});save();renderPractice();renderDashboard();
};
$('showHint').onclick=()=>{const q=pool(state.practice.topic)[state.practice.index];state.practice.hints[q.id]=true;save();$('hint').textContent='Hint: '+q.hint;$('hint').hidden=false;};
for(const [id,delta] of [['prevQuestion',-1],['nextQuestion',1]])$(id).onclick=()=>{state.practice.index=Math.max(0,Math.min(pool(state.practice.topic).length-1,state.practice.index+delta));save();renderPractice();};
$('restartPractice').onclick=()=>{
  if(!confirm('Begin a new round for this chapter? Your saved attempt history will be kept.'))return;
  for(const q of pool(state.practice.topic))for(const key of ['drafts','checked','hints'])delete state.practice[key][q.id];
  state.practice.rounds[state.practice.topic]=crypto.randomUUID();
  state.practice.index=0;state.practice.bankVersion='r2';save();renderPractice();
};
function renderQuiz(){
  const d=state.quizDraft;
  if(d&&!displayedQuiz){
    $('quizTopic').value=d.topic;$('quizNotice').textContent=d.ids.length===10?'Your 10-question quiz is saved automatically. Return here to continue.':`Your saved ${d.ids.length}-question quiz is preserved. New quizzes contain 10 questions; continue this attempt or start a new quiz.`;
    $('quizWork').innerHTML=`<form id="quizForm" class="card"><h2>${esc(chapters.find(c=>c.id===d.topic).name)} · Quiz</h2>${d.ids.map((id,i)=>{const q=questionById(id);return `<div class="quiz-question"><h3>${i+1}. ${esc(q.prompt)}</h3>${inputs(q,q.id,d.answers[q.id])}</div>`;}).join('')}<p id="quizError" role="alert"></p><button class="primary">Submit all answers</button></form>`;
    $('quizForm').oninput=e=>{if(d.ids.includes(e.target.name)){d.answers[e.target.name]=e.target.value;save();}};
    $('quizForm').onsubmit=e=>{e.preventDefault();submitQuiz();};return;
  }
  $('quizNotice').textContent='Select a chapter and start a new quiz, or review a saved attempt from My Progress.';
  if(d){$('quizNotice').innerHTML='Your unfinished quiz is saved. <button type="button" class="secondary" data-resumequiz="true">Resume unfinished quiz</button>';}
  if(displayedQuiz){
    const s=displayedQuiz, correct=s.results.filter(a=>a.correct).length;
    $('quizWork').innerHTML=`<div class="card quiz-results"><h2>Quiz result: ${correct} / ${s.results.length} (${Math.round(100*correct/s.results.length)}%)</h2><p>${correct} correct · ${s.results.length-correct} incorrect</p><p class="muted">${esc(new Date(s.date).toLocaleString('en-GB'))} · Saved on this device</p>${s.results.map(a=>{const q=questionById(a.questionId);return q?`<div class="quiz-question"><h3>${esc(q.prompt)}</h3><div class="feedback ${a.correct?'correct':'wrong'}">${feedback(q,a)}</div></div>`:'';}).join('')}</div>`;
  }else $('quizWork').innerHTML='';
}
$('startQuiz').onclick=()=>{
  if(state.quizDraft&&!confirm('Replace your unfinished quiz? Submitted attempts will be kept.'))return;
  const topic=$('quizTopic').value;if(!practiceTopics.some(c=>c.id===topic))return;
  const previous=Array.isArray(state.quizSelections[topic])?state.quizSelections[topic]:[...state.quizzes].reverse().find(q=>q.topic===topic)?.results.map(a=>a.questionId)||[];
  const ids=selectQuizQuestions(pool(topic),previous).map(q=>q.id);state.quizSelections[topic]=[...ids];
  state.quizDraft={id:crypto.randomUUID(),topic,ids,answers:{}};displayedQuiz=null;save();renderQuiz();
};
function submitQuiz(){
  const d=state.quizDraft;if(!d)return;
  const results=d.ids.map(id=>{const q=questionById(id);return {...evaluate(q,d.answers[id]),questionId:id,topic:q.topic};});
  const bad=results.find(x=>!x.valid);if(bad){$('quizError').textContent=`Question ${d.ids.indexOf(bad.questionId)+1}: ${bad.message} Complete all answers before submission.`;return;}
  const date=new Date().toISOString(), s={id:d.id,topic:d.topic,date,results};
  state.quizzes.push(s);state.attempts.push(...results.map(a=>({...a,id:crypto.randomUUID(),mode:'quiz',quizId:s.id,date})));state.quizDraft=null;displayedQuiz=s;save();renderQuiz();renderDashboard();$('quizWork').scrollIntoView({behavior:'smooth'});
}
const rate=n=>n===null?'—':`${Math.round(n*100)}%`;
function renderDashboard(){
  const active=activeProgress(state.attempts,state.quizzes,questions),s=statistics(latestAttemptProgress(active.attempts),practiceTopics);recommended=s.next.id;
  $('homeAttempts').textContent=$('attempts').textContent=s.total;$('correct').textContent=s.correct;$('incorrect').textContent=s.incorrect;$('accuracy').textContent=$('homeAccuracy').textContent=rate(s.accuracy);
  $('strongest').textContent=s.strong?`${s.strong.name} · ${rate(s.strong.accuracy)} across ${s.strong.total} answers`:'Answer questions to build your baseline.';
  $('weakest').textContent=s.weak?`${s.weak.name} · ${rate(s.weak.accuracy)} across ${s.weak.total} answers`:'No chapter results yet.';
  $('recommendation').textContent=s.total?`${s.next.name}. ${s.next.total?`Your accuracy is ${rate(s.next.accuracy)} across ${s.next.total} answers. Review this chapter and try a new round.`:'This chapter has no saved answers yet. Build your baseline here.'}`:`Start with ${s.next.name} to build a baseline.`;
  $('topicStats').innerHTML=s.rows.map(c=>`<div class="card"><div class="flex between"><b>${esc(c.name)}</b><span>${c.total?rate(c.accuracy):'Not started'} · ${c.correct} correct / ${c.incorrect} incorrect</span></div><div class="progress" style="margin-top:12px"><span style="width:${(c.accuracy||0)*100}%"></span></div></div>`).join('');
  $('quizHistory').innerHTML=active.quizzes.length?[...active.quizzes].reverse().map(q=>{
    const chapter=chapters.find(c=>c.id===q.topic),correct=q.results.filter(a=>a.correct).length,total=q.results.length;
    const score=100*correct/total,percent=Number(score.toFixed(1)),band=score<50?'low':score<80?'medium':'high';
    const name=chapter?`Chapter ${chapter.label} · ${chapter.name}`:q.topic;
    return `<article class="card quiz-result-card score-${band}"><div class="quiz-result-heading"><h3>${esc(name)}</h3><div class="quiz-result-score"><strong>${percent}%</strong><span>${band==='low'?'Low':band==='medium'?'Medium':'High'} score</span></div></div><p class="quiz-result-counts">${correct}/${total} correct · ${total-correct} incorrect</p><div class="progress" role="progressbar" aria-label="${esc(name)} quiz score" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${score}%"></span></div><div class="quiz-result-footer"><time class="muted small" datetime="${esc(q.date)}">${esc(new Date(q.date).toLocaleString('en-GB'))}</time><button class="secondary" data-review="${esc(q.id)}">Review results</button></div></article>`;
  }).join(''):'<p class="muted">No submitted quizzes yet.</p>';
}
$('studyRecommended').onclick=()=>{state.practice.topic=recommended;state.practice.index=0;save();go('practice');};
// Original PDFs in a continuous, lazily rendered reading surface.
let pdfjs,pdfDoc=null,loadTask=null,loadId=0,reader=null,fullscreen=null,pdfRotation=0,fullscreenActive=false,previousZoom='fit';
const readingProgress=createReadingProgress(studyStorage);
const readingTools=createReadingTools({host:$('readingTools'),progress:readingProgress,jump:page=>reader?.jump(page),onVisibilityChange:(visible,available)=>{
  const button=$('readingToolsLink'),label=visible?'Hide study tools':'Show study tools';
  button.hidden=!available;button.textContent=visible?'Hide tools':'Show tools';button.title=label;
  button.setAttribute('aria-label',label);button.setAttribute('aria-expanded',String(visible));
  $('readingLayout').classList.toggle('has-study-tools',visible);
  if(available&&pdfDoc&&page==='library')reader?.layout({zoom:$('pdfZoom').value,page:reader.currentPage});
}});
async function ensureReader(){
  if(reader)return;
  pdfjs ||= await import('./vendor/pdf.min.mjs');
  const {createContinuousReader,createFullscreenController}=await import('./reader.js');
  reader=createContinuousReader({host:$('pdfPages'),pageInput:$('pdfPage'),count:$('pdfCount'),status:$('pdfStatus'),title:$('lectureTitle'),pdfjs,onPageChange:page=>readingTools.page(page)});
  installSelectionActions($('lectureViewer'));
  fullscreen=createFullscreenController({panel:$('lectureViewer'),button:$('pdfFullscreen'),onResize:active=>{
    if(active&&!fullscreenActive){previousZoom=$('pdfZoom').value;$('pdfZoom').value='page';}
    if(!active&&fullscreenActive)$('pdfZoom').value=previousZoom;
    fullscreenActive=active;
    clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(pdfDoc&&page==='library')reader.layout({zoom:$('pdfZoom').value,page:reader.currentPage});},120);
  }});
}
async function openLecture(topic,startPage=null,alternate=false,additional=false){
  const c=chapters.find(c=>c.id===topic);if(!c)return;go('library');
  const token=++loadId;reader?.close();pdfDoc=null;
  if(loadTask){try{await loadTask.destroy();}catch{}}
  if(token!==loadId)return;
  $('main').classList.add('reader-wide');$('library').classList.add('reading');
  $('lectureViewer').hidden=false;$('lectureTitle').textContent=`${c.number===0?'Lesson':'Chapter'} ${c.label}: ${c.name}${alternate||additional?' · Additional supplied version':''}`;
  $('lectureSource').textContent=c.source+(alternate?' · 35-page rotated Uniform Flow scan originally mislabelled as Chapter 4; cover title visually confirmed.':additional?' · Additional original 28-page Gradually Varied Flow PDF.':` · Original ${c.pages}-page PDF`);
  const file=alternate?'materials/chapter-3-alternate.pdf':additional?'materials/chapter-4-additional.pdf':c.file;
  const pages=alternate?35:additional?28:c.pages;
  startPage=startPage??readingTools.resume(file,pages);
  readingTools.open(c,file,pages,!alternate&&!additional);
  $('pdfDownload').href=$('pdfNative').href=file;$('pdfStatus').textContent='Loading original lecture…';$('pdfCount').textContent='';
  for(const id of ['pdfPage','pdfZoom','pdfRotate','pdfFullscreen'])$(id).disabled=true;
  $('lectureViewer').scrollIntoView({behavior:'smooth',block:'start'});
  try{
    await ensureReader();pdfjs ||= await import('./vendor/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdf.worker.min.mjs',import.meta.url).href;
    if(token!==loadId)return;
    loadTask=pdfjs.getDocument({url:file,isEvalSupported:false,cMapUrl:'vendor/cmaps/',cMapPacked:true,standardFontDataUrl:'vendor/standard_fonts/',wasmUrl:'vendor/wasm/',iccUrl:'vendor/iccs/'});
    const doc=await loadTask.promise;if(token!==loadId)return;pdfDoc=doc;pdfRotation=alternate?90:0;$('pdfZoom').value=fullscreenActive?'page':'fit';
    await reader.open(doc,{page:startPage,rotation:pdfRotation,zoom:$('pdfZoom').value,quality:[0,8].includes(c.number)?'high':'normal'});if(token!==loadId)return;
    for(const id of ['pdfPage','pdfZoom','pdfRotate','pdfFullscreen'])$(id).disabled=false;
  }catch(err){if(token===loadId)$('pdfStatus').textContent='Unable to display this PDF. Use Open original or Download PDF. Confirm the local server and materials file are available.';}
}
$('readingToolsLink').onclick=()=>{readingTools.toggle();if(!$('readingTools').hidden){$('readingTools').scrollIntoView({behavior:'smooth',block:'start'});$('readingTools').focus({preventScroll:true});}};
$('pdfPage').onchange=()=>reader?.jump($('pdfPage').value);
$('pdfPage').oninput=()=>{$('pdfPage').value=latinDigits($('pdfPage').value).replace(/[^0-9]/g,'');};
$('pdfPage').onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();reader?.jump($('pdfPage').value);}};
$('pdfZoom').onchange=()=>reader?.layout({zoom:$('pdfZoom').value});
$('pdfRotate').onclick=()=>{pdfRotation=(pdfRotation+90)%360;reader?.layout({rotation:pdfRotation});};
$('closeLecture').onclick=()=>{
  readingTools.close();
  ++loadId;reader?.close();fullscreen?.exit();if(loadTask)loadTask.destroy().catch(()=>{});loadTask=null;pdfDoc=null;
  $('lectureViewer').hidden=true;$('main').classList.remove('reader-wide');$('library').classList.remove('reading');$('libraryItems').scrollIntoView({behavior:'smooth'});
};
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(pdfDoc&&page==='library'&&['fit','page'].includes($('pdfZoom').value))reader?.layout({zoom:$('pdfZoom').value});},150);});
const options=practiceTopics.map(c=>`<option value="${c.id}">${c.label}. ${esc(c.name)}</option>`).join('');$('practiceTopic').innerHTML=$('quizTopic').innerHTML=options;
$('homeTopics').innerHTML=chapters.map(c=>`<div class="card chapter-card"><span class="chapter-number">${c.number===0?'LESSON':'CHAPTER'} ${c.label}</span><h3>${esc(c.name)}</h3><p class="muted">${esc(c.desc)}</p><span class="tag">${c.pages} lecture pages · ${pool(c.id).length?pool(c.id).length+' questions':'Reading only'}</span><div class="flex"><button class="primary lecture-primary" data-lecture="${c.id}">View Lecture →</button>${pool(c.id).length?`<button class="secondary" data-study="${c.id}">Practice chapter →</button>`:''}</div></div>`).join('');
$('libraryItems').innerHTML=chapters.map(c=>`<div class="card chapter-card"><span class="chapter-number">${c.number===0?'LESSON':'CHAPTER'} ${c.label}</span><h3>${esc(c.name)}</h3><p class="muted">${esc(c.desc)}</p><p class="source">${c.pages} pages</p><div class="flex"><button class="primary" data-lecture="${c.id}">View Lecture →</button>${pool(c.id).length?`<button class="secondary" data-study="${c.id}">Practice →</button>`:''}</div>${c.id==='uniform'?'<details class="small"><summary>Alternate lecture PDF · 35-page scan</summary><p>This 35-page rotated scan has a Uniform Flow cover, although its original filename says Chapter 4. The viewer rotates it for reading; the downloaded original is unchanged.</p><button class="secondary" data-lecture="uniform" data-alternate="true">View alternate PDF</button></details>':''}${c.id==='gvf'?'<details class="small"><summary>Alternate lecture PDF · 28 pages</summary><p>The complete lecture ZIP includes a second, distinct 28-page Gradually Varied Flow PDF. Both originals are preserved.</p><button class="secondary" data-lecture="gvf" data-variant="additional">View 28-page version</button></details>':''}</div>`).join('');
window.addEventListener('hashchange',()=>{if(location.hash!=='#main')go(location.hash.slice(1));});
window.addEventListener('storage',e=>{if(!globalThis.__CE341AccountStorage&&e.key===STORAGE_KEY&&e.newValue){try{state=validateState(JSON.parse(e.newValue));normalize();go(page,false);}catch{writesAllowed=false;warn('Another tab saved unreadable progress. New work is held in memory for this session.');}}});
if(location.protocol==='file:')warn('Start the local server with Start-local.cmd, then open http://localhost:8341. Direct file opening cannot load module scripts or the PDF viewer reliably.');
go(location.hash.slice(1)||'home',false);
