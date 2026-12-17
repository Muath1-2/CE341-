// Non-browser integration harness. Models the DOM contract used by app.js;
// does not replace manual browser/layout/PDF-control acceptance testing.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {questions,practiceTopics} from '../bank.js';
import {createAccountStorage} from '../account.js';
import {createReadingProgress} from '../reading-tools.js';
const count=topic=>questions.filter(q=>q.topic===topic).length;
const wrong=q=>q.type==='choice'?(q.answer+1)%q.options.length:q.answer+Math.max(100,q.tolerance*2);
import {STORAGE_KEY} from '../core.js';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
class Element {
 constructor(id=''){this.id=id;this.value='';this.textContent='';this.hidden=false;this.disabled=false;this.dataset={};this.style={};this.handlers={};this.attrs={};this.inputs=[];this.className='';this.classList={toggle(){},add(){},remove(){}};}
 set innerHTML(value){this.markup=value;this.inputs=[...value.matchAll(/<input\b([^>]*)>/g)].map(m=>{const e=new Element();const a=m[1];e.value=a.match(/\bvalue="([^"]*)"/)?.[1]||'';e.name=a.match(/\bname="([^"]*)"/)?.[1]||'';e.checked=/\bchecked\b/.test(a);e.type=a.match(/\btype="([^"]*)"/)?.[1]||'';return e;});}
 get innerHTML(){return this.markup||'';}
 addEventListener(name,f){this.handlers[name]=f;}
 setAttribute(k,v){this.attrs[k]=v;}
 querySelector(s){return s==='input:checked'?this.inputs.find(i=>i.checked):this.inputs[0];}
 focus(){} scrollIntoView(){} click(){} closest(){return this;}
}
const memory=new Map();let nodes,clickListener,windowListeners;
async function boot({denyStorage=false,accountStorage=null}={}){
 globalThis.__CE341AccountStorage=accountStorage;
 nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element(m[1])]));
 const sections=['home','library','practice','quiz','dashboard'].map(id=>nodes.get(id));
 const nav=sections.map(e=>{const b=new Element();b.dataset.page=e.id;return b;});
 globalThis.document={getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Element(id));return nodes.get(id);},querySelectorAll:s=>s==='main>section'?sections:s==='.nav'?nav:[],addEventListener:(name,f)=>{if(name==='click')clickListener=f;},createElement:()=>new Element()};
 Object.defineProperty(globalThis,'localStorage',{configurable:true,writable:true,value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}});
 if(denyStorage)Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('Storage access denied');}});
 globalThis.location={hash:'',protocol:'http:'};globalThis.history={replaceState:(_,__,hash)=>location.hash=hash};
 windowListeners={};globalThis.window={addEventListener(name,f){windowListeners[name]=f;}};globalThis.confirm=()=>true;globalThis.alert=()=>{};
 await import('../app.js?simulation='+crypto.randomUUID());
}
const el=id=>nodes.get(id), saved=()=>JSON.parse(memory.get(STORAGE_KEY));
const click=data=>clickListener({target:{closest:()=>({dataset:data})}});

