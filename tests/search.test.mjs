import test from 'node:test';
import assert from 'node:assert/strict';
import {searchContent,searchIndex,normalizeSearch} from '../docs/search.js';
import * as M from '../docs/engine.js';

test('search finds the same concepts across languages, with localized results',()=>{
  assert(searchContent('אינדוקציה','ar').some(r=>r.topic==='induction'));
  assert(searchContent('استقراء','he').some(r=>r.topic==='induction'&&r.title.includes('אינדוקציה')));
  assert.equal(normalizeSearch('إسْتِقْراء'),normalizeSearch('استقراء'));
  assert(searchContent('λ').length>0);
  assert.equal(normalizeSearch('p\\to q'),normalizeSearch('p → q'));
  assert(searchContent('p→q').some(r=>r.kind==='question'));
  assert.equal(searchContent('المساواة','he')[0].kind,'proof');
  assert(!/[\u0600-\u06ff]/.test(searchIndex('he').find(r=>r.kind==='proof'&&r.id==='inverse').excerpt));
});
test('index covers all questions, proofs, terms and seven topics without losing deep links',()=>{
  const rows=searchIndex();
  assert.equal(rows.filter(r=>r.kind==='question').length,42);
  assert.equal(rows.filter(r=>r.kind==='proof').length,6);
  assert.equal(new Set(rows.filter(r=>r.kind==='topic').map(r=>r.topic)).size,7);
  assert(rows.every(r=>r.title&&r.excerpt&&!r.text.includes('undefined')));
  for(const lang of ['ar','he'])assert.equal(new Set(searchIndex(lang).map(r=>r.kind+':'+r.id)).size,rows.length);
  assert.deepEqual(searchContent(''),[]);
  assert.deepEqual(searchContent('unlikelywordthatdoesnotexist'),[]);
});
test('function-only properties reject non-functions before injectivity or surjectivity',()=>{
  const p=M.parseSet;
  assert.throws(()=>M.functionProperties(p('{<1,1>,<1,2>}'),p('{1}'),p('{1,2}')),/لا يعرّف دالة/);
  assert.throws(()=>M.functionProperties(p('{<1,1>}'),p('{1,2}'),p('{1}')),/لا يعرّف دالة/);
  assert.throws(()=>M.functionProperties(p('{<1,3>}'),p('{1}'),p('{1,2}')));
  const valid=M.functionProperties(p('{<1,2>,<2,1>}'),p('{1,2}'),p('{1,2}'));
  assert(valid.func&&valid.injective&&valid.surjective);
});
