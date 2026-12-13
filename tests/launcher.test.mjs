// Real Windows processes/HTTP only. Never opens or automates a browser.
import test from 'node:test';import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';import net from 'node:net';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const ps=path.join(process.env.SystemRoot||'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe');
const windows=process.platform==='win32';
async function port(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}
function run(args,cmd=false){const p=spawn(cmd?(process.env.ComSpec||'cmd.exe'):ps,args,{windowsHide:true,windowsVerbatimArguments:cmd,stdio:['ignore','pipe','pipe']});p.output='';p.stdout.on('data',b=>p.output+=b);p.stderr.on('data',b=>p.output+=b);return p;}
function stop(p){const server=p.output.match(/CE341 server process ID: (\d+)/)?.[1];if(server)try{process.kill(Number(server));}catch{}if(p.exitCode===null)p.kill();p.stdout.destroy();p.stderr.destroy();}
async function ready(p){const start=Date.now();while(!p.output.includes('CE341 Study Tutor:')){if(p.exitCode!==null||Date.now()-start>10000)throw Error(p.output||'Server did not start');await new Promise(r=>setTimeout(r,50));}}
async function exited(p){return await new Promise((r,j)=>{if(p.exitCode!==null)return r(p.exitCode);const timer=setTimeout(()=>{stop(p);j(Error('Process did not exit'));},10000);p.on('exit',c=>{clearTimeout(timer);r(c);});});}
const args=(script,p,extra=[])=>['-NoLogo','-NoProfile','-ExecutionPolicy','Bypass','-File',script,'-Port',String(p),...extra];
test('Actual Start-local.cmd runs from a folder containing spaces and Arabic characters', {skip:!windows},async()=>{
 const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'CE341 test عربي '));
 for(const f of ['serve.ps1','Start-local.cmd'])fs.copyFileSync(path.join(root,f),path.join(fixture,f));fs.writeFileSync(path.join(fixture,'index.html'),'CE341 launcher fixture');
 const n=await port(),p=run(['/d','/s','/c',`""${path.join(fixture,'Start-local.cmd')}" -Port ${n} -NoBrowser"`],true);
 try{await ready(p);assert.equal(await(await fetch(`http://127.0.0.1:${n}/`)).text(),'CE341 launcher fixture');}finally{stop(p);}
});
test('Denied browser launch cannot stop the server; denied port gives a distinct error', {skip:!windows},async()=>{
 const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'CE341 failure tests ')),original=fs.readFileSync(path.join(root,'serve.ps1'),'utf8');fs.writeFileSync(path.join(fixture,'index.html'),'Still running');
 const browserScript=path.join(fixture,'browser.ps1');fs.writeFileSync(browserScript,original.replace("$ErrorActionPreference = 'Stop'","$ErrorActionPreference = 'Stop'\nfunction Start-Process { throw [System.UnauthorizedAccessException]::new('Access denied (simulated browser failure)') }"));
 const n=await port(),p=run(args(browserScript,n));
 try{await ready(p);assert.equal(await(await fetch(`http://127.0.0.1:${n}/`)).text(),'Still running');assert.match(p.output,/could not open the default browser/);}finally{stop(p);}
 const denied=path.join(fixture,'denied.ps1');fs.writeFileSync(denied,original.replace('$listener.Start()','throw [Net.Sockets.SocketException]::new(10013)'));
 const fail=run(args(denied,await port(),['-NoBrowser']));assert.equal(await exited(fail),1);assert.match(fail.output,/Access denied: Windows blocked/);assert.doesNotMatch(fail.output,/already in use/);
});
test('Occupied port and invalid port are reported without killing the first server', {skip:!windows},async()=>{
 const script=path.join(root,'serve.ps1'),n=await port(),first=run(args(script,n,['-NoBrowser']));
 try{await ready(first);const second=run(args(script,n,['-NoBrowser']));assert.equal(await exited(second),1);assert.match(second.output,/already in use/);assert.equal((await fetch(`http://127.0.0.1:${n}/`)).status,200);}finally{stop(first);}
 const invalid=run(args(script,0,['-NoBrowser']));assert.notEqual(await exited(invalid),0);
});
