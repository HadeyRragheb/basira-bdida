import test from 'node:test';
import assert from 'node:assert/strict';
import {mathSegments} from '../docs/math-text.js';
import {TOPICS, QUESTIONS, PROOFS, GLOSSARY} from '../docs/content.js';
import {HE_TOPICS, HE_QUESTIONS, HE_PROOFS, HE_GLOSSARY} from '../docs/hebrew.js';
const math = text => mathSegments(text).filter(p => p.math).map(p => p.text);

test('Arabic implication keeps both parentheses with each operand', () => {
  assert.deepEqual(math('الأصل: إذا (p) فإن (q)'), ['(p)', '(q)']);
  assert.deepEqual(math('ليس (إذا (p) فإن (q))'), ['(p)', '(q)']);
});
test('Hebrew proofs preserve complete expressions and ordered pairs', () => {
  assert.deepEqual(math('נניח f(a₁)=f(a₂). לכן a₁=a₂.'), ['f(a₁)=f(a₂)', 'a₁=a₂']);
  assert.deepEqual(math('الزوج ⟨1,2⟩ يختلف عن ⟨2,1⟩.'), ['⟨1,2⟩', '⟨2,1⟩']);
});
test('sets, mixed interval endpoints, spaced expressions and signs stay together', () => {
  for (const formula of ['{{1},{1,2}}', '[0, 1)', '(-∞, 1]', 'A ∩ B = {1}', 'x < -2', 'λx∈ℝ.x+1']) {
    assert.deepEqual(math('مثال: '+formula+'؛ تحقق.'), [formula]);
  }
});
test('formatting preserves all authored Arabic and Hebrew content verbatim', () => {
  const visit = value => {
    if (typeof value === 'string') assert.equal(mathSegments(value).map(p=>p.text).join(''), value);
    else if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object') Object.values(value).forEach(visit);
  };
  [TOPICS, QUESTIONS, PROOFS, GLOSSARY, HE_TOPICS, HE_QUESTIONS, HE_PROOFS, HE_GLOSSARY].forEach(visit);
});
