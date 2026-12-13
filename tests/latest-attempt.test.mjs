import test from 'node:test';
import assert from 'node:assert/strict';
import {latestAttemptProgress,statistics,validateState,emptyState} from '../core.js';
import {practiceTopics} from '../bank.js';
const a=(questionId,correct,extra={})=>({questionId,topic:'open',correct,mode:'practice',date:'2026-12-13T12:00:00Z',...extra});
test('Latest round replaces prior attempts per chapter, without mutating saved history',()=>{
 const rows=[a('a',true,{roundId:'p1'}),a('b',true,{roundId:'p1'}),a('a',false,{roundId:'p2'}),a('e',true,{topic:'energy',roundId:'e1'})];
 const original=JSON.stringify(rows),selected=latestAttemptProgress(rows),s=statistics(selected,practiceTopics);
 assert.equal(s.total,2);assert.equal(s.correct,1);assert.equal(s.rows.find(c=>c.id==='open').total,1);assert.equal(s.weak.id,'open');assert.equal(JSON.stringify(rows),original);
});
test('A submitted quiz replaces practice and a later practice answer resumes its own round',()=>{
 const rows=[a('a',true,{roundId:'p1'}),a('b',false,{roundId:'p1'}),a('a',false,{mode:'quiz',quizId:'q1'}),a('b',false,{mode:'quiz',quizId:'q1'})];
 assert.equal(statistics(latestAttemptProgress(rows),practiceTopics).correct,0);
 rows.push(a('c',true,{roundId:'p1'}));
 let s=statistics(latestAttemptProgress(rows),practiceTopics);assert.equal(s.total,3);assert.equal(s.correct,2);
 rows.push(a('a',true,{mode:'quiz',quizId:'q2'}),a('b',true,{mode:'quiz',quizId:'q2'}));
 s=statistics(latestAttemptProgress(rows),practiceTopics);assert.equal(s.total,2);assert.equal(s.correct,2);
});
test('Old untagged rounds split at repeated questions, quiz boundaries and quiz dates',()=>{
 const rows=[a('a',true),a('b',true),a('a',false),a('b',false)];
 assert.equal(statistics(latestAttemptProgress(rows),practiceTopics).correct,0);
 rows.push(a('a',true,{mode:'quiz'}),a('b',true,{mode:'quiz'}));
 assert.equal(statistics(latestAttemptProgress(rows),practiceTopics).correct,2);
 rows.push(a('a',false,{mode:'quiz',date:'2026-12-13T13:00:00Z'}));
 assert.equal(latestAttemptProgress(rows).length,1);assert.equal(rows.length,7);
});
test('Round IDs survive persistence, reject malformed maps and remain independent by topic',()=>{
 const state=emptyState();state.practice.rounds={open:'round-a',energy:'round-b'};
 assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))).practice.rounds,state.practice.rounds);
 for(const rounds of [null,[],{open:5},{open:''}])assert.throws(()=>validateState({...state,practice:{...state.practice,rounds}}));
 const rows=[a('a',true,{roundId:'same'}),a('a',false,{topic:'energy',roundId:'same'})];
 assert.equal(latestAttemptProgress(rows).length,2);
});
