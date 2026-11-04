import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8').replace(/^\uFEFF/,'');
test('HTML IDs match script references and have no duplicates',()=>{
 const html=read('index.html'),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 const runtimeIds=['quizForm','quizError'];
 for(const match of read('app.js').matchAll(/\$\('([^']+)'\)/g))assert.ok(ids.includes(match[1])||runtimeIds.includes(match[1]),'Missing DOM id '+match[1]);
});
test('All lecture files are unchanged originals and every supplied unique PDF is catalogued',()=>{
 const m=JSON.parse(read('materials/manifest.json'));assert.equal(m.length,13);assert.equal(m.reduce((sum,p)=>sum+p.pages,0),424);
 for(const p of m){const file=fs.readFileSync(new URL(p.file,root));assert.equal(file.subarray(0,5).toString(),'%PDF-');assert.equal(crypto.createHash('sha256').update(file).digest('hex'),p.sha256);}
 const files=fs.readdirSync(new URL('materials/',root)).filter(p=>p.endsWith('.pdf'));assert.equal(files.length,m.length);
});
test('Local application and PDF renderer assets are bundled',()=>{
 for(const file of ['styles.css','app.js','reader.js','pdf-tools.js','bank.js','core.js','vendor/pdf.min.mjs','vendor/pdf.worker.min.mjs','vendor/LICENSE-pdfjs.txt','serve.ps1','Start-local.cmd'])assert.ok(fs.existsSync(new URL(file,root)));
 for(const dir of ['vendor/cmaps/','vendor/standard_fonts/','vendor/wasm/','vendor/iccs/'])assert.ok(fs.readdirSync(new URL(dir,root)).length>0);
 for(const file of ['index.html','app.js','styles.css'])assert.doesNotMatch(read(file),/(?:src|href)=["']https?:\/\//,'Unexpected remote runtime dependency');
});
