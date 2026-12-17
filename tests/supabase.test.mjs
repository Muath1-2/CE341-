import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';
import {hostedLocation,validateHostedConfig,createSupabaseBackend,hostedClientOptions} from '../supabase-client.js';
const config={enabled:true,projectUrl:'https://testproject.supabase.co',publishableKey:'sb_publishable_test',siteUrl:'https://muath1-2.github.io/CE341-/'};
function fixture(){
 const user={id:'alice',email:'alice@example.test',user_metadata:{name:'Alice'}};let current={access_token:'alice-token',user};const calls=[];
 const auth={getSession:async()=>({data:{session:current}}),getUser:async token=>({data:{user:token==='alice-token'?user:{id:'bob',email:'bob@example.test'}}}),signUp:async()=>({data:{user,session:null}}),signInWithPassword:async()=>({data:{user,session:current}}),signOut:async()=>({error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})};
 const f={auth,user,calls,setSession:s=>{current=s;},response:[{revision:1,values_json:{ce341_progress_v2:'{"version":2}'}}],status:200};
 f.backend=createSupabaseBackend({client:{auth},config,request:async(url,options)=>{calls.push({url,options});return {ok:f.status===200,status:f.status,json:async()=>f.response};}});return f;
}
test('Hosted accounts are restricted to the configured HTTPS site; offline/local editions do not contact cloud auth',()=>{
 assert.equal(hostedLocation(config,{protocol:'https:',hostname:'muath1-2.github.io',pathname:'/CE341-/'}),true);
 for(const location of [{protocol:'file:'},{protocol:'http:',hostname:'localhost',pathname:'/CE341-/'},{protocol:'https:',hostname:'evil.example',pathname:'/CE341-/'},{protocol:'https:',hostname:'muath1-2.github.io',pathname:'/other/'}])assert.equal(hostedLocation(config,location),false);
 assert.equal(hostedLocation({...config,enabled:false},{protocol:'https:',hostname:'muath1-2.github.io',pathname:'/CE341-/'}),false);
});
test('Public configuration rejects secret keys, embedded credentials and insecure backend URLs',()=>{
 assert.equal(validateHostedConfig(config).scope,'testproject');
 for(const bad of [{publishableKey:'sb_secret_bad'},{publishableKey:'service_role'},{projectUrl:'http://testproject.supabase.co'},{projectUrl:'https://attacker.example'},{projectUrl:'https://user:password@testproject.supabase.co'}])assert.throws(()=>validateHostedConfig({...config,...bad}));
});
test('Instant signup uses the supported non-PKCE flow and ignores session tokens in URLs; confirmation mode uses PKCE',()=>{
 const demo=hostedClientOptions({...config,emailConfirmation:false}).auth;
 assert.equal(demo.flowType,'implicit');assert.equal(demo.detectSessionInUrl,false);assert.equal(demo.persistSession,true);assert.equal(demo.autoRefreshToken,true);
 const confirmed=hostedClientOptions({...config,emailConfirmation:true}).auth;assert.equal(confirmed.flowType,'pkce');assert.equal(confirmed.detectSessionInUrl,true);
});
test('Bundled official SDK matches its pinned dependency fingerprint and works without runtime CDN downloads',async()=>{
 const root=new URL('../',import.meta.url),lock=JSON.parse(fs.readFileSync(new URL('vendor/supabase-lock.json',root),'utf8'));
 assert.equal(lock.version,'2.120.1');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL(lock.file,root))).digest('hex'),lock.sha256);
 const sdk=await import('../vendor/supabase-2.120.1.mjs');assert.equal(typeof sdk.createClient,'function');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL(lock.moduleFile,root))).digest('hex'),lock.moduleSHA256);
 let calls=0;const client=sdk.createClient(config.projectUrl,config.publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:async()=>{calls++;throw Error('No network needed');}}});
 assert.equal((await client.auth.getSession()).data.session,null);assert.equal(calls,0);client.auth.stopAutoRefresh();
});
test('Cloud session identity comes from the verified user endpoint, not editable metadata',async()=>{
 const f=fixture();f.user.user_metadata.role='admin';const result=await f.backend.api('auth/session');assert.deepEqual(result,{user:{id:'alice',email:'alice@example.test',name:'Alice'}});assert.equal(result.user.role,undefined);
});
test('Email-confirmation signup remains pending and does not fabricate a signed-in user',async()=>{
 const f=fixture();let args;f.auth.signUp=async input=>{args=input;return {data:{user:f.user,session:null}};};
 const result=await f.backend.api('auth/register','POST',{name:'Alice',email:'alice@example.test',password:'Study-password-341'});
 assert.equal(result.user,null);assert.equal(result.confirmationRequired,true);assert.equal(args.options.emailRedirectTo,config.siteUrl);assert.equal(f.calls.length,0);
});
test('Immediate demo signup and password sign-in return only a public account identity',async()=>{
 const f=fixture();f.auth.signUp=async()=>({data:{user:f.user,session:{access_token:'private'}}});
 const body={name:'Alice',email:'alice@example.test',password:'Study-password-341'};
 for(const path of ['auth/register','auth/login']){const result=await f.backend.api(path,'POST',body);assert.equal(result.user.id,'alice');assert.ok(!JSON.stringify(result).includes('private'));}
});
test('An unconfirmed email and delivery throttling return useful errors',async()=>{
 const f=fixture();f.auth.signInWithPassword=async()=>({error:{code:'email_not_confirmed'}});await assert.rejects(f.backend.api('auth/login','POST',{email:'alice@example.test',password:'Study-password-341'}),/Confirm your email/);
 f.auth.signUp=async()=>({error:{code:'over_email_send_rate_limit'}});await assert.rejects(f.backend.api('auth/register','POST',{name:'Alice',email:'alice@example.test',password:'Study-password-341'}),/confirmation email could not be sent/);
});
test('Bound verified tokens and the public API key are sent only to this project; passwords never enter a progress request',async()=>{
 const f=fixture();assert.deepEqual(await f.backend.api('progress','GET',undefined,'alice'),{revision:1,values:{ce341_progress_v2:'{"version":2}'}});
 const call=f.calls[0];assert.equal(new URL(call.url).origin,config.projectUrl);assert.match(call.url,/user_id=eq.alice/);assert.equal(call.options.headers.apikey,config.publishableKey);assert.equal(call.options.headers.Authorization,'Bearer alice-token');assert.equal(call.options.credentials,'omit');assert.equal(call.options.body,undefined);
});
test('A stale tab cannot read or save one account under another account session',async()=>{
 const f=fixture();f.setSession({access_token:'bob-token',user:{id:'bob'}});
 for(const method of ['GET','PUT'])await assert.rejects(f.backend.api('progress',method,{revision:0,values:{}},'alice'),e=>e.status===409);
 assert.equal(f.calls.length,0);
});
test('Unauthenticated requests cannot reach progress; sign-out is scoped to the current session',async()=>{
 const f=fixture();f.setSession(null);await assert.rejects(f.backend.api('progress','GET',undefined,'alice'),e=>e.status===401);assert.equal(f.calls.length,0);
 f.setSession({access_token:'alice-token',user:f.user});let scope;f.auth.signOut=async args=>{scope=args.scope;return {error:null};};assert.deepEqual(await f.backend.api('auth/logout','POST',{},'alice'),{ok:true});assert.equal(scope,'local');
});
test('Cloud saves use the atomic revision RPC and recognize conflicts without overwriting another snapshot',async()=>{
 const f=fixture();f.response=2;assert.deepEqual(await f.backend.api('progress','PUT',{revision:1,values:{}},'alice'),{revision:2});
 assert.match(f.calls[0].url,/rpc\/ce341_save_progress$/);assert.deepEqual(JSON.parse(f.calls[0].options.body),{p_expected_revision:1,p_study_values:{}});
 f.status=409;f.response={code:'40001'};await assert.rejects(f.backend.api('progress','PUT',{revision:1,values:{}},'alice'),e=>e.status===409);
});
test('Uninitialized tables and unreadable progress are explained without silently creating or clearing account history',async()=>{
 const f=fixture();f.status=404;f.response={code:'PGRST205'};await assert.rejects(f.backend.api('progress','GET',undefined,'alice'),/setup is not ready/);
 f.status=200;f.response=[{revision:1,values_json:{password:'bad'}}];await assert.rejects(f.backend.api('progress','GET',undefined,'alice'),/has not been overwritten/);
});
