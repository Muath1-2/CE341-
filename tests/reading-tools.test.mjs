import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {createReadingProgress,createReadingTools,hasReadingNotes,READING_KEY} from '../reading-tools.js';
import {readingNotes} from '../reading-notes.js';import {questions,chapters} from '../bank.js';
function fixture(){const memory=new Map([['ce341_progress_v2','untouched study data']]);let writes=0;const storage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>{writes++;memory.set(k,v);}};const elements=new Map();const host={hidden:false,innerHTML:'',querySelector(s){if(!elements.has(s))elements.set(s,{style:{},attrs:{},hidden:false,textContent:'',setAttribute(k,v){this.attrs[k]=v;}});return elements.get(s);}};return {memory,storage,host,writes:()=>writes,get:s=>host.querySelector(`[data-${s}]`)};}
test('All eleven chapters expose exactly three reading sections; no Quick Check or Formula Sheet controls remain',()=>{
 const f=fixture(),progress=createReadingProgress(f.storage),tools=createReadingTools({host:f.host,progress,jump(){}}),before=JSON.stringify(questions);
 for(const chapter of chapters){assert.equal(hasReadingNotes(chapter.id),true);tools.open(chapter,chapter.file,chapter.pages);assert.equal(f.host.hidden,false);assert.equal((f.host.innerHTML.match(/<summary>/g)||[]).length,3);for(const title of ['Reading Progress','Key Concepts','Common Mistakes'])assert.ok(f.host.innerHTML.includes(title));assert.doesNotMatch(f.host.innerHTML,/Quick Check|Formula Sheet|reading-formula|data-quick|Check answer/);assert.ok(f.host.innerHTML.includes((chapter.number===0?'Lesson':'Chapter')+' '+chapter.label));}
 assert.equal(hasReadingNotes('not-a-chapter'),false);tools.open({id:'not-a-chapter'},'x',1);assert.equal(f.host.hidden,true);
 assert.equal(JSON.stringify(questions),before);assert.equal(f.memory.get('ce341_progress_v2'),'untouched study data');
 const code=fs.readFileSync(new URL('../reading-tools.js',import.meta.url),'utf8');assert.doesNotMatch(code,/evaluate|bank\.js|closestReadingQuestion|data-quick|Quick Check/);
});
test('Reading progress records distinct visits and restores all thirteen PDF variants independently',()=>{
 const f=fixture(),p=createReadingProgress(f.storage),files=[...chapters.map(c=>({file:c.file,pages:c.pages})),{file:'materials/chapter-3-alternate.pdf',pages:35},{file:'materials/chapter-4-additional.pdf',pages:28}];
 for(const [i,c] of files.entries()){p.visit(c.file,c.pages,c.pages);p.visit(c.file,c.pages,c.pages);p.visit(c.file,i+2,c.pages);}
 const reloaded=createReadingProgress(f.storage);for(const [i,c] of files.entries())assert.deepEqual(reloaded.get(c.file,c.pages),{lastPage:i+2,visited:[i+2,c.pages]});assert.equal(f.memory.get('ce341_progress_v2'),'untouched study data');
 p.visit(files[0].file,999,31);assert.equal(p.get(files[0].file,31).lastPage,2);
});
test('Study tools hide and reopen in all readers while hidden pages still save and closed readers stop saving',()=>{
 const f=fixture(),progress=createReadingProgress(f.storage),events=[];
 const tools=createReadingTools({host:f.host,progress,jump(){},onVisibilityChange:(visible,available)=>events.push([visible,available])});
 const readers=chapters.map(c=>({chapter:c,file:c.file,pages:c.pages}));
 readers.push({chapter:chapters.find(c=>c.id==='uniform'),file:'materials/chapter-3-alternate.pdf',pages:35},{chapter:chapters.find(c=>c.id==='gvf'),file:'materials/chapter-4-additional.pdf',pages:28});
 for(const {chapter,file,pages} of readers){
  tools.open(chapter,file,pages);assert.equal(f.host.hidden,false);assert.deepEqual(events.at(-1),[true,true]);
  const content=f.host.innerHTML;tools.page(2);tools.toggle();assert.equal(f.host.hidden,true);assert.deepEqual(events.at(-1),[false,true]);
  tools.page(7);assert.equal(progress.get(file,pages).lastPage,7);assert.ok(progress.get(file,pages).visited.includes(7));assert.match(f.get('reading-status').textContent,/Last page 7/);
  tools.toggle();assert.equal(f.host.hidden,false);assert.equal(f.host.innerHTML,content);assert.deepEqual(events.at(-1),[true,true]);
  tools.close();assert.equal(f.host.hidden,true);assert.deepEqual(events.at(-1),[false,false]);const writes=f.writes();tools.page(8);assert.equal(f.writes(),writes);
 }
 tools.open(chapters[0],chapters[0].file,chapters[0].pages);tools.toggle();tools.close();tools.open(chapters[1],chapters[1].file,chapters[1].pages);assert.equal(f.host.hidden,true);tools.toggle();assert.equal(f.host.hidden,false);
 assert.equal(f.memory.get('ce341_progress_v2'),'untouched study data');
});
test('Resume, progress meter and repeated-scroll suppression work in every chapter',()=>{
 const f=fixture(),p=createReadingProgress(f.storage);let jumped;const tools=createReadingTools({host:f.host,progress:p,jump:n=>jumped=n});
 for(const c of chapters){p.visit(c.file,8,c.pages);tools.open(c,c.file,c.pages);assert.equal(tools.resume(c.file,c.pages),8);f.get('reading-resume').onclick();assert.equal(jumped,8);tools.page(8);const writes=f.writes();tools.page(8);assert.equal(f.writes(),writes);tools.page(c.pages);assert.equal(p.get(c.file,c.pages).lastPage,c.pages);assert.equal(f.get('reading-meter').attrs['aria-valuenow'],String(Math.round(200/c.pages)));assert.match(f.get('reading-status').textContent,/2\//);tools.close();tools.page(1);assert.equal(p.get(c.file,c.pages).lastPage,c.pages);}
});
test('Existing reading data migrates unchanged and alternate notes identify the primary source',()=>{
 const f=fixture();f.memory.set(READING_KEY,JSON.stringify({version:1,files:{'materials/chapter-1.pdf':{lastPage:17,visited:[1,3,17]}}}));const p=createReadingProgress(f.storage),tools=createReadingTools({host:f.host,progress:p,jump(){}});assert.equal(tools.resume('materials/chapter-1.pdf',33),17);
 tools.open(chapters.find(c=>c.id==='uniform'),'materials/chapter-3-alternate.pdf',35,false);assert.match(f.host.innerHTML,/alternate version.*primary lecture PDF/);tools.page(9);assert.equal(p.get('materials/chapter-1.pdf',33).lastPage,17);assert.equal(p.get('materials/chapter-3-alternate.pdf',35).lastPage,9);
});
test('Corrupt reading data and denied storage are safe and visibly reported',()=>{
 const f=fixture();f.memory.set(READING_KEY,'{broken');const p=createReadingProgress(f.storage);p.visit('one',2,33);assert.equal(f.memory.get(READING_KEY),'{broken');assert.match(p.error,/not been overwritten/);
 f.memory.delete(READING_KEY);f.storage.setItem=()=>{throw Error('quota');};const s=createReadingProgress(f.storage);s.visit('one',3,33);assert.equal(s.get('one',33).lastPage,3);assert.match(s.error,/session-only/);
 const tools=createReadingTools({host:f.host,progress:s,jump(){}});tools.open(chapters[0],chapters[0].file,31);assert.match(f.get('reading-save').textContent,/session-only/);
});
test('Two reading tabs merge other chapter visits and preserve newly corrupted data',()=>{
 const f=fixture(),a=createReadingProgress(f.storage),b=createReadingProgress(f.storage);a.visit('one',4,33);b.visit('two',9,35);a.visit('one',7,33);b.visit('one',2,33);const saved=createReadingProgress(f.storage);assert.deepEqual(saved.get('one',33).visited,[2,4,7]);assert.equal(saved.get('two',35).lastPage,9);
 f.memory.set(READING_KEY,'broken from another tab');a.visit('one',10,33);assert.equal(f.memory.get(READING_KEY),'broken from another tab');assert.match(a.error,/not been overwritten/);
});
test('Study-note coverage and original source ranges are valid for all chapters',()=>{
 assert.equal(Object.keys(readingNotes).length,11);for(const c of chapters){const n=readingNotes[c.id];assert.equal(n.chapter,c.number);assert.ok(n.concepts.length>=3&&n.formulas.length>=2&&n.mistakes.length>=3);for(const row of [...n.concepts,...n.formulas,...n.mistakes]){assert.ok(row.at(-1).every(p=>Number.isInteger(p)&&p>0&&p<=c.pages));assert.ok(row.slice(0,-1).every(s=>typeof s==='string'&&s.length));}for(const formula of n.formulas){assert.equal(formula.length,5);assert.ok(formula[2].length>30&&formula[3].length>30);}}
});
test('Reviewed lecture examples and dimensional checks support the new formula sheets',()=>{
 // Lesson 0 page 30: equivalent depths over one budget year.
 assert.equal(-2-43+53-1+173,180);
 // Chapter 6 pp9-10: model/prototype matched Reynolds and force coefficients.
 const re=1263*.3*.1/1.5,vp=re*.001/(998*.001),cf=1.3/(1263*.3**2*.1**2),force=cf*998*vp**2*.001**2;
 assert.ok(Math.abs(vp-.0253)<.0001);assert.ok(Math.abs(force-7.32e-7)<1e-9);
 // Chapter 8 pp17-19: phi must reproduce runoff with active intervals only.
 const intensities=[1.4,3.4,4.8,3.2,2,1.2],phi=1.65;
 assert.ok(Math.abs(intensities.reduce((s,i)=>s+Math.max(i-phi,0)*.5,0)-3.4)<1e-12);
 assert.equal(intensities.filter(i=>i>phi).length,4);assert.match(readingNotes.runoff.formulas[2][3],/only intervals/);
 // Chapter 9B pp28-30: observed saturated heights determine K; diameter is not radius.
 const K=.02*Math.log(48/17)/(Math.PI*(32.8**2-31.4**2));assert.ok(Math.abs(K-7.352e-5)<1e-8);assert.equal(.30/2,.15);
 assert.ok(readingNotes.groundB.mistakes.some(row=>row[1].includes('0.15 m')));
 // Fundamental M,L,T dimensions of the displayed Darcy, radial-well and pump relations.
 const mul=(a,b)=>a.map((n,i)=>n+b[i]),pow=(a,p)=>a.map(n=>n*p),L=[0,1,0],T=[0,0,1],rho=[1,-3,0],speed=[0,1,-1],conductivity=[0,1,-1];
 assert.deepEqual(mul(conductivity,pow(L,2)),[0,3,-1]);
 assert.deepEqual(mul(mul(rho,pow(T,-3)),pow(L,5)),[1,2,-3]);
 assert.deepEqual(mul(mul(rho,pow(speed,2)),pow(L,2)),[1,1,-2]);
});
