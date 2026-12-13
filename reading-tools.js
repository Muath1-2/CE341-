import {readingNotes} from './reading-notes.js';
export const READING_KEY='ce341_reading_v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function createReadingProgress(storage){
 let rows={},writable=true,error='';
 function decode(raw){if(!raw)return {};const data=JSON.parse(raw);if(data.version!==1||!data.files||typeof data.files!=='object'||Array.isArray(data.files))throw Error();return data.files;}
 try{rows=decode(storage.getItem(READING_KEY));}
 catch{writable=false;error='Saved reading progress could not be read. It has not been overwritten.';}
 function get(file,total){const value=rows[file]||{},valid=n=>Number.isInteger(n)&&n>=1&&n<=total;return {lastPage:valid(value.lastPage)?value.lastPage:1,visited:[...new Set(Array.isArray(value.visited)?value.visited.filter(valid):[])].sort((a,b)=>a-b)};}
 return {get,visit(file,page,total){if(!Number.isInteger(page)||page<1||page>total)return get(file,total);
  const pending=get(file,total);
  if(writable){let raw;try{raw=storage.getItem(READING_KEY);}catch{writable=false;error='Reading progress is session-only: device storage is unavailable.';}
   if(writable)try{rows={...rows,...decode(raw)};}catch{writable=false;error='Saved reading progress could not be read. It has not been overwritten.';}
  }
  const value=get(file,total);value.lastPage=page;value.visited=[...new Set([...value.visited,...pending.visited,page])].sort((a,b)=>a-b);rows[file]=value;
  if(writable){try{storage.setItem(READING_KEY,JSON.stringify({version:1,files:rows}));error='';}catch{error='Reading progress is session-only: device storage is unavailable.';}}
  return value;},get error(){return error;}};
}
export function hasReadingNotes(topic){return Object.prototype.hasOwnProperty.call(readingNotes,topic);}
export function createReadingTools({host,progress,jump}){
 let file=null,total=0,current=1;
 const find=selector=>host.querySelector(selector);
 const refs=pages=>`<span class="muted small">Original lecture · PDF pages ${pages.join(', ')}</span>`;
 function renderProgress(){
  const saved=progress.get(file,total),percent=Math.round(100*saved.visited.length/total);
  find('[data-reading-status]').textContent=`${saved.visited.length}/${total} pages visited · Last page ${saved.lastPage} · ${percent}%`;
  find('[data-reading-bar]').style.width=100*saved.visited.length/total+'%';
  find('[data-reading-meter]').setAttribute('aria-valuenow',String(percent));
  find('[data-reading-save]').textContent=progress.error||'Reading progress saves automatically on this device.';
 }
 return {
  resume(path,pages){return progress.get(path,pages).lastPage;},
  open(chapter,path,pages,canonical=true){
   file=null;host.hidden=!hasReadingNotes(chapter.id);if(host.hidden){host.innerHTML='';return;}
   file=path;total=pages;current=1;
   const notes=readingNotes[chapter.id],label=`${chapter.number===0?'Lesson':'Chapter'} ${chapter.label}`;
   host.innerHTML=`<h3>Study tools · ${esc(label)}</h3>
    <details open><summary>Reading Progress</summary><p data-reading-status></p>
     <div class="progress" role="progressbar" aria-label="Pages visited" aria-valuemin="0" aria-valuemax="100" data-reading-meter><span data-reading-bar></span></div>
     <p class="small muted">Visited pages record navigation, not proof of understanding.</p><p class="small muted" data-reading-save role="status"></p>
     <button type="button" class="secondary" data-reading-resume></button>
    </details>
    <p class="small muted">Notes based on the original ${esc(label)} lecture.${canonical?'':' You are reading an alternate version; note references below use the primary lecture PDF.'}</p>
    <details><summary>Key Concepts</summary>${notes.concepts.map(([title,body,pages])=>`<h4>${esc(title)}</h4><p>${esc(body)}</p>${refs(pages)}`).join('')}</details>
    <details><summary>Formula Sheet</summary><p class="small muted">Each formula lists its symbols, unit convention and conditions of use. Keep units consistent.</p>${notes.formulas.map(([title,equation,symbols,use,pages])=>`<section class="reading-formula"><h4>${esc(title)}</h4><p class="reading-equation">${esc(equation)}</p><p><b>Symbols &amp; units:</b> ${esc(symbols)}</p><p><b>Use when:</b> ${esc(use)}</p>${refs(pages)}</section>`).join('')}</details>
    <details><summary>Common Mistakes</summary>${notes.mistakes.map(([title,body,pages])=>`<h4>${esc(title)}</h4><p>${esc(body)}</p>${refs(pages)}`).join('')}</details>`;
   const savedPage=progress.get(file,total).lastPage;
   find('[data-reading-resume]').textContent=`Resume saved page ${savedPage}`;
   find('[data-reading-resume]').onclick=()=>jump(savedPage);
   renderProgress();
  },
  page(page){
   if(!file||host.hidden||!Number.isInteger(page)||page<1||page>total)return;
   const prior=progress.get(file,total);if(page===current&&prior.lastPage===page&&prior.visited.includes(page))return;
   current=page;progress.visit(file,page,total);renderProgress();
  },
  close(){file=null;host.hidden=true;}
 };
}