test('Account switching keeps practice, ten-question quiz results and reading progress separate from guests',async()=>{
 memory.clear();await boot();click({page:'practice'});answerPractice(0);const guest=structuredClone(saved());
 const disk=new Map(),storage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)};let aRemote={revision:0,values:{}},bRemote={revision:0,values:{}};
 const alice=()=>createAccountStorage({storage,userId:'alice',remote:aRemote,put:async body=>(aRemote={revision:body.revision+1,values:body.values})});
 let a=alice();await boot({accountStorage:a});click({page:'practice'});answerPractice(0);el('nextQuestion').onclick();answerPractice(1);
 click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();
 const aState=()=>JSON.parse(a.getItem(STORAGE_KEY));for(const id of aState().quizDraft.ids)el('quizForm').oninput({target:{name:id,value:String(questions.find(q=>q.id===id).answer)}});
 el('quizForm').onsubmit({preventDefault(){}});createReadingProgress(a).visit('materials/chapter-1.pdf',12,33);await a.flush();assert.equal(aState().attempts.length,12);
 windowListeners.storage({key:STORAGE_KEY,newValue:JSON.stringify(guest)});assert.equal(el('attempts').textContent,10);assert.equal(aState().attempts.length,12);
 const b=createAccountStorage({storage,userId:'bob',remote:bRemote,put:async body=>(bRemote={revision:body.revision+1,values:body.values})});
 await boot({accountStorage:b});assert.equal(el('homeAttempts').textContent,0);click({page:'practice'});answerPractice(1);await b.flush();assert.equal(el('incorrect').textContent,1);
 a=alice();await boot({accountStorage:a});click({page:'dashboard'});assert.equal(el('attempts').textContent,10);assert.equal(el('correct').textContent,10);assert.match(el('quizHistory').innerHTML,/10\/10/);
 assert.equal(createReadingProgress(a).get('materials/chapter-1.pdf',33).lastPage,12);await a.flush();
 await boot();assert.deepEqual(saved(),guest);assert.equal(el('homeAttempts').textContent,1);assert.equal(JSON.parse(bRemote.values[STORAGE_KEY]).attempts.length,1);
});

test('Ten-question quiz selection and entered answers survive reload; replacement and topic return change the set',async()=>{
 memory.clear();await boot();click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();
 const first=structuredClone(saved().quizDraft);assert.equal(first.ids.length,10);
 el('quizForm').oninput({target:{name:first.ids[0],value:'1'}});await boot();click({page:'quiz'});
 assert.deepEqual(saved().quizDraft.ids,first.ids);assert.equal(saved().quizDraft.answers[first.ids[0]],'1');
 assert.match(el('quizNotice').textContent,/10-question quiz/);assert.doesNotMatch(el('quizWork').innerHTML,/Correct answer:|Show hint/);
 const prior=structuredClone(saved());globalThis.confirm=()=>false;el('startQuiz').onclick();assert.deepEqual(saved(),prior);
 globalThis.confirm=()=>true;el('startQuiz').onclick();const second=saved().quizDraft.ids;
 assert.equal(second.length,10);assert.notDeepEqual([...second].sort(),[...first.ids].sort());assert.deepEqual(saved().quizDraft.answers,{});
 el('quizTopic').value='energy';el('startQuiz').onclick();el('quizTopic').value='open';el('startQuiz').onclick();
 assert.notDeepEqual([...saved().quizDraft.ids].sort(),[...second].sort());assert.equal(saved().attempts.length,0);assert.equal(saved().quizzes.length,0);
});

