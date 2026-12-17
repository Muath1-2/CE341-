const KEYS=['ce341_progress_v2','ce341_reading_v1'];
const same=(a,b)=>KEYS.every(k=>a[k]===b[k]);
export function createAccountStorage({storage,userId,remote,put,onStatus=()=>{},delay=300}){
 const cacheKey='ce341_account_v1_'+userId;
 let cache=null,cacheReadable=true;
 try{const raw=storage.getItem(cacheKey);if(raw){cache=JSON.parse(raw);if(!cache||!Number.isInteger(cache.revision)||cache.revision<0||!cache.values||typeof cache.values!=='object'||Array.isArray(cache.values)||Object.entries(cache.values).some(([k,v])=>!KEYS.includes(k)||typeof v!=='string'))throw Error();}}
 catch{cacheReadable=false;onStatus('The device account cache is unreadable and has been left untouched.');}
 let record={revision:remote.revision,values:{...remote.values},dirty:false},conflict=false,timer=null,inFlight=null;
 if(cache&&same(cache.values,remote.values)){record.dirty=false;}
 else if(cache&&(cache.dirty||cache.revision>remote.revision)){
  record={revision:cache.revision,values:{...cache.values},dirty:true};conflict=cache.revision!==remote.revision;
 }
 function persist(){if(cacheReadable)storage.setItem(cacheKey,JSON.stringify(record));}
 try{persist();}catch{onStatus('Account progress is in memory; device storage is unavailable.');}
 async function flush(){
  clearTimeout(timer);
  if(inFlight){await inFlight;return flush();}
  if(conflict)throw Error('Progress changed in another window. Your device copy is preserved; reopen the account before continuing.');
  if(!record.dirty)return;
  const values={...record.values},revision=record.revision;
  inFlight=(async()=>{
   try{const result=await put({revision,values});record.revision=result.revision;record.dirty=!same(values,record.values);persist();onStatus(record.dirty?'Saving account progress…':'Account progress saved.');}
   catch(error){if(error.status===409)conflict=true;onStatus(error.message||'Account sync failed. Your device copy is kept.');throw error;}
  })();
  try{await inFlight;}finally{inFlight=null;}
  if(record.dirty)return flush();
 }
 function queue(){clearTimeout(timer);timer=setTimeout(()=>flush().catch(()=>{}),delay);}
 if(conflict)onStatus('Account progress changed elsewhere. This device copy is preserved; reopen the account before continuing.');
 else if(record.dirty)queue();
 return {cacheKey,flush,
  useServerProgress(latest){clearTimeout(timer);storage.setItem(cacheKey+'_preserved_'+crypto.randomUUID(),JSON.stringify(record));record={revision:latest.revision,values:{...latest.values},dirty:false};conflict=false;persist();},
  getItem:key=>KEYS.includes(key)?record.values[key]??null:null,
  setItem(key,value){if(!KEYS.includes(key))throw Error('Unsupported progress key');if(conflict)throw Error('Account progress needs review');record.values[key]=String(value);record.dirty=true;try{persist();}finally{queue();}onStatus('Saved on this device · syncing account…');}
 };
}

