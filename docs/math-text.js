// Keep each complete mathematical fragment in one LTR isolate. In particular,
// never put an opening parenthesis in RTL prose and its closing partner in LTR.
const runs = /[A-Za-z0-9\u00b2\u00b3\u2070-\u209f\u1d00-\u1d7f\u2100-\u214f\u2190-\u22ff\u27e6-\u27efα-ωΑ-Ω_+*/^=<>|~{}()[\],.\-− \t]+/gu;
const atom = /[A-Za-z0-9α-ωΑ-Ω\u2100-\u214f\u2200-\u22ff]/u;
const opens = new Set(['(', '[', '{', '⟨']);
const closes = new Set([')', ']', '}', '⟩']);

export function mathSegments(value) {
  const text = String(value), result = [];
  let cursor = 0;
  const push = (text, math = false) => { if (text) result.push({text, math}); };
  for (const match of text.matchAll(runs)) {
    let start = match.index, end = start + match[0].length;
    while (start < end && /[ \t,.]/.test(text[start])) start++;
    while (end > start && /[ \t,.]/.test(text[end - 1])) end--;
    // Delimiters around RTL prose belong to that prose. Strip only unpaired
    // edge delimiters; preserve mixed interval endpoints such as [0,1).
    let depth = 0, unmatchedClose = -1;
    const stack = [];
    for (let i = start; i < end; i++) {
      if (opens.has(text[i])) { depth++; stack.push(i); }
      else if (closes.has(text[i])) {
        if (depth) { depth--; stack.pop(); }
        else { unmatchedClose = i; break; }
      }
    }
    if (unmatchedClose >= 0) end = unmatchedClose;
    if (stack.length) end = Math.min(end, stack[0]);
    while (end > start && /[ \t,.]/.test(text[end - 1])) end--;
    push(text.slice(cursor, start));
    if (end > start && atom.test(text.slice(start, end))) {
      push(text.slice(start, end), true);
      cursor = end;
    } else cursor = start;
  }
  push(text.slice(cursor));
  return result;
}

export function isolateMathDOM(root = document.body) {
  const skip = 'script,style,textarea,input,svg,math,.katex,[data-tex],bdi,[dir="ltr"],.user-content,[data-preserve-language]';
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.parentElement && !n.parentElement.closest(skip)) nodes.push(n);
  }
  for (const node of nodes) {
    // Native options cannot contain bdi elements; use the equivalent Unicode
    // LRI/PDI pair in their labels only (their submitted values stay untouched).
    if (node.parentElement.closest('option')) {
      if (/[\u2066-\u2069]/.test(node.nodeValue)) continue;
      const parts = mathSegments(node.nodeValue);
      const value = parts.map(p => p.math ? '\u2066' + p.text + '\u2069' : p.text).join('');
      if (value !== node.nodeValue) node.nodeValue = value;
      continue;
    }
    const parts = mathSegments(node.nodeValue);
    if (!parts.some(p => p.math)) continue;
    const fragment = document.createDocumentFragment();
    for (const part of parts) {
      if (!part.math) fragment.append(document.createTextNode(part.text));
      else {
        const bdi = document.createElement('bdi');
        bdi.dir = 'ltr';
        bdi.className = 'math-fragment';
        bdi.textContent = part.text;
        fragment.append(bdi);
      }
    }
    node.replaceWith(fragment);
  }
  for (const el of root.querySelectorAll('bdi:not([dir])')) el.dir = 'ltr';
}