test('A saved fourteen-question draft and historical score stay intact while its replacement contains ten',async()=>{
 memory.clear();const list=questions.filter(q=>q.topic==='open'),results=list.map(q=>({questionId:q.id,topic:q.topic,correct:true,value:q.answer}));
 const draft={id:'old-fourteen',topic:'open',ids:list.map(q=>q.id),answers:Object.fromEntries(list.map(q=>[q.id,String(q.answer)]))};
 const quiz={id:'completed-fourteen',topic:'open',date:'2026-12-17T06:00:00Z',results};
 memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:[],quizzes:[quiz],practice:{topic:'open'},quizDraft:draft}));
 await boot();click({page:'quiz'});assert.deepEqual(saved().quizDraft,draft);assert.match(el('quizNotice').textContent,/saved 14-question quiz is preserved/);
 el('startQuiz').onclick();assert.equal(saved().quizDraft.ids.length,10);assert.deepEqual(saved().quizzes,[quiz]);
 click({page:'dashboard'});assert.match(el('quizHistory').innerHTML,/14\/14 correct/);await boot();assert.equal(saved().quizDraft.ids.length,10);assert.deepEqual(saved().quizzes,[quiz]);
});
test('Dashboard quiz cards show correct score bands, counts and dates and survive application reload',async()=>{
 memory.clear();await boot();const n=10;
 const cases=[[0,'low'],[4,'low'],[5,'medium'],[7,'medium'],[8,'high'],[n,'high']];
 for(const [correct,band] of cases){
  click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();
  for(const [i,id] of saved().quizDraft.ids.entries()){const q=questions.find(q=>q.id===id);el('quizForm').oninput({target:{name:id,value:String(i<correct?q.answer:wrong(q))}});}
  el('quizForm').onsubmit({preventDefault(){}});click({page:'dashboard'});
  const newest=el('quizHistory').innerHTML.split('</article>')[0],quiz=saved().quizzes.at(-1),percent=Number((100*correct/n).toFixed(1));
  assert.match(newest,new RegExp('quiz-result-card score-'+band));assert.ok(newest.includes(`<strong>${percent}%</strong>`));assert.ok(newest.includes(`${correct}/${n} correct · ${n-correct} incorrect`));
  assert.ok(newest.includes(`aria-valuenow="${percent}"`));assert.ok(newest.includes(`width:${100*correct/n}%`));assert.match(newest,/Chapter 1 · Introduction to Open Channel Flow/);
  assert.ok(newest.includes(new Date(quiz.date).toLocaleString('en-GB')));assert.ok(newest.includes(`datetime="${quiz.date}"`));
 }
 const prior=structuredClone(saved()),cards=el('quizHistory').innerHTML,topicStats=el('topicStats').innerHTML,recommendation=el('recommendation').textContent;
 await boot();click({page:'dashboard'});assert.deepEqual(saved(),prior);assert.equal(el('quizHistory').innerHTML,cards);assert.equal(el('topicStats').innerHTML,topicStats);assert.equal(el('recommendation').textContent,recommendation);assert.equal(el('attempts').textContent,n);assert.equal(el('correct').textContent,n);
 click({review:saved().quizzes[0].id});assert.ok(el('quizWork').innerHTML.includes(`Quiz result: 0 / ${n}`));assert.equal(saved().attempts.length,6*n);
});

