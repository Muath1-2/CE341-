import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {latinDigits,bitmapScale,exactHighlight,selectableText} from '../pdf-tools.js';
import {questions,chapters,practiceTopics} from '../bank.js';
test('All page number scripts normalize to ASCII without locale-dependent formatting',()=>{
 assert.equal(latinDigits('٦ of ۳۳'),'6 of 33');assert.equal(latinDigits('٠١٢٣٤٥٦٧٨٩'),'0123456789');assert.equal(latinDigits('۰۱۲۳۴۵۶۷۸۹'),'0123456789');
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/id="pdfPage" type="text"[^>]*lang="en-US" dir="ltr"/);
});
test('Higher resolution is bounded and ordinary chapter rendering keeps its previous scale',()=>{
 const viewport={width:1200,height:900};assert.equal(bitmapScale(viewport,1,'normal'),1);assert.equal(bitmapScale(viewport,2,'normal'),Math.min(2,Math.sqrt(4000000/1080000)));assert.equal(bitmapScale(viewport,1,'high'),4);
 for(const viewport of [{width:4000,height:3000},{width:12000,height:300},{width:300,height:12000}]){
  const scale=bitmapScale(viewport,2,'high');assert.ok(scale**2*viewport.width*viewport.height<=24000001);assert.ok(Math.ceil(Math.max(viewport.width,viewport.height)*scale)<=8192);
 }
 const source=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');assert.match(source,/quality:\[0,8\]\.includes\(c.number\)\?'high':'normal'/);
});
test('All eleven active topics and 150 questions; difficulty, translation and source-preview controls remain absent',()=>{
 assert.equal(questions.length,150);assert.equal(practiceTopics.length,11);assert.equal(chapters.length,11);
 for(const topic of practiceTopics)assert.equal(questions.filter(q=>q.topic===topic.id).length,topic.number<=6?14:13);
 assert.ok(questions.filter(q=>q.newAIDraft).length>=6);assert.ok(new Set(questions.filter(q=>q.newAIDraft).map(q=>q.topic)).size>=3);
 for(const q of questions){assert.ok(q.source.pages.includes(q.source.previewPage));if(q.type==='numeric')assert.ok(q.calculation);}
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8'),tools=fs.readFileSync(new URL('../pdf-tools.js',import.meta.url),'utf8');
 assert.doesNotMatch(html+app,/practiceDifficulty|quizDifficulty|Preview Source|data-preview/);assert.doesNotMatch(tools,/translate.google|Translate to Arabic/);
 assert.doesNotMatch(html,/Ten questions per selected topic|covering Chapters 1–5/);
 assert.match(html,/<footer[^>]*>CE341 Study Tutor · Developed by Muath Hamad<\/footer>/);
});
function mockDOM(){
 const handlers={},dialogs=[];let closed=0;
 const dom={defaultView:{},getSelection:()=>null,activeElement:{focus(){}},addEventListener:(name,fn)=>handlers[name]=fn,body:{append:e=>dialogs.push(e)},createElement:tag=>new El(tag)};
 class El{
  constructor(tag){this.tagName=tag;this.ownerDocument=dom;this.children=[];this.dataset={};this.style={setProperty(){}};this.textContent='';this.value='';this.hidden=false;this.attrs={};this.classes=new Set();this.classList={add:v=>this.classes.add(v)};this.clientWidth=1000;this.map={};}
  set innerHTML(v){this.html=v;for(const key of ['[data-close]','[data-source]','[data-pages]','[data-note]','[data-slide]','[data-original]','.preview-surface','canvas'])this.map[key]=new El(key==='canvas'?'canvas':'div');}
  querySelector(key){return this.map[key];}querySelectorAll(){return this.children;}
  append(...els){this.children.push(...els);}remove(){this.removed=true;}setAttribute(k,v){this.attrs[k]=v;}removeAttribute(k){delete this.attrs[k];}addEventListener(name,fn){this[name]=fn;}focus(){}showModal(){this.modal=true;}close(){closed++;}getContext(){return {};}
 }
 const pdfjs={TextLayer:class{constructor({container,textContentSource}){this.container=container;this.content=textContentSource;this.textDivs=[];}async render(){for(const item of this.content.items){const e=new El('span');e.textContent=item.str;this.textDivs.push(e);this.container.append(e);}}cancel(){}}};
 return {dom,pdfjs,El,dialogs,closed:()=>closed};
}
test('Text layer preserves source text, highlights exact matches and skips image-only pages',async()=>{
 const f=mockDOM(),container=new f.El('div'),page={getTextContent:async()=>({items:[{str:'Uniform flow remains constant'}],styles:{}})};
 const result=await selectableText({pdfjs:f.pdfjs,page,viewport:{scale:1},container,phrase:'uniform flow'});assert.equal(result.matches,1);assert.equal(result.task.textDivs[0].textContent,'Uniform flow remains constant');assert.ok(result.task.textDivs[0].classes.has('source-highlight'));
 const scanned=await selectableText({pdfjs:f.pdfjs,page:{getTextContent:async()=>({items:[]})},viewport:{scale:1},container});assert.equal(scanned.selectable,false);assert.equal(scanned.matches,0);
});
