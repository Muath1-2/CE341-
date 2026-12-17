import test from 'node:test';import assert from 'node:assert/strict';
import {createAccountStorage,prepareAccount} from '../account.js';
const key='ce341_progress_v2',reading='ce341_reading_v1';
const memory=()=>{const map=new Map();return {map,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};};
test('Each account has a separate durable cache and server snapshot; guest progress is untouched',async()=>{
 const disk=memory();disk.setItem(key,'guest original');let remote={revision:0,values:{}};
 const a=createAccountStorage({storage:disk,userId:'alice',remote,put:async body=>(remote={revision:body.revision+1,values:body.values})});
 a.setItem(key,'alice results');a.setItem(reading,'alice page 12');await a.flush();
 const b=createAccountStorage({storage:disk,userId:'bob',remote:{revision:0,values:{}},put:async()=>({revision:1})});
 assert.equal(b.getItem(key),null);b.setItem(key,'bob results');await b.flush();
 const reopened=createAccountStorage({storage:disk,userId:'alice',remote,put:async()=>{throw Error('not needed');}});
 assert.equal(reopened.getItem(key),'alice results');assert.equal(reopened.getItem(reading),'alice page 12');assert.equal(disk.getItem(key),'guest original');assert.equal(reopened.getItem('ce341_attempts'),null);
});
test('Failed account sync preserves the pending device copy and retries after reopening',async()=>{
 const disk=memory(),remote={revision:0,values:{}};
 const a=createAccountStorage({storage:disk,userId:'a',remote,put:async()=>{throw Error('offline');}});
 a.setItem(key,'pending');await assert.rejects(a.flush(),/offline/);
 const reopened=createAccountStorage({storage:disk,userId:'a',remote,put:async()=>({revision:1})});await reopened.flush();
 assert.equal(reopened.getItem(key),'pending');assert.equal(JSON.parse(disk.getItem(a.cacheKey)).dirty,false);
});
test('An acknowledged upload is recognized after reload without duplicating or losing it',async()=>{
 const disk=memory();disk.setItem('ce341_account_v1_a',JSON.stringify({revision:0,values:{[key]:'saved'},dirty:true}));
 const a=createAccountStorage({storage:disk,userId:'a',remote:{revision:1,values:{[key]:'saved'}},put:async()=>{throw Error('should not upload');}});
 await a.flush();assert.equal(a.getItem(key),'saved');assert.equal(JSON.parse(disk.getItem(a.cacheKey)).revision,1);
});
test('Revision conflicts and malformed device caches are preserved rather than silently overwritten',async()=>{
 const disk=memory();const cache='ce341_account_v1_a',raw=JSON.stringify({revision:0,values:{[key]:'local'},dirty:true});disk.setItem(cache,raw);
 const a=createAccountStorage({storage:disk,userId:'a',remote:{revision:1,values:{[key]:'other tab'}},put:async()=>{throw Error('must not upload');}});
 await assert.rejects(a.flush(),/changed/);assert.equal(a.getItem(key),'local');assert.equal(disk.getItem(cache),raw);
 a.useServerProgress({revision:1,values:{[key]:'other tab'}});assert.equal(a.getItem(key),'other tab');assert.ok([...disk.map.entries()].some(([k,v])=>k.startsWith(cache+'_preserved_')&&JSON.parse(v).values[key]==='local'));
 disk.setItem(cache,'{bad json');const b=createAccountStorage({storage:disk,userId:'a',remote:{revision:1,values:{[key]:'server'}},put:async()=>({revision:2})});
 b.setItem(key,'new work');await b.flush();assert.equal(disk.getItem(cache),'{bad json');
});
function ui(){
 const nodes=new Map(),storage=memory();let reloads=0;
 const dom={getElementById:id=>{if(!nodes.has(id))nodes.set(id,{value:'',checked:false,textContent:'',hidden:false,disabled:false,showModal(){this.open=true;},close(){this.open=false;}});return nodes.get(id);},addEventListener(){}};
 const el=dom.getElementById,location={hostname:'localhost',protocol:'http:',reload(){reloads++;}};
 return {dom,el,storage,location,reloads:()=>reloads};
}
test('Account UI registers, imports guest progress only by choice and clears the password',async()=>{
 const f=ui();const original='{"version":2,"attempts":[],"quizzes":[]}';f.storage.setItem(key,original);const calls=[];
 const user={id:'alice',name:'Alice',email:'alice@example.test'};
 await prepareAccount({...f,request:async(path,options)=>{calls.push({path,options});return {ok:true,json:async()=>path.endsWith('session')?{user:null}:path.endsWith('register')?{user}:path==='/api/progress'?{revision:0,values:{}}:{}};}});
 f.el('accountButton').onclick();assert.equal(f.el('accountDialog').open,true);f.el('accountRegisterMode').onclick();assert.equal(f.el('accountName').required,true);
 f.el('accountName').value='Alice';f.el('accountEmail').value=user.email;f.el('accountPassword').value='Study-password-341';f.el('accountCopyGuest').checked=true;
 await f.el('accountForm').onsubmit({preventDefault(){}});assert.equal(f.reloads(),1);assert.equal(f.el('accountPassword').value,'');assert.equal(f.storage.getItem(key),original);
 assert.equal(calls.find(c=>c.options.method==='PUT').options.headers['X-CE341-User'],'alice');
 assert.equal(JSON.parse(calls.find(c=>c.options.method==='PUT').options.body).values[key],original);
 assert.ok([...f.storage.map.values()].every(v=>!v.includes('Study-password-341')));
});
test('Standalone/hosted guest mode honestly shows unavailable accounts without sending a password',async()=>{
 const f=ui();f.location.hostname='muath1-2.github.io';f.location.protocol='https:';
 const adapter=await prepareAccount({...f,request:async()=>{throw Error('should not send');}});assert.equal(adapter,null);
 f.el('accountButton').onclick();assert.equal(f.el('accountUnavailable').hidden,false);assert.equal(f.el('accountGuest').hidden,true);assert.equal(f.el('accountForm').hidden,true);
});
test('Signed-in UI restores an account and flushes progress before signing out',async()=>{
 const f=ui(),user={id:'a',name:'<svg onload=evil()>',email:'a@example.test'};const calls=[];
 const a=await prepareAccount({...f,request:async(path,options)=>{calls.push(path);return {ok:true,json:async()=>path.endsWith('session')?{user}:path==='/api/progress'&&options.method==='GET'?{revision:0,values:{}}:{revision:1}};}});
 a.setItem(key,'results');f.el('accountButton').onclick();assert.equal(f.el('accountIdentity').textContent,user.name+' · '+user.email);
 await f.el('accountLogout').onclick();assert.equal(f.reloads(),1);assert.ok(calls.lastIndexOf('/api/progress')<calls.lastIndexOf('/api/auth/logout'));
});