test('Backup controls are absent while automatic save and restore remain enabled',async()=>{
 assert.doesNotMatch(html,/exportProgress|importProgress|Export progress backup|Restore backup/);
 const source=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');assert.doesNotMatch(source,/exportProgress|importProgress|localStorage\.(?:clear|removeItem)/);
 memory.clear();await boot();click({page:'practice'});answerPractice(0);const prior=structuredClone(saved());
 await boot();assert.deepEqual(saved(),prior);click({page:'practice'});assert.equal(el('checkAnswer').disabled,true);assert.equal(el('attempts').textContent,1);assert.match(el('saveStatus').textContent,/Progress saved automatically/);
});
test('Saved quiz review preserves an unfinished quiz and allows returning to its answers',async()=>{
 memory.clear();await boot();click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();
 for(const id of saved().quizDraft.ids)el('quizForm').oninput({target:{name:id,value:String(questions.find(q=>q.id===id).answer)}});
 el('quizForm').onsubmit({preventDefault(){}});const completed=saved().quizzes[0];
 el('quizTopic').value='energy';el('startQuiz').onclick();const first=saved().quizDraft.ids[0];el('quizForm').oninput({target:{name:first,value:'1'}});
 const unfinished=structuredClone(saved().quizDraft);click({page:'dashboard'});click({review:completed.id});
 assert.match(el('quizWork').innerHTML,/Quiz result: 10 \/ 10/);assert.doesNotMatch(el('quizWork').innerHTML,/id="quizForm"/);assert.deepEqual(saved().quizDraft,unfinished);
 assert.match(el('quizNotice').innerHTML,/Resume unfinished quiz/);click({resumequiz:'true'});
 assert.match(el('quizWork').innerHTML,/id="quizForm"/);assert.ok(el('quizWork').inputs.some(i=>i.name===first&&i.value==='1'&&(i.type!=='radio'||i.checked)));assert.deepEqual(saved().quizDraft,unfinished);
 await boot();click({page:'quiz'});assert.match(el('quizWork').innerHTML,/id="quizForm"/);assert.deepEqual(saved().quizDraft,unfinished);assert.equal(saved().attempts.length,10);
});
test('Skip-to-content anchor does not change the current section',async()=>{
 memory.clear();await boot();click({page:'practice'});location.hash='#main';windowListeners.hashchange();assert.equal(el('practice').hidden,false);assert.equal(el('heading').textContent,'Guided Practice');
});
const submitPractice=()=>el('practiceForm').onsubmit({preventDefault(){}});
function answerPractice(value){const input=el('answers').inputs.find(i=>i.type!=='radio'||i.value===String(value));if(input.type==='radio')input.checked=true;else input.value=String(value);el('answers').handlers.input({target:input});submitPractice();}
test('Latest dashboard attempt replaces practice and quiz totals while retaining history after reload',async()=>{
 memory.clear();await boot();click({page:'practice'});answerPractice(0);el('nextQuestion').onclick();answerPractice(1);const n=10;
 assert.equal(el('attempts').textContent,2);assert.equal(el('correct').textContent,1);
 const oldRound=saved().practice.rounds.open;el('restartPractice').onclick();assert.notEqual(saved().practice.rounds.open,oldRound);
 answerPractice(1);assert.equal(el('attempts').textContent,1);assert.equal(el('correct').textContent,0);assert.equal(saved().attempts.length,3);
 el('practiceTopic').value='energy';el('practiceTopic').onchange();answerPractice(questions.find(q=>q.topic==='energy').answer);
 assert.equal(el('attempts').textContent,2);assert.equal(el('correct').textContent,1);
 for(const allCorrect of [true,false]){
  click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();
  for(const id of saved().quizDraft.ids){const q=questions.find(q=>q.id===id);el('quizForm').oninput({target:{name:id,value:String(allCorrect?q.answer:wrong(q))}});}
  el('quizForm').onsubmit({preventDefault(){}});assert.equal(el('attempts').textContent,n+1);assert.equal(el('correct').textContent,allCorrect?n+1:1);
 }
 assert.equal(saved().quizzes.length,2);assert.equal(saved().attempts.length,4+2*n);
 await boot();click({page:'dashboard'});assert.equal(el('attempts').textContent,n+1);assert.equal(el('correct').textContent,1);assert.equal(saved().attempts.length,4+2*n);
 click({page:'practice'});el('practiceTopic').value='open';el('practiceTopic').onchange();el('restartPractice').onclick();answerPractice(0);
 assert.equal(el('attempts').textContent,2);assert.equal(el('correct').textContent,2);assert.equal(saved().attempts.length,5+2*n);assert.equal(saved().quizzes.length,2);
});

