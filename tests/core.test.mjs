import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chapters,questions,practiceTopics} from '../bank.js';
import {evaluate,statistics,validateState,emptyState,selectQuizQuestions} from '../core.js';
import {recomputeExtension} from './new-formulas.mjs';
test('Saved answer maps accept legacy scalar values but reject objects that could break rendering',()=>{
 const state=emptyState();state.practice.drafts={a:null,b:'2',c:2,d:false};assert.ok(validateState(state));
 for(const bad of [{toString:'malformed'},['nested']]){
  assert.throws(()=>validateState({...state,practice:{...state.practice,drafts:{a:bad}}}));
  assert.throws(()=>validateState({...state,quizDraft:{id:'q',topic:'open',ids:['open-1-r2'],answers:{'open-1-r2':bad}}}));
 }
});

test('Each chapter quiz selects ten unique questions with both types, without changing the bank',()=>{
 const before=JSON.stringify(questions);
 let seed=42;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(const topic of practiceTopics){
  const pool=questions.filter(q=>q.topic===topic.id);let previous=[];const seen=new Set();
  for(let i=0;i<20;i++){
   const quiz=selectQuizQuestions(pool,previous,random),ids=quiz.map(q=>q.id);
   assert.equal(ids.length,10);assert.equal(new Set(ids).size,10);assert.ok(quiz.every(q=>q.topic===topic.id));
   assert.ok(quiz.some(q=>q.type==='choice'));assert.ok(quiz.some(q=>q.type==='numeric'));
   assert.notDeepEqual([...ids].sort(),[...previous].sort());ids.forEach(id=>seen.add(id));previous=ids;
  }
  assert.equal(seen.size,pool.length,topic.id+' rotates through the full chapter bank');
 }
 assert.equal(JSON.stringify(questions),before);
});
test('Selection changes membership even when random ordering happens to repeat',()=>{
 for(const topic of practiceTopics){const pool=questions.filter(q=>q.topic===topic.id),first=selectQuizQuestions(pool,[],()=>0),second=selectQuizQuestions(pool,first.map(q=>q.id),()=>0);
  assert.ok(second.some(q=>!first.includes(q)));assert.equal(second.length,10);
 }
});
test('Quiz selection safely supports empty, short and single-type pools',()=>{
 assert.deepEqual(selectQuizQuestions([],[],()=>0),[]);
 for(const type of ['choice','numeric']){const pool=questions.filter(q=>q.type===type).slice(0,12);
  assert.equal(selectQuizQuestions(pool).length,10);assert.equal(selectQuizQuestions(pool.slice(0,4)).length,4);
 }
});
test('Question coverage and traceable sources',()=>{
 assert.equal(chapters.length,11);assert.equal(questions.length,150);assert.equal(practiceTopics.length,11);
 assert.equal(new Set(questions.map(q=>q.id)).size,150);
 assert.ok(questions.filter(q=>!q.newAIDraft).length>=20);
 assert.ok(questions.filter(q=>q.newAIDraft).length>=6);
 assert.ok(new Set(questions.filter(q=>q.newAIDraft).map(q=>q.topic)).size>=3);
 for(const q of questions){const c=chapters.find(c=>c.id===q.topic);assert.ok(c);assert.ok(q.hint&&q.explanation&&q.origin&&q.verification);assert.ok(q.source.pages.every(p=>p>=1&&p<=c.pages));assert.ok(fs.existsSync(new URL('../'+q.source.file,import.meta.url)));}
});
for(const q of questions){
 test(q.id+' accepts correct, rejects wrong and empty',()=>{
  assert.equal(evaluate(q,String(q.answer)).correct,true);
  assert.equal(evaluate(q,'').valid,false);assert.equal(evaluate(q,null).valid,false);
  assert.equal(evaluate(q,String(q.type==='choice'?(q.answer+1)%q.options.length:q.answer+Math.max(100,q.tolerance*2))).correct,false);
 });
 if(q.type==='numeric')test(q.id+' independent formula and numerical tolerance',()=>{
  const c=q.calculation;let expected;
  switch(c.kind){
   case 'discharge':expected=c.A*c.V;break;
   case 'velocity':expected=c.Q/(c.b*c.y);break;
   case 'velocityHead':expected=c.V**2/(2*c.g);break;
   case 'criticalDepth':expected=Math.cbrt(c.q*c.q/c.g);break;
   case 'energy':expected=c.y+c.V*c.V/(2*c.g);break;
   case 'radius':expected=c.A/c.P;break;
   case 'perimeter':expected=c.b+2*c.y;break;
   case 'manningQ':expected=c.A/c.n*Math.pow(c.R,2/3)*Math.sqrt(c.S);break;
   case 'gvf':expected=(c.S0-c.Sf)/(1-c.Fr*c.Fr);break;
   case 'sequentDepth':expected=c.y1/2*(Math.sqrt(1+8*c.Fr1*c.Fr1)-1);break;
   case 'jumpLoss':expected=Math.pow(c.y2-c.y1,3)/(4*c.y1*c.y2);break;
   case 'reynolds':expected=c.rho*c.V*c.L/c.mu;break;
   case 'piGroups':expected=c.n-c.rank;break;
   case 'rainDepth':expected=c.i*c.t;break;
   case 'meanRain':expected=c.values.reduce((a,b)=>a+b,0)/c.values.length;break;
   case 'returnPeriod':expected=1/c.P;break;
   case 'panEvap':expected=c.Cp*c.Epan;break;
   case 'infiltration':expected=Math.min(c.i,c.fp);break;
   case 'rainExcess':expected=Math.max(0,c.i-c.phi)*c.t;break;
   case 'piezometric':expected=c.z+c.pressureHead;break;
   case 'darcyQ':expected=c.K*c.i*c.A;break;
   case 'transmissivity':expected=c.K*c.b;break;
   case 'seepage':expected=c.V/c.p;break;
   case 'velocityTransition':expected=c.b1*c.y1*c.V1/(c.b2*c.y2);break;
   case 'energyFromQ':expected=c.y+(c.Q/(c.b*c.y))**2/(2*c.g);break;
   case 'manningRectangle':{const area=c.b*c.y,perimeter=c.b+2*c.y;expected=area/c.n*(area/perimeter)**(2/3)*Math.sqrt(c.S);break;}
   case 'jumpLossFromFr':{const downstream=c.y1*(Math.sqrt(1+8*c.Fr1**2)-1)/2;expected=(downstream-c.y1)**3/(4*c.y1*downstream);break;}
   case 'rainRisk':expected=100*(1-(1-1/c.T)**c.years);break;
   case 'rainExcessSeries':expected=c.intensities.reduce((sum,i)=>sum+Math.max(0,i-c.phi)*c.dt,0);break;
   case 'pressureHead':expected=c.z+c.p/(c.rho*c.g);break;
   case 'darcySeepage':expected=c.K*c.i/c.p;break;
   case 'inclinedPressure':expected=c.rho*c.g*c.y*Math.cos(c.thetaDegrees*Math.PI/180)/1000;break;
   case 'energyDepth':expected=c.z1+c.y1+c.V1**2/(2*c.g)-c.hL-c.z2-c.V2**2/(2*c.g);break;
   case 'blockDrag':{const force1=.5*c.rho*c.g*c.y1*c.y1,force2=.5*c.rho*c.g*c.y2*c.y2;expected=(force1-force2-c.rho*c.q*(c.q/c.y2-c.q/c.y1))/1000;break;}
   case 'criticalTrapezoid':{const A=(c.b+c.m*c.yc)*c.yc,T=c.b+2*c.m*c.yc;expected=Math.sqrt(c.g*A*A*A/T);break;}
   case 'triangularEnergy':expected=5*c.yc/4;break;
   case 'humpLimit':expected=c.y1+c.q**2/(2*c.g*c.y1**2)-1.5*Math.cbrt(c.q**2/c.g);break;
   case 'humpDepth':{const q=c.Q/c.b,target=c.y1+q*q/(2*c.g*c.y1*c.y1)-c.hump;let y=c.y1;for(let i=0;i<20;i++)y-=(y+q*q/(2*c.g*y*y)-target)/(1-q*q/(c.g*y*y*y));expected=y;assert.ok(y>Math.cbrt(q*q/c.g));break;}
   case 'chezy':expected=c.C*Math.sqrt(c.R*c.S);break;
   case 'horton':expected=Math.pow(c.perimeters.reduce((s,p,i)=>s+p*Math.pow(c.roughness[i],1.5),0)/c.perimeters.reduce((s,p)=>s+p,0),2/3);break;
   case 'bestRectangle':expected=Math.sqrt(c.A/2);break;
   case 'bestTrapezoid':expected=2*c.y*(Math.hypot(1,c.m)-c.m);break;
   case 'jumpLength':expected=c.factor*(c.y2-c.y1);break;
   case 'downstreamFroude':expected=(c.Q/(c.b*c.y2))/Math.sqrt(c.g*c.y2);break;
   case 'jumpLossPercent':expected=100*(c.y2-c.y1)**3/(4*c.y1*c.y2*c.E1);break;
   default:expected=recomputeExtension(c);
  }
  assert.ok(Math.abs(q.answer-expected)<1e-10);
  assert.equal(evaluate(q,String(expected+q.tolerance*.999)).correct,true);
  assert.equal(evaluate(q,String(expected-q.tolerance*.999)).correct,true);
  assert.equal(evaluate(q,String(expected+(q.tolerance? q.tolerance*1.01:.1))).correct,false);
  assert.equal(evaluate(q,expected.toExponential()).correct,true);
  for(const raw of ['NaN','Infinity','1 m','1/2','1,000','2abc','--2',' '])assert.equal(evaluate(q,raw).valid,false);
 });
}
test('Dashboard totals, incorrect count, recommendation and ties',()=>{
 let s=statistics([],practiceTopics);assert.equal(s.total,0);assert.equal(s.accuracy,null);assert.equal(s.next.id,'intro');
 s=statistics([{topic:'open',correct:true},{topic:'open',correct:false},{topic:'uniform',correct:false},{topic:'energy',correct:true}],chapters);
 assert.equal(s.total,4);assert.equal(s.correct,2);assert.equal(s.incorrect,2);assert.equal(s.accuracy,.5);assert.equal(s.next.id,'uniform');assert.equal(s.strong.id,'energy');
 s=statistics([{topic:'open',correct:true}],practiceTopics);assert.equal(s.next.id,'intro');
});
test('Progress round trip and rejection of malformed state',()=>{
 const s=emptyState();s.attempts.push({questionId:'open-1',topic:'open',correct:true,date:new Date().toISOString()});s.practice.checked['open-1']={correct:true,value:0};
 assert.deepEqual(validateState(JSON.parse(JSON.stringify(s))),s);
 for(const bad of [null,{},[],{version:2,attempts:[{correct:'yes'}],quizzes:[]}])assert.throws(()=>validateState(bad));
});
test('Packaged question-bank JSON matches application content',()=>assert.deepEqual(JSON.parse(fs.readFileSync(new URL('../question-bank.json',import.meta.url))),questions));
