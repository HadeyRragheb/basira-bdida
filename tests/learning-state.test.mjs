import test from 'node:test';
import assert from 'node:assert/strict';
import {readLessonAnswers} from '../docs/learning-state.js';
import {QUESTIONS} from '../docs/content.js';
test('version-1 progress without lesson answers stays compatible; new answers round-trip',()=>{
  assert.deepEqual(readLessonAnswers(undefined,QUESTIONS),{});
  const answers={l1:{choice:1,hint:true,checked:true}};
  assert.deepEqual(readLessonAnswers(JSON.parse(JSON.stringify(answers)),QUESTIONS),answers);
});
test('import rejects unknown questions and invalid answer indices without marking them checked',()=>{
  const out=readLessonAnswers({l1:{choice:99,checked:true},l2:{choice:0,checked:true},unknown:{choice:1,checked:true}},QUESTIONS);
  assert.equal(out.l1.checked,false);assert.equal(out.l1.choice,undefined);
  assert.equal(out.l2.choice,0);assert.equal(out.unknown,undefined);
});