test('An old unfinished practice round receives IDs without losing its checked answers or grades',async()=>{
 memory.clear();const qs=questions.filter(q=>q.topic==='open').slice(0,2),old=qs.map((q,i)=>({id:'old-'+i,questionId:q.id,topic:q.topic,mode:'practice',correct:true,value:q.answer,date:'2026-12-12T12:00:00Z'}));
 memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:old,quizzes:[],practice:{topic:'open',index:1,checked:Object.fromEntries(qs.map(q=>[q.id,{correct:true,value:q.answer}])),drafts:{},hints:{}}}));
 await boot();assert.equal(el('attempts').textContent,2);const state=saved();assert.ok(state.practice.rounds.open);assert.ok(state.attempts.every(a=>a.roundId===state.practice.rounds.open));
 assert.deepEqual(state.attempts.map(({roundId,...a})=>a),old);
 click({page:'practice'});el('nextQuestion').onclick();const q=questions.filter(q=>q.topic==='open')[2];answerPractice(q.answer);assert.equal(el('attempts').textContent,3);assert.equal(el('correct').textContent,3);
 await boot();assert.equal(el('attempts').textContent,3);assert.equal(saved().attempts.length,3);
});
test('Application workflows: practice, hints, revisits, quiz, dashboard and reload',async()=>{
 memory.clear();await boot();assert.equal(el('heading').textContent,'Learning Overview');assert.equal(el('homeAttempts').textContent,0);
 for(const page of ['library','practice','quiz','dashboard','home']){click({page});assert.equal(el(page).hidden,false);assert.equal(el('siteFooter').textContent,['practice','quiz'].includes(page)?'CE341 Study Tutor':'CE341 Study Tutor · Developed by Muath Hamad');}
 click({page:'practice'});submitPractice();assert.match(el('practiceError').textContent,/answer first/);
 el('showHint').onclick();assert.equal(el('hint').hidden,false);
 answerPractice(0);assert.equal(saved().attempts.length,1);assert.equal(saved().attempts[0].correct,true);assert.equal(el('checkAnswer').disabled,true);
 submitPractice();assert.equal(saved().attempts.length,1);
 el('nextQuestion').onclick();answerPractice(1);assert.equal(saved().attempts[1].correct,false);assert.match(el('feedback').innerHTML,/Incorrect/);
 el('prevQuestion').onclick();assert.equal(el('checkAnswer').disabled,true);assert.equal(el('hint').hidden,false);
 el('nextQuestion').onclick();el('nextQuestion').onclick();answerPractice('6abc');assert.equal(saved().attempts.length,2);assert.match(el('practiceError').textContent,/finite number/);
 answerPractice('6.009');assert.equal(saved().attempts.length,3);assert.equal(saved().attempts[2].correct,true);
 click({page:'dashboard'});assert.equal(el('attempts').textContent,3);assert.equal(el('incorrect').textContent,1);assert.equal(el('accuracy').textContent,'67%');assert.match(el('recommendation').textContent,/Introduction/);
 click({page:'quiz'});el('quizTopic').value='uniform';el('startQuiz').onclick();el('quizForm').onsubmit({preventDefault(){}});assert.match(el('quizError').textContent,/Complete all answers/);assert.equal(saved().quizzes.length,0);
 const draft=saved().quizDraft;const first=draft.ids[0];el('quizForm').oninput({target:{name:first,value:'0'}});
 await boot();assert.ok(saved().quizDraft);click({page:'quiz'});assert.deepEqual(saved().quizDraft.ids,draft.ids);assert.equal(saved().quizDraft.answers[first],'0');
 const ids=saved().quizDraft.ids;
 for(const [i,id] of ids.entries()){const q=questions.find(q=>q.id===id);el('quizForm').oninput({target:{name:id,value:String(i===0?wrong(q):q.answer)}});}
 el('quizForm').onsubmit({preventDefault(){}});assert.match(el('quizWork').innerHTML,/9 \/ 10 \(90%\)/);assert.equal(saved().attempts.length,13);assert.equal(saved().quizzes.length,1);assert.equal(saved().quizDraft,null);
 click({page:'dashboard'});assert.equal(el('correct').textContent,11);assert.equal(el('incorrect').textContent,2);assert.equal(el('accuracy').textContent,'85%');assert.match(el('quizHistory').innerHTML,/9\/10/);
 const quizId=saved().quizzes[0].id;click({review:quizId});assert.match(el('quizWork').innerHTML,/9 \/ 10/);assert.equal(saved().attempts.length,13);
 await boot();click({page:'dashboard'});assert.equal(el('attempts').textContent,13);assert.equal(el('correct').textContent,11);
 click({page:'practice'});assert.equal(el('checkAnswer').disabled,true);el('restartPractice').onclick();assert.equal(el('checkAnswer').disabled,false);assert.equal(saved().attempts.length,13);
});
test('Unreadable storage is preserved; no silent overwrite',async()=>{
 memory.clear();memory.set(STORAGE_KEY,'{bad json');await boot();assert.match(el('saveStatus').textContent,/Session only|backup/i);
 click({page:'practice'});answerPractice(0);assert.equal(memory.get(STORAGE_KEY),'{bad json');assert.match(el('saveStatus').textContent,/Session only/);
});
test('A browser that denies the localStorage getter can still navigate and study without a startup crash',async()=>{
 memory.clear();await boot({denyStorage:true});assert.equal(el('heading').textContent,'Learning Overview');assert.match(el('saveStatus').textContent,/Session only/);
 click({page:'library'});assert.equal(el('library').hidden,false);click({page:'practice'});answerPractice(0);assert.match(el('feedback').innerHTML,/Correct/);assert.equal(el('attempts').textContent,1);
 await boot();
});
test('Compact save status reports successful persistence and genuine write failures accurately',async()=>{
 memory.clear();await boot();assert.doesNotMatch(html,/STUDY STATUS|Local & offline/);assert.equal(el('saveStatus').textContent,'✓ Progress saved automatically');
 const write=localStorage.setItem;localStorage.setItem=()=>{throw Error('QuotaExceededError');};
 click({page:'practice'});answerPractice(0);assert.equal(el('saveStatus').attrs.role,'alert');assert.match(el('saveStatus').textContent,/cannot be saved/);assert.doesNotMatch(el('saveStatus').textContent,/✓/);assert.equal(saved().attempts.length,0);
 localStorage.setItem=write;el('nextQuestion').onclick();assert.equal(saved().attempts.length,1);assert.equal(el('saveStatus').textContent,'✓ Progress saved automatically');assert.equal(el('saveStatus').attrs.role,'status');
 await boot();assert.equal(saved().attempts.length,1);assert.equal(el('saveStatus').textContent,'✓ Progress saved automatically');
});
test('Legacy attempts migrate without changing original storage',async()=>{
 memory.clear();const old=JSON.stringify([{topic:'critical',correct:true,date:'2026-11-01T12:00:00Z'}]);memory.set('ce341_attempts',old);await boot();click({page:'practice'});answerPractice(0);
 assert.equal(saved().attempts.length,2);assert.equal(saved().attempts[0].topic,'energy');assert.equal(memory.get('ce341_attempts'),old);
});
test('All eleven chapters support hints and immediate practice feedback, quiz assessment and saved reload',async()=>{
 memory.clear();await boot();assert.equal((el('practiceTopic').innerHTML.match(/<option/g)||[]).length,11);assert.equal(el('practiceTopic').innerHTML,el('quizTopic').innerHTML);
 for(const topic of practiceTopics){
  click({page:'practice'});el('practiceTopic').value=topic.id;el('practiceTopic').onchange();const list=questions.filter(q=>q.topic===topic.id);
  assert.equal(el('questionText').textContent,list[0].prompt);assert.match(el('counter').textContent,new RegExp('Question 1 of '+list.length));
  el('showHint').onclick();assert.equal(el('hint').hidden,false);answerPractice(list[0].answer);assert.match(el('feedback').innerHTML,/Correct/);
  el('nextQuestion').onclick();answerPractice(wrong(list[1]));assert.match(el('feedback').innerHTML,/Incorrect/);assert.ok(el('feedback').innerHTML.includes(list[1].explanation));
  click({page:'quiz'});el('quizTopic').value=topic.id;el('startQuiz').onclick();const draft=saved().quizDraft;
  assert.equal(draft.ids.length,10);assert.equal(new Set(draft.ids).size,10);assert.ok(draft.ids.every(id=>list.some(q=>q.id===id)));assert.deepEqual(new Set(draft.ids.map(id=>list.find(q=>q.id===id).type)),new Set(['choice','numeric']));assert.doesNotMatch(el('quizWork').innerHTML,/Correct answer:|Hint:|Show hint/);
  const before=saved().attempts.length;el('quizForm').onsubmit({preventDefault(){}});assert.equal(saved().attempts.length,before);assert.match(el('quizError').textContent,/Complete all answers/);
  for(const q of list)el('quizForm').oninput({target:{name:q.id,value:String(q.answer)}});
  el('quizForm').onsubmit({preventDefault(){}});assert.ok(el('quizWork').innerHTML.includes(`10 / 10 (100%)`));assert.match(el('quizWork').innerHTML,/Correct answer:/);
 }
 assert.equal(saved().quizzes.length,11);assert.equal(saved().attempts.length,132);await boot();click({page:'dashboard'});assert.equal(el('attempts').textContent,110);assert.equal(el('correct').textContent,110);assert.equal(el('accuracy').textContent,'100%');
});

