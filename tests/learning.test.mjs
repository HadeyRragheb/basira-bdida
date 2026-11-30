import test from 'node:test';
import assert from 'node:assert/strict';
import {termMatches} from '../docs/terms.js';
import {setTransition} from '../docs/lab-experience.js';
import {parseSet,key,show} from '../docs/engine.js';

test('vocabulary distinguishes membership, containment and inverse concepts',()=>{
  const matches=termMatches('ينتمي إلى A؛ محتواة في B؛ تحتوي على C؛ الصورة العكسية والدالة العكسية.');
  assert.deepEqual(matches.map(x=>x.he),['שייך ל־','מוכלת ב־','מכילה את','תמונה הפוכה','הפונקציה ההופכית']);
});
test('complete mathematical phrases take precedence and Arabic conjunctions are supported',()=>{
  assert.deepEqual(termMatches('مجموعة القوى والاحتواء بالمجموعة').map(x=>x.he),['קבוצת חזקה','הכלה','קבוצה']);
  assert.equal(termMatches('مجموعتنا مجالاتها').length,0);
  assert.equal(termMatches('غيّر المعطيات وشاهد ما يحدث').length,0);
});
test('scope means binding scope in logic and lambda, and a numeric range in induction',()=>{
  assert.equal(termMatches('خارج هذا النطاق','induction')[0].he,'הטווח');
  assert.equal(termMatches('النطاق الخارجي','logic')[0].he,'תחום הקשירה');
  assert.equal(termMatches('الأسماء والنطاق','lambda')[0].he,'תחום הקשירה');
});
test('the definite symmetric difference has a grammatical Hebrew label',()=>{
  assert.equal(termMatches('الفرق المتماثل')[0].he,'ההפרש הסימטרי');
});
test('visual differences use full mathematical structure, including nested sets and pairs',()=>{
  const snapshot=text=>({route:'sets',output:text,items:parseSet(text).items.map(v=>({key:key(v),label:show(v)}))});
  const diff=setTransition(snapshot('{∅,{∅},<1,2>}'),snapshot('{{∅},<2,1>,1}'));
  assert.deepEqual(new Set(diff.added.map(x=>x.label)),new Set(['⟨2, 1⟩','1']));
  assert.deepEqual(new Set(diff.removed.map(x=>x.label)),new Set(['∅','⟨1, 2⟩']));
  assert.equal(setTransition(null,snapshot('{1}')),null);
  assert.equal(setTransition({...snapshot('{1}'),route:'relations'},snapshot('{1}')),null);
  assert.equal(setTransition({...snapshot('{1}'),context:'image'},{...snapshot('{2}'),context:'preimage'}),null);
});
