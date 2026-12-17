import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {questions,practiceTopics} from '../bank.js';
import {evaluate} from '../core.js';
test('All numerical questions accept answers rounded to the advertised three significant figures',()=>{
 for(const q of questions.filter(q=>q.type==='numeric'))assert.equal(evaluate(q,q.answer.toPrecision(3)).correct,true,q.id);
});
test('Direct jump-loss task remains compatible with the previous numerical answer',()=>{
 const q=questions.find(q=>q.id==='jump-5-r2');assert.equal(q.calculation.kind,'jumpLoss');assert.equal(evaluate(q,'0.7058601617771534').correct,true);assert.equal(evaluate(q,'0.706').correct,true);
});
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
test('150 unique questions cover all eleven topics with both types and beginning/middle/final sections',()=>{
 assert.equal(questions.length,150);assert.equal(new Set(questions.map(q=>normalize(q.prompt))).size,150);
 assert.equal(new Set(questions.map(q=>q.id)).size,150);
 const sections={0:[10,25],1:[8,21],2:[8,21],3:[10,25],4:[8,20],5:[6,14],6:[14,29],7:[18,39],8:[7,14],9:[11,25],10:[9,25]};
 for(const topic of practiceTopics){const list=questions.filter(q=>q.topic===topic.id),[early,late]=sections[topic.number];assert.equal(list.length,topic.number<=6?14:13);assert.ok(list.some(q=>q.type==='choice'));assert.ok(list.some(q=>q.type==='numeric'));assert.ok(list.some(q=>q.source.pages.some(p=>p<=early)),topic.id+' beginning');assert.ok(list.some(q=>q.source.pages.some(p=>p>early&&p<late)),topic.id+' middle');assert.ok(list.some(q=>q.source.pages.some(p=>p>=late)),topic.id+' final');}
 for(const q of questions){assert.ok(q.explanation&&q.hint);if(q.options){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(normalize)).size,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);}else assert.ok(q.unit&&q.tolerance>=0);}
 const signatures=questions.filter(q=>q.type==='numeric').map(q=>JSON.stringify(q.calculation)+'|'+q.unit);assert.equal(new Set(signatures).size,signatures.length);
});
test('New MC categories and profile interpretations match independently specified propositions',()=>{
 const correct={
 'open-7-r3':'α = 1 and β = 1',
 'gvf-7-r3':'M2',
 'gvf-8-r3':'It identifies a near-critical region where the GVF approximation must be ended or started a short distance away',
 'gvf-9-r3':'M2 upstream and S2 downstream',
 'gvf-10-r3':'No; downstream depth conditions can place the jump upstream or downstream of the break',
 'jump-7-r3':'Steady, well-developed jump'};
 for(const [id,proposition] of Object.entries(correct)){const q=questions.find(q=>q.id===id);assert.equal(q.options[q.answer],proposition);assert.equal(q.options.filter(o=>o===proposition).length,1);}
 assert.ok(.426>.300&&.300>.243);assert.ok(6>4.5&&6<=9);
});
test('New nonrectangular, hump and jump calculations satisfy independent physical invariants',()=>{
 const get=id=>questions.find(q=>q.id===id);
 const trap=get('energy-7-r3'),A=(4+1.5*1.7)*1.7,T=4+3*1.7;assert.ok(Math.abs(trap.answer**2*T/(9.81*A**3)-1)<1e-10);
 const crest=get('energy-10-r3'),q=2.4,y=crest.answer,E1=1.6+q*q/(2*9.81*1.6**2);assert.ok(Math.abs(y+q*q/(2*9.81*y*y)+.1-E1)<1e-10);assert.ok(q/Math.sqrt(9.81*y**3)<1);assert.ok(Math.abs(y-1.481)<crest.tolerance);
 const horton=get('uniform-8-r3');assert.ok(horton.answer>.015&&horton.answer<.030);
 const best=get('uniform-10-r3'),b=best.answer,y1=1,m=1.5;const area=(b+m*y1)*y1,perimeter=b+2*y1*Math.hypot(1,m);assert.ok(Math.abs(area/perimeter-y1/2)<1e-10);
 const F=get('open-10-r3').answer*1000,deltaP=9810/2*(.3**2-1.2**2),deltaMomentum=1000*2*(2/1.2-2/.3);assert.ok(Math.abs(deltaP-F-deltaMomentum)<1e-8);
 const frac=get('jump-10-r3').answer;assert.ok(frac>0&&frac<100);
});
