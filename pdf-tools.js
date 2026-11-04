export function latinDigits(value){return String(value??'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0));}
export function bitmapScale(viewport,pixelRatio=1,quality='normal'){
  // Chapters 0/8 use finer supersampling; bound both memory and canvas sides.
  return quality==='high'?Math.min(4,Math.sqrt(24000000/(viewport.width*viewport.height)),8192/Math.max(viewport.width,viewport.height)):Math.min(pixelRatio,2,Math.sqrt(4000000/(viewport.width*viewport.height)));
}
export const normalizeText=text=>String(text||'').normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
export function exactHighlight(text,phrase){const t=normalizeText(text),p=normalizeText(phrase);return p.length>=8&&t.includes(p);}
export async function selectableText({pdfjs,page,viewport,container,phrase=''}){
  const layer=container.ownerDocument.createElement('div');layer.className='textLayer';
  layer.style.setProperty('--total-scale-factor',String(viewport.scale));layer.style.setProperty('--scale-round-x','1px');layer.style.setProperty('--scale-round-y','1px');
  container.append(layer);const content=await page.getTextContent();
  if(!content.items.some(item=>item.str?.trim())){layer.remove();return {layer:null,matches:0,selectable:false};}
  const task=new pdfjs.TextLayer({textContentSource:content,container:layer,viewport});
  try{await task.render();}catch(error){layer.remove();throw error;}
  let matches=0;for(const span of task.textDivs||layer.querySelectorAll('span'))if(exactHighlight(span.textContent,phrase)){span.classList.add('source-highlight');matches++;}
  return {layer,task,matches,selectable:true};
}
export function installSelectionActions(container){
  const dom=container.ownerDocument,bar=dom.createElement('div');bar.className='selection-actions';bar.hidden=true;
  const copy=dom.createElement('button');copy.type='button';copy.className='secondary';copy.textContent='Copy';
  const status=dom.createElement('span');status.setAttribute('role','status');bar.append(copy,status);container.append(bar);
  let selected='';
  function update(){const selection=dom.getSelection();if(!selection||selection.isCollapsed||!container.contains(selection.anchorNode)||!container.contains(selection.focusNode)){bar.hidden=true;return;}
    selected=selection.toString().trim();bar.hidden=!selected;if(!selected)return;
    status.textContent='';
  }
  container.addEventListener('mouseup',update);container.addEventListener('keyup',update);
  copy.onclick=async()=>{try{await dom.defaultView.navigator.clipboard.writeText(selected);status.textContent='Copied.';}catch{status.textContent='Press Ctrl+C to copy the selected text.';}};
  dom.addEventListener('selectionchange',()=>{const s=dom.getSelection();if(!s||s.isCollapsed||!container.contains(s.anchorNode)||!container.contains(s.focusNode))bar.hidden=true;});
  return {hide(){bar.hidden=true;},destroy(){bar.remove();}};
}