test('Old incompatible question versions are archived without losing the now-active introduction topic',async()=>{
 memory.clear();memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:[{questionId:'intro-1-r2',topic:'intro',correct:true,date:'2026-11-01'},{questionId:'open-1',topic:'open',correct:true,date:'2026-11-01'},{questionId:'open-1-r2',topic:'open',correct:false,date:'2026-11-01'}],quizzes:[],practice:{topic:'intro',index:5,difficulty:'hard',drafts:{'intro-1-r2':'0'},checked:{},hints:{}},quizDraft:{id:'old-quiz',topic:'open',ids:['open-1','open-2','open-3','open-4','open-5','open-6'],answers:{'open-1':'0'}}}));
 await boot();click({page:'dashboard'});assert.equal(el('attempts').textContent,1);assert.equal(el('incorrect').textContent,1);assert.equal(el('accuracy').textContent,'0%');assert.match(el('topicStats').innerHTML,/Groundwater/);assert.match(el('topicStats').innerHTML,/Rainfall/);
 assert.equal(saved().attempts.length,3);assert.equal(saved().quizDraft,null);assert.equal(saved().archivedQuizDrafts[0].answers['open-1'],'0');assert.equal(saved().practice.topic,'intro');
 await boot();assert.equal(saved().archivedQuizDrafts.length,1);click({page:'practice'});assert.match(el('counter').textContent,/Question 6 of 14/);
});
test('Compatible legacy two-question unfinished quiz retains its exact selection and entered answers',async()=>{
 memory.clear();memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:[],quizzes:[],practice:{topic:'open',index:0,drafts:{},checked:{},hints:{}},quizDraft:{id:'partial',topic:'energy',difficulty:'hard',ids:['energy-5-r2','energy-6-r2'],answers:{'energy-5-r2':'1.4'}}}));
 await boot();click({page:'quiz'});assert.equal(saved().quizDraft.ids.length,2);assert.equal(saved().quizDraft.answers['energy-5-r2'],'1.4');assert.equal(saved().quizDraft.difficulty,undefined);
});
test('All lecture cards offer practice while both alternate lecture PDFs remain accessible',async()=>{
 memory.clear();await boot();assert.equal((el('homeTopics').innerHTML.match(/data-lecture=/g)||[]).length,11);assert.equal((el('homeTopics').innerHTML.match(/data-study=/g)||[]).length,11);assert.equal((el('homeTopics').innerHTML.match(/Reading only/g)||[]).length,0);
 assert.equal((el('libraryItems').innerHTML.match(/data-study=/g)||[]).length,11);assert.equal((el('libraryItems').innerHTML.match(/data-lecture=/g)||[]).length,13);
 assert.match(el('libraryItems').innerHTML,/<p class="source">31 pages<\/p>/);assert.doesNotMatch(el('libraryItems').innerHTML,/CE341 instructor lecture|Additional supplied scan|Additional supplied version/);
 assert.match(el('libraryItems').innerHTML,/Alternate lecture PDF · 35-page scan/);assert.match(el('libraryItems').innerHTML,/Alternate lecture PDF · 28 pages/);
});
test('Legacy unfinished and completed six-question quizzes keep their selections and scores',async()=>{
 memory.clear();const topicQuestions=questions.filter(q=>q.topic==='open').slice(0,6),results=topicQuestions.map(q=>({questionId:q.id,topic:q.topic,correct:true,value:q.answer}));
 memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:results.map((q,i)=>({...q,id:'old-'+i,date:'2026-11-01',mode:'quiz'})),quizzes:[{id:'completed-six',topic:'open',date:'2026-11-01',results}],practice:{topic:'open',index:5,drafts:{},checked:{},hints:{}},quizDraft:{id:'unfinished-six',topic:'open',ids:topicQuestions.map(q=>q.id),answers:{[topicQuestions[0].id]:String(topicQuestions[0].answer)}}}));
 await boot();assert.equal(saved().quizDraft.ids.length,6);assert.equal(saved().quizDraft.answers[topicQuestions[0].id],String(topicQuestions[0].answer));click({page:'dashboard'});assert.equal(el('attempts').textContent,6);assert.match(el('quizHistory').innerHTML,/6\/6/);
 await boot();assert.equal(saved().quizDraft.ids.length,6);click({page:'practice'});assert.match(el('counter').textContent,/Question 6 of 14/);
});
test('Page-number field normalizes Arabic and Persian digits without changing study state',async()=>{
 memory.clear();await boot();el('pdfPage').value='٦۱';el('pdfPage').oninput();assert.equal(el('pdfPage').value,'61');
});
test('The former ten-question edition keeps both a completed score and an unfinished selection unchanged',async()=>{
 memory.clear();const list=questions.filter(q=>q.topic==='open').slice(0,10),answers=Object.fromEntries(list.map(q=>[q.id,String(q.answer)]));
 const results=list.map((q,i)=>({questionId:q.id,topic:q.topic,correct:i<6,value:i<6?q.answer:wrong(q)}));
 memory.set(STORAGE_KEY,JSON.stringify({version:2,attempts:results.map((r,i)=>({...r,id:'prior-'+i,quizId:'prior-ten',mode:'quiz',date:'2026-12-13T12:00:00Z'})),quizzes:[{id:'prior-ten',topic:'open',date:'2026-12-13T12:00:00Z',results}],practice:{topic:'open',index:9,checked:{},drafts:{},hints:{}},quizDraft:{id:'unfinished-ten',topic:'open',ids:list.map(q=>q.id),answers}}));
 await boot();assert.equal(saved().quizDraft.ids.length,10);assert.deepEqual(saved().quizDraft.answers,answers);assert.deepEqual(saved().quizzes[0].results,results);
 click({page:'dashboard'});assert.match(el('quizHistory').innerHTML,/6\/10 correct/);assert.equal(el('attempts').textContent,10);assert.equal(el('correct').textContent,6);
 await boot();assert.equal(saved().quizDraft.ids.length,10);assert.equal(saved().quizzes[0].results.length,10);assert.equal(saved().attempts.length,10);
});
test('Student interface omits AI provenance labels and update banner while retaining storage safety',async()=>{
 memory.clear();await boot();assert.doesNotMatch(html,/storageWarning|questionMeta/);
 click({page:'practice'});assert.doesNotMatch(el('answers').innerHTML,/AI-drafted|AI draft/);
 click({page:'quiz'});el('quizTopic').value='open';el('startQuiz').onclick();assert.doesNotMatch(el('quizWork').innerHTML,/AI-drafted|AI draft|Revised original question/);
 for(const id of saved().quizDraft.ids)el('quizForm').oninput({target:{name:id,value:String(questions.find(q=>q.id===id).answer)}});
 el('quizForm').onsubmit({preventDefault(){}});assert.doesNotMatch(el('quizWork').innerHTML,/AI-drafted|AI draft|Revised original question/);assert.equal(saved().attempts.length,10);
});
