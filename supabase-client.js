const STUDY_KEYS=['ce341_progress_v2','ce341_reading_v1'];
const publicUser=user=>user?{id:user.id,email:user.email||'',name:typeof user.user_metadata?.name==='string'?user.user_metadata.name.slice(0,80):(user.email||'Student')}:null;
function fail(message,status=400){const error=Error(message);error.status=status;return error;}
function authError(error){
 if(error?.code==='email_not_confirmed')return fail('Confirm your email before signing in.',401);
 if(['over_email_send_rate_limit','email_address_not_authorized'].includes(error?.code))return fail('A confirmation email could not be sent. Please contact the course owner or try again later.',429);
 return fail(error?.message||'The account service could not complete this request.',error?.status||400);
}
function validValues(values){return values&&typeof values==='object'&&!Array.isArray(values)&&Object.entries(values).every(([k,v])=>STUDY_KEYS.includes(k)&&typeof v==='string');}
export function hostedLocation(config,location){
 if(!config?.enabled||location?.protocol!=='https:')return false;
 try{const site=new URL(config.siteUrl);return location.hostname===site.hostname&&(location.pathname||'/').startsWith(site.pathname);}catch{return false;}
}
export function validateHostedConfig(config){
 const project=new URL(config.projectUrl),site=new URL(config.siteUrl);
 if(project.protocol!=='https:'||!project.hostname.endsWith('.supabase.co')||project.pathname!=='/'||project.search||project.hash||project.username||project.password||site.protocol!=='https:'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(config.publishableKey))throw Error('Invalid public account configuration.');
 return {projectUrl:project.origin,siteUrl:site.href,scope:project.hostname.split('.')[0]};
}
export function createSupabaseBackend({client,config,request=globalThis.fetch?.bind(globalThis)}){
 const {projectUrl,siteUrl,scope}=validateHostedConfig(config);
 async function identity(expected){
  const {data,error}=await client.auth.getSession();if(error)throw authError(error);
  const session=data?.session;if(!session)return {session:null,user:null};
  const verified=await client.auth.getUser(session.access_token);
  if(verified.error)throw authError(verified.error);
  const user=verified.data?.user;if(!user)throw fail('Please sign in.',401);
  if(expected&&user.id!==expected)throw fail('The signed-in account changed. Reopen the account before continuing.',409);
  return {session,user};
 }
 async function dataRequest(path,method,body,who){
  const response=await request(projectUrl+'/rest/v1/'+path,{method,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:config.publishableKey,Authorization:'Bearer '+who.session.access_token,'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
  const data=await response.json();
  if(!response.ok){
   if(data?.code==='40001'||response.status===409)throw fail('Progress changed in another window. Your device copy is preserved; reopen the account before continuing.',409);
   if(['PGRST205','PGRST202','42P01','42883'].includes(data?.code))throw fail('Account progress setup is not ready. Please contact the course owner.',503);
   throw fail(data?.message||'Account progress could not be saved.',response.status);
  }
  return data;
 }
 return {mode:'supabase',cacheScope:scope,
  subscribe(callback){return client.auth.onAuthStateChange((_event,session)=>{callback(session?.user?.id||null);});},
  async api(path,method='GET',body,expectedUserId){
   if(path==='auth/session'){const who=await identity();return {user:publicUser(who.user)};}
   if((path==='auth/login'||path==='auth/register')&&method==='POST'){
    if(typeof body?.email!=='string'||typeof body?.password!=='string'||!body.email.trim()||body.password.length>128||body.password.length<(path.endsWith('register')?10:1))throw fail('Enter your email and password (10–128 characters for a new account).');
    let result;
    if(path==='auth/register'){
     if(typeof body.name!=='string'||!body.name.trim()||body.name.trim().length>80)throw fail('Enter your name (up to 80 characters).');
     result=await client.auth.signUp({email:body.email.trim(),password:body.password,options:{data:{name:body.name.trim()},emailRedirectTo:siteUrl}});
    }else result=await client.auth.signInWithPassword({email:body.email.trim(),password:body.password});
    if(result.error)throw authError(result.error);
    if(!result.data?.session)return {user:null,confirmationRequired:true,message:'Check your email to confirm your account, then return here and sign in. Your guest progress is still saved.'};
    if(!result.data.user?.id)throw fail('The account service did not return an active account.');
    return {user:publicUser(result.data.user)};
   }
   if(path==='auth/logout'&&method==='POST'){
    await identity(expectedUserId);const {error}=await client.auth.signOut({scope:'local'});if(error)throw authError(error);return {ok:true};
   }
   const who=await identity(expectedUserId);if(!who.user)throw fail('Please sign in.',401);
   if(path==='progress'&&method==='GET'){
    const rows=await dataRequest('ce341_study_progress?select=revision,values_json&user_id=eq.'+encodeURIComponent(who.user.id),'GET',undefined,who);
    if(!Array.isArray(rows)||rows.length>1)throw fail('Account progress could not be read.',503);
    if(!rows.length)return {revision:0,values:{}};
    const row=rows[0];if(!Number.isInteger(row.revision)||row.revision<1||!validValues(row.values_json))throw fail('Saved account progress is unreadable. It has not been overwritten.',503);
    return {revision:row.revision,values:row.values_json};
   }
   if(path==='progress'&&method==='PUT'){
    if(!Number.isInteger(body?.revision)||body.revision<0||!validValues(body.values))throw fail('Invalid account progress.');
    const revision=await dataRequest('rpc/ce341_save_progress','POST',{p_expected_revision:body.revision,p_study_values:body.values},who);
    if(!Number.isInteger(revision)||revision<=body.revision)throw fail('The account service did not confirm this save.',503);
    return {revision};
   }
   throw fail('Unknown account request.',404);
  }
 };
}
export function hostedClientOptions(config){
 const {scope}=validateHostedConfig(config);
 return {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:!!config.emailConfirmation,flowType:config.emailConfirmation?'pkce':'implicit',storageKey:'ce341_supabase_auth_'+scope}};
}
export async function loadHostedBackend(config){
 const {projectUrl}=validateHostedConfig(config);
 const {createClient}=await import('./vendor/supabase-2.120.1.mjs');
 const client=createClient(projectUrl,config.publishableKey,hostedClientOptions(config));
 return createSupabaseBackend({client,config});
}