export async function prepareAccount({dom=document,location=globalThis.location,storage={getItem:key=>globalThis.localStorage.getItem(key),setItem:(key,value)=>globalThis.localStorage.setItem(key,value)},request=globalThis.fetch?.bind(globalThis),backend=null}={}){
 const el=id=>dom.getElementById(id),button=el('accountButton');if(!button)return null;
 const dialog=el('accountDialog'),status=el('accountMessage'),sync=el('accountSync'),form=el('accountForm');
 const notify=message=>{sync.textContent=message;};
 let available=false,user=null,adapter=null,mode='login',busy=false;
 async function api(path,method='GET',body){
  if(backend)return backend.api(path,method,body,user?.id);
  const response=await request('/api/'+path,{method,credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','X-CE341-Request':'1',...(user?{'X-CE341-User':user.id}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
  const data=await response.json();
  if(!response.ok){const error=Error(data.error||'The account service could not complete this request.');error.status=response.status;throw error;}
  return data;
 }
 function setMode(next){mode=next;el('accountNameRow').hidden=mode!=='register';el('accountName').required=mode==='register';el('accountPassword').minLength=mode==='register'?10:1;el('accountPassword').autocomplete=mode==='register'?'new-password':'current-password';el('accountSubmit').textContent=mode==='register'?'Create account':'Sign in';el('accountHeading').textContent=mode==='register'?'Create your study account':'Sign in';status.textContent='';}
 function open(){
  el('accountGuest').hidden=!!user||!available;el('accountSignedIn').hidden=!user;
  form.hidden=!!user||!available;el('accountUnavailable').hidden=available;
  if(user)el('accountIdentity').textContent=`${user.name} · ${user.email}`;
  setMode('login');dialog.showModal();
 }
 button.onclick=open;
 dialog.addEventListener?.('close',()=>{el('accountPassword').value='';});
 el('accountClose').onclick=()=>{el('accountPassword').value='';dialog.close();};
 el('accountLoginMode').onclick=()=>setMode('login');el('accountRegisterMode').onclick=()=>setMode('register');
 el('accountCopyGuest').checked=false;
 if(backend){el('accountNote').textContent='Your practice, quizzes and reading progress sync to your account. This project demonstration does not verify email ownership. Guest progress is kept separately.';el('accountUnavailable').textContent='The account service is unavailable right now. Your guest progress stays saved on this device. Reload to try signing in again.';}
 function guestValues(){const values={};for(const key of KEYS){const raw=storage.getItem(key);if(raw){const parsed=JSON.parse(raw);if(parsed?.version!==(key===KEYS[0]?2:1))throw Error('Guest progress could not be read; the original has been kept.');values[key]=raw;}}return values;}
 form.onsubmit=async event=>{
  event.preventDefault();if(busy)return;busy=true;el('accountSubmit').disabled=true;status.textContent='Please wait…';
  let signedIn=false;
  try{
   const copy=el('accountCopyGuest').checked?guestValues():null;
   const data=await api('auth/'+(mode==='register'?'register':'login'),'POST',{name:el('accountName').value,email:el('accountEmail').value,password:el('accountPassword').value});
   el('accountPassword').value='';
   if(data.confirmationRequired){status.textContent=data.message;return;}
   if(!data.user?.id)throw Error('No signed-in account was returned. Please try again.');
   user=data.user;signedIn=true;
   if(copy&&Object.keys(copy).length){const progress=await api('progress');if(!Object.keys(progress.values).length)await api('progress','PUT',{revision:progress.revision,values:copy});}
   location.reload();
  }catch(error){status.textContent=error.message;if(signedIn){globalThis.alert?.('You are signed in, but guest progress could not be copied. Your original guest history is preserved. Your account will now open.');location.reload();}}
  finally{busy=false;el('accountSubmit').disabled=false;}
 };
 el('accountLogout').onclick=async()=>{
  if(busy)return;busy=true;el('accountLogout').disabled=true;
  try{await adapter?.flush();await api('auth/logout','POST',{});location.reload();}
  catch(error){status.textContent=error.message;}
  finally{busy=false;el('accountLogout').disabled=false;}
 };
 el('accountReload').onclick=async()=>{
  if(busy||!confirm('Open the last progress saved to this account? The current device copy will be preserved separately.'))return;
  busy=true;el('accountReload').disabled=true;
  try{try{await adapter.flush();}catch{/* Resolve a conflict from the preserved device copy. */}const latest=await api('progress');adapter.useServerProgress(latest);location.reload();}
  catch(error){status.textContent=error.message;}
  finally{busy=false;el('accountReload').disabled=false;}
 };
 if(!backend&&(!['localhost','127.0.0.1'].includes(location.hostname)||location.protocol!=='http:')){
  button.textContent='Account';notify('Guest progress · saved on this device');return null;
 }
 try{
  const session=await api('auth/session');available=true;user=session.user;
  if(user){
   const remote=await api('progress');adapter=createAccountStorage({storage,userId:backend?.cacheScope?backend.cacheScope+'_'+user.id:user.id,remote,put:body=>api('progress','PUT',body),onStatus:notify});
   button.textContent='My account';el('accountIdentity').textContent=user.name;
   if(!sync.textContent)notify('Signed in · account progress restored');
   // Other tabs can replace the cookie. Never save one account's state to another.
   dom.addEventListener('visibilitychange',async()=>{if(dom.visibilityState==='visible')try{const session=await api('auth/session');if(session.user?.id!==user.id)location.reload();}catch{notify('Account service is unavailable; your device copy is kept.');}});
   backend?.subscribe?.(id=>{if(id!==user.id)queueMicrotask(()=>location.reload());});
   return adapter;
  }
  button.textContent='Sign in';notify('Guest progress · saved on this device');
 }catch(error){if(user)throw error;button.textContent='Account';notify('Guest progress · account service unavailable');}
 return null;
}
