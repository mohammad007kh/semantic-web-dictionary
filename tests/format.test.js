const test = require('node:test');
const assert = require('node:assert/strict');
const { esc, rich, isolateLtr } = require('../js/format.js');

test('esc escapes HTML special characters', () => {
  assert.equal(esc('<a href="x">&\'</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

test('rich turns code spans into <code> and escapes the rest', () => {
  assert.equal(rich('Use `<x>` & go'), 'Use <code dir="ltr">&lt;x&gt;</code> &amp; go');
});

test('rich in LTR mode does not add bdi wrappers', () => {
  assert.equal(rich('Adult ⊑ Person', 'ltr'), 'Adult ⊑ Person');
});

test('isolateLtr wraps an embedded Latin run inside RTL text', () => {
  assert.equal(isolateLtr('کلاس Person است'), 'کلاس <bdi dir="ltr">Person</bdi> است');
});

test('isolateLtr keeps a whole expression in one isolate', () => {
  const out = isolateLtr('تعریف: Product and (Contain some (Triggers some Allergy)) است.');
  assert.ok(out.includes('<bdi dir="ltr">Product and (Contain some (Triggers some Allergy))</bdi>'));
});

test('isolateLtr leaves sentence-final punctuation outside the isolate', () => {
  assert.equal(isolateLtr('مثال OWL.'), 'مثال <bdi dir="ltr">OWL</bdi>.');
});

test('isolateLtr keeps a leading colon of a prefixed name', () => {
  assert.ok(isolateLtr('سه‌تایی :EAN_00004 :Contain :Nisin است').includes('<bdi dir="ltr">:EAN_00004 :Contain :Nisin</bdi>'));
});

test('isolateLtr drops an unmatched closing bracket that belongs to the RTL text', () => {
  assert.equal(isolateLtr('(مثلاً OWL) است'), '(مثلاً <bdi dir="ltr">OWL</bdi>) است');
});

test('isolateLtr ignores pure punctuation runs', () => {
  assert.equal(isolateLtr('این، آن'), 'این، آن');
});

test('isolateLtr escapes HTML inside runs', () => {
  assert.equal(isolateLtr('عنصر <name> است'), 'عنصر <bdi dir="ltr">&lt;name&gt;</bdi> است');
});

test('rich in RTL mode isolates runs and keeps code spans LTR', () => {
  const out = rich('کد `a < b` و OWL', 'rtl');
  assert.equal(out, 'کد <code dir="ltr">a &lt; b</code> و <bdi dir="ltr">OWL</bdi>');
});
