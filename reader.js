// Continuous PDF reader. Page shells keep their dimensions; only nearby pages
// hold rendered bitmaps, so long lectures do not allocate every slide at full size.
import {latinDigits,bitmapScale,selectableText} from './pdf-tools.js';
export function createContinuousReader({host,pageInput,count,status,title,pdfjs=null,getPixelRatio=()=>window.devicePixelRatio||1,onPageChange=()=>{}}) {
  const dom=host.ownerDocument;
  let doc=null,frames=[],observer=null,revision=0,current=1,zoom='fit',rotation=0,quality='normal',pending=new Set(),workerRevision=0;
  const tasks=new Set();
  function pageStatus(n){current=n;pageInput.value=latinDigits(n);status.textContent=`Page ${latinDigits(n)} of ${latinDigits(doc.numPages)} · Scroll to read the next slide`;onPageChange(n);}
  function release(frame){
    frame.stamp=(frame.stamp||0)+1;
    frame.task?.cancel();frame.textTask?.cancel();frame.textLayer?.remove();frame.textLayer=null;frame.ready=false;frame.canvas.width=1;frame.canvas.height=1;frame.canvas.hidden=true;frame.message.hidden=false;
  }
  function stop(){
    ++revision;observer?.disconnect();observer=null;pending.clear();for(const task of tasks)task.cancel();tasks.clear();
    for(const frame of frames)release(frame);frames=[];host.replaceChildren();doc=null;
  }
  function jump(n,behavior='smooth'){
    if(!doc)return;
    const value=Number(latinDigits(n));n=Number.isFinite(value)?Math.min(doc.numPages,Math.max(1,Math.trunc(value))):current;
    const frame=frames[n-1];if(!frame)return;
    host.scrollTo({top:Math.max(0,frame.shell.offsetTop-12),behavior});pageStatus(n);
    frame.near=true;pending.add(frame);pump(revision);
  }
  async function pump(token){
    if(workerRevision===token)return;workerRevision=token;
    try{
      while(pending.size && token===revision){
        const frame=pending.values().next().value;pending.delete(frame);
        if(!frame.near||frame.ready||frame.task)continue;
        const stamp=frame.stamp||0;
        const dpr=bitmapScale(frame.viewport,getPixelRatio(),quality);
        frame.canvas.width=Math.ceil(frame.viewport.width*dpr);frame.canvas.height=Math.ceil(frame.viewport.height*dpr);
        const context=frame.canvas.getContext('2d');
        if(quality==='high'){context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';}
        const task=frame.page.render({canvasContext:context,viewport:frame.viewport,transform:dpr===1?null:[dpr,0,0,dpr,0,0]});
        frame.task=task;tasks.add(task);
        let cancelled=false;
        try{
          await task.promise;
          if(token===revision&&frame.near&&stamp===(frame.stamp||0)){frame.ready=true;frame.canvas.hidden=false;frame.message.hidden=true;
            if(pdfjs){try{const text=await selectableText({pdfjs,page:frame.page,viewport:frame.viewport,container:frame.slide});if(token===revision&&frame.near&&stamp===(frame.stamp||0)){frame.textLayer=text.layer;frame.textTask=text.task;}else{text.task?.cancel();text.layer?.remove();}}catch{/* Image-only/unsupported text remains available as the original slide. */}}
          }
        }catch(error){
          cancelled=error.name==='RenderingCancelledException';
          if(token===revision&&!cancelled)frame.message.textContent='This slide could not render. Open the original PDF to view it.';
        }finally{tasks.delete(task);frame.task=null;if(!frame.near)release(frame);else if(cancelled&&token===revision)pending.add(frame);}
      }
    }finally{if(workerRevision===token)workerRevision=0;}
  }
  async function layout(next={}){
    if(!doc)return;
    const activeDoc=doc,token=++revision,target=next.page??current;
    zoom=next.zoom??zoom;rotation=next.rotation??rotation;
    observer?.disconnect();pending.clear();for(const task of tasks)task.cancel();
    for(const frame of frames)release(frame);frames=[];host.replaceChildren();
    status.textContent='Preparing continuous lecture…';
    const edgeToEdge=!!host.closest?.('.is-fullscreen');
    const width=Math.max(180,host.clientWidth-(edgeToEdge?8:32));
    for(let n=1;n<=activeDoc.numPages;n++){
      const page=await activeDoc.getPage(n);if(token!==revision)return;
      const angle=(page.rotate+rotation)%360,base=page.getViewport({scale:1,rotation:angle});
      const scale=zoom==='fit'?width/base.width:zoom==='page'?Math.min(width/base.width,Math.max(120,host.clientHeight-(edgeToEdge?8:52))/base.height):Math.max(.25,Math.min(3,Number(zoom)||1));
      const viewport=page.getViewport({scale,rotation:angle});
      const shell=dom.createElement('article');shell.className='pdf-page';shell.dataset.page=String(n);shell.style.width=viewport.width+'px';
      const label=dom.createElement('div');label.className='pdf-page-label';label.textContent=`Page ${n} / ${activeDoc.numPages}`;
      const slide=dom.createElement('div');slide.className='pdf-slide';slide.style.height=viewport.height+'px';
      const canvas=dom.createElement('canvas');canvas.hidden=true;canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',`${title.textContent}, PDF page ${n} of ${activeDoc.numPages}`);
      const message=dom.createElement('p');message.className='pdf-page-placeholder';message.textContent=`Original lecture · page ${n}`;
      slide.append(canvas,message);shell.append(label,slide);frames.push({shell,slide,canvas,message,page,viewport,near:false,ready:false,task:null});
    }
    if(token!==revision)return;host.replaceChildren(...frames.map(f=>f.shell));
    const Observer=dom.defaultView?.IntersectionObserver;
    if(Observer){
      observer=new Observer(entries=>{
        if(token!==revision)return;
        for(const entry of entries){const frame=frames[Number(entry.target.dataset.page)-1];if(!frame)continue;
          frame.near=entry.isIntersecting;
          if(frame.near){if(!frame.ready)pending.add(frame);}else{pending.delete(frame);release(frame);}
        }
        pump(token);
      },{root:host,rootMargin:quality==='high'?'160px 0px':'1200px 0px'});
      for(const frame of frames)observer.observe(frame.shell);
    }else{
      // Older browsers use the same bounded scroll window without an observer.
      updateNearby();
    }
    jump(target,'auto');
  }
  function updateNearby(){
    if(!doc||observer)return;
    const top=host.scrollTop-1200,bottom=host.scrollTop+host.clientHeight+1200;
    for(const frame of frames){frame.near=frame.shell.offsetTop<bottom&&frame.shell.offsetTop+frame.shell.offsetHeight>top;
      if(frame.near&&!frame.ready)pending.add(frame);else if(!frame.near){pending.delete(frame);release(frame);}}
    pump(revision);
  }
  host.addEventListener('scroll',()=>{
    if(!doc||!frames.length)return;
    const focus=host.scrollTop+Math.min(180,host.clientHeight*.25);
    const frame=frames.find(f=>f.shell.offsetTop+f.shell.offsetHeight>focus)||frames.at(-1);
    pageStatus(Number(frame.shell.dataset.page));updateNearby();
  },{passive:true});
  return {async open(pdf,options={}){stop();doc=pdf;quality=options.quality||'normal';current=1;pageInput.max=doc.numPages;pageInput.setAttribute('lang','en-US');pageInput.setAttribute('dir','ltr');count.textContent='of '+latinDigits(doc.numPages);await layout({zoom:'fit',rotation:0,page:1,...options});},layout,jump,close:stop,get currentPage(){return current;}};
}

export function createFullscreenController({panel,button,dom=panel.ownerDocument,onResize=()=>{}}){
  let expanded=false;
  function sync(){const active=dom.fullscreenElement===panel||expanded;const label=active?'Exit full screen (Esc)':'Full screen';button.setAttribute('aria-label',label);button.setAttribute('title',label);button.setAttribute('data-tooltip',label);button.setAttribute('aria-pressed',String(active));panel.classList.toggle?.('is-fullscreen',active);onResize(active);}
  async function exit(){expanded=false;panel.classList.remove('reader-expanded');if(dom.fullscreenElement===panel){try{await dom.exitFullscreen();}catch{}}sync();}
  async function toggle(){
    if(expanded||dom.fullscreenElement===panel){await exit();return;}
    try{if(!panel.requestFullscreen)throw Error('Fullscreen unavailable');await panel.requestFullscreen();}
    catch{expanded=true;panel.classList.add('reader-expanded');}
    sync();
  }
  dom.addEventListener('fullscreenchange',sync);
  dom.addEventListener('keydown',event=>{if(event.key==='Escape'&&expanded)exit();});
  button.onclick=toggle;return {exit,toggle};
}