test('Hosted signup requiring email confirmation leaves guest progress intact and never opens a false session',async()=>{
 const f=ui();f.location.protocol='https:';f.location.hostname='muath1-2.github.io';f.storage.setItem(key,'{"version":2}');let writes=0;
 const backend={api:async(path)=>path==='auth/session'?{user:null}:path==='auth/register'?{user:null,confirmationRequired:true,message:'Check your email'}:(writes++,{})};
 await prepareAccount({...f,backend});f.el('accountButton').onclick();f.el('accountRegisterMode').onclick();f.el('accountPassword').value='Study-password-341';
 await f.el('accountForm').onsubmit({preventDefault(){}});assert.equal(f.reloads(),0);assert.equal(f.el('accountPassword').value,'');assert.equal(f.el('accountMessage').textContent,'Check your email');assert.equal(writes,0);assert.equal(f.storage.getItem(key),'{"version":2}');
});

test('A restored hosted account uses a project-specific cache and server-checked user id',async()=>{
 const f=ui();f.location.protocol='https:';f.location.hostname='muath1-2.github.io';const calls=[];
 const backend={cacheScope:'project',api:async(path,method,body,expected)=>{calls.push({path,expected});return path==='auth/session'?{user:{id:'a',name:'Alice',email:'a@example.test'}}:method==='PUT'?{revision:1}:{revision:0,values:{}};}};
 const adapter=await prepareAccount({...f,backend});assert.equal(adapter.cacheKey,'ce341_account_v1_project_a');adapter.setItem(key,'results');await adapter.flush();assert.equal(calls.at(-1).expected,'a');
});

test('A failed optional guest copy still opens the authenticated account and keeps the guest history',async()=>{
 const f=ui();const original='{"version":2}';f.storage.setItem(key,original);
 const backend={api:async(path)=>path==='auth/session'?{user:null}:path==='auth/login'?{user:{id:'a'}}:Promise.reject(Error('sync unavailable'))};
 await prepareAccount({...f,backend});f.el('accountCopyGuest').checked=true;await f.el('accountForm').onsubmit({preventDefault(){}});
 assert.equal(f.reloads(),1);assert.equal(f.storage.getItem(key),original);assert.equal(f.el('accountMessage').textContent,'sync unavailable');
});
