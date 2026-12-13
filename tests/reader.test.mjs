import test from 'node:test';import assert from 'node:assert/strict';
import {createContinuousReader,createFullscreenController} from '../reader.js';
function fixture(options={}){
 let observe;
 const handlers={};const dom={defaultView:{IntersectionObserver:class{constructor(cb){observe=cb;}observe(){}disconnect(){}}},createElement:()=>new El(),addEventListener:(type,cb)=>handlers[type]=cb};
 class El {
  constructor(){this.ownerDocument=dom;this.children=[];this.style={};this.dataset={};this.hidden=false;this.width=0;this.height=0;this.clientWidth=1000;this.clientHeight=700;this.scrollTop=0;this.attrs={};this.listeners={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x)};}
  append(...els){this.children.push(...els);}replaceChildren(...els){this.children=els;let offset=16;for(const e of els){e.offsetTop=offset;e.offsetHeight=parseFloat(e.children[1]?.style.height||500)+60;offset+=e.offsetHeight;}}
  addEventListener(name,cb){this.listeners[name]=cb;}setAttribute(name,value){this.attrs[name]=value;}getContext(){return {};}
  scrollTo({top}){this.scrollTop=top;}get offsetHeight(){return this.h||600;}set offsetHeight(h){this.h=h;}
 }
 const host=new El(),pageInput=new El(),count=new El(),status=new El(),title=new El();title.textContent='Uniform Flow';
 const renders=[];
 const pdf={numPages:35,async getPage(n){return {rotate:0,getViewport:({scale,rotation})=>({width:(rotation%180?600:800)*scale,height:(rotation%180?800:600)*scale}),render(options){renders.push({n,options});return {promise:Promise.resolve(),cancel(){}};}};}};
 const reader=createContinuousReader({host,pageInput,count,status,title,getPixelRatio:()=>2,...options});
 return {reader,host,pageInput,count,status,title,pdf,renders,dom,handlers,El,observe:entries=>observe(entries)};
}
const settle=async()=>{for(let n=0;n<6;n++)await Promise.resolve();};
test('Reader page notifications preserve the resumed page through jump, scroll and zoom',async()=>{
 const pages=[],f=fixture({onPageChange:page=>pages.push(page)});await f.reader.open(f.pdf,{page:17});await settle();assert.equal(pages.at(-1),17);
 f.reader.jump(28);await settle();assert.equal(pages.at(-1),28);await f.reader.layout({zoom:'page'});assert.equal(pages.at(-1),28);
 f.host.scrollTop=f.host.children[30].offsetTop;f.host.listeners.scroll();assert.equal(pages.at(-1),31);f.reader.close();
});
test('High-quality lectures use finer sampling and release the bitmap when it scrolls away',async()=>{
 const f=fixture();await f.reader.open(f.pdf,{quality:'high'});await settle();const render=f.renders[0];
 assert.equal(render.options.transform[0],4);assert.equal(render.options.canvasContext.imageSmoothingQuality,'high');
 const canvas=f.host.children[0].children[1].children[0];assert.ok(canvas.width>render.options.viewport.width*3);
 f.observe([{target:f.host.children[0],isIntersecting:false}]);await settle();assert.equal(canvas.width,1);assert.equal(canvas.hidden,true);
});
test('Continuous reader stacks all page shells and renders only nearby slides',async()=>{
 const f=fixture();await f.reader.open(f.pdf);await settle();assert.equal(f.host.children.length,35);assert.equal(f.renders.length,1);assert.equal(f.pageInput.max,35);
 f.observe([{target:f.host.children[1],isIntersecting:true}]);await settle();assert.deepEqual(f.renders.map(r=>r.n),[1,2]);
 const canvas=f.host.children[1].children[1].children[0];assert.equal(canvas.hidden,false);
 f.observe([{target:f.host.children[1],isIntersecting:false}]);await settle();assert.equal(canvas.width,1);assert.equal(canvas.hidden,true);
 f.reader.jump(35);await settle();assert.equal(f.pageInput.value,'35');assert.equal(f.renders.at(-1).n,35);assert.ok(f.host.scrollTop>1000);
 f.reader.jump(100);assert.equal(f.pageInput.value,'35');f.reader.jump(-2);assert.equal(f.pageInput.value,'1');
 f.reader.close();assert.equal(f.host.children.length,0);
});
test('Zoom and rotation retain the current page and constrain bitmap allocation',async()=>{
 const f=fixture();await f.reader.open(f.pdf,{page:12});await settle();assert.equal(f.reader.currentPage,12);
 await f.reader.layout({zoom:'2',rotation:90});await settle();assert.equal(f.reader.currentPage,12);
 assert.equal(f.host.children[0].style.width,'1200px');assert.equal(f.host.children[0].children[1].style.height,'1600px');
 const r=f.renders.at(-1);const transform=r.options.transform;const dpr=transform?.[0]||1;assert.ok(r.options.viewport.width*r.options.viewport.height*dpr*dpr<=4000001);
 f.host.scrollTop=f.host.children[19].offsetTop;f.host.listeners.scroll();assert.equal(f.pageInput.value,'20');
});
test('Reader supports bounded scrolling when IntersectionObserver is unavailable',async()=>{
 const f=fixture();delete f.dom.defaultView.IntersectionObserver;await f.reader.open(f.pdf);await settle();assert.ok(f.renders.length<10);
 f.reader.jump(30);f.host.listeners.scroll();await settle();assert.equal(f.pageInput.value,'30');assert.ok(f.renders.some(r=>r.n===30));
});
test('Full screen uses native API and falls back to an expanded reader; Esc exits',async()=>{
 const f=fixture(),panel=new f.El(),button=new f.El();const controls=createFullscreenController({panel,button,dom:f.dom});
 panel.requestFullscreen=async()=>{f.dom.fullscreenElement=panel;};f.dom.exitFullscreen=async()=>{f.dom.fullscreenElement=null;};
 await controls.toggle();assert.equal(button.attrs['aria-pressed'],'true');await controls.exit();assert.equal(button.attrs['aria-pressed'],'false');
 panel.requestFullscreen=async()=>{throw Error('Not supported in embedded browser');};await controls.toggle();assert.ok(panel.classes.has('reader-expanded'));assert.match(button.attrs['aria-label'],/Exit/);
 f.handlers.keydown({key:'Escape'});await settle();assert.equal(panel.classes.has('reader-expanded'),false);assert.equal(button.attrs['aria-pressed'],'false');
});
test('Fit page displays the entire slide within the available width and height',async()=>{
 const f=fixture();await f.reader.open(f.pdf,{page:7,zoom:'page'});await settle();
 let viewport=f.renders.at(-1).options.viewport;assert.ok(viewport.width<=f.host.clientWidth);assert.ok(viewport.height<=f.host.clientHeight-52);assert.equal(f.reader.currentPage,7);
 await f.reader.layout({rotation:90});await settle();viewport=f.renders.at(-1).options.viewport;assert.ok(viewport.height<=f.host.clientHeight-52);assert.ok(viewport.width<=f.host.clientWidth);
});
test('Fullscreen labels update without replacing the compact icon markup',async()=>{
 const f=fixture(),panel=new f.El(),button=new f.El();button.innerHTML='<svg>fullscreen icon</svg>';const changes=[];
 const controls=createFullscreenController({panel,button,dom:f.dom,onResize:active=>changes.push(active)});
 await controls.toggle();assert.equal(button.innerHTML,'<svg>fullscreen icon</svg>');assert.match(button.attrs.title,/Exit/);await controls.exit();assert.equal(button.attrs.title,'Full screen');assert.deepEqual(changes,[true,false]);
});
