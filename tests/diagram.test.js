const test = require('node:test');
const assert = require('node:assert/strict');
const { renderDiagram, isValidSpec, highlight } = require('../js/diagram.js');

test('invalid or empty specs render nothing', () => {
  assert.equal(renderDiagram(null), '');
  assert.equal(renderDiagram({ type: 'nope' }), '');
  assert.equal(renderDiagram({ type: 'graph', triples: [] }), '');
  assert.equal(renderDiagram({ type: 'tree' }), '');
});

test('isValidSpec checks each type', () => {
  assert.ok(isValidSpec({ type: 'graph', triples: [{ s: 'a', p: 'b', o: 'c' }] }));
  assert.ok(!isValidSpec({ type: 'graph', triples: [{ s: 'a', p: 'b' }] }));
  assert.ok(isValidSpec({ type: 'sets', relation: 'disjoint', sets: [{ label: 'A' }, { label: 'B' }] }));
  assert.ok(!isValidSpec({ type: 'sets', relation: 'subset', sets: [{ label: 'A' }] }));
  assert.ok(!isValidSpec({ type: 'sets', relation: 'weird', sets: [{ label: 'A' }, { label: 'B' }] }));
  assert.ok(isValidSpec({ type: 'flow', steps: [{ label: 'a' }, { label: 'b' }] }));
  assert.ok(isValidSpec({ type: 'compare', columns: ['a', 'b'], rows: [['1', '2']] }));
  assert.ok(!isValidSpec({ type: 'compare', columns: ['a', 'b'], rows: [['1']] }));
  assert.ok(isValidSpec({ type: 'code', lang: 'turtle', code: ':a :b :c .' }));
  assert.ok(isValidSpec({ type: 'tree', root: { label: 'A', children: [{ label: 'B' }] } }));
});

test('graph renders triples, marks inferred and shared nodes', () => {
  const html = renderDiagram({ type: 'graph', triples: [
    { s: 'TC_001', p: 'hasAllergy', o: 'Lactose' },
    { s: 'Nisin', p: 'Triggers', o: 'Lactose' },
    { s: 'TC_001', p: 'atRisk', o: 'Nisin', inferred: true },
  ] });
  assert.match(html, /dir="ltr"/);
  assert.equal((html.match(/class="dg-triple/g) || []).length, 3);
  assert.match(html, /dg-triple is-inferred/);
  assert.match(html, /data-shared="\d"[^>]*>Lactose/);
  assert.match(html, /inferred/);
});

test('graph escapes labels', () => {
  const html = renderDiagram({ type: 'graph', triples: [{ s: '<x>', p: 'p', o: 'o' }] });
  assert.ok(html.includes('&lt;x&gt;'));
  assert.ok(!html.includes('<x>'));
});

test('tree renders nested lists', () => {
  const html = renderDiagram({ type: 'tree', root: { label: 'Person', children: [{ label: 'Adult' }, { label: 'PersonAtRisk', inferred: true }] } });
  assert.equal((html.match(/<li/g) || []).length, 3);
  assert.match(html, /is-inferred[^>]*>PersonAtRisk/);
});

test('sets render each relation', () => {
  for (const relation of ['disjoint', 'subset', 'overlap', 'equal']) {
    const html = renderDiagram({ type: 'sets', relation, sets: [{ label: 'A', items: ['x'] }, { label: 'B' }] });
    assert.match(html, new RegExp(`dg-sets-${relation}`));
    assert.ok(html.includes('>A<') && html.includes('>B<'));
  }
});

test('flow renders numbered steps with notes', () => {
  const html = renderDiagram({ type: 'flow', steps: [{ label: 'Load' }, { label: 'Run', note: '14 axioms' }] });
  assert.equal((html.match(/<li/g) || []).length, 2);
  assert.ok(html.includes('14 axioms'));
});

test('compare renders a table with true/false marks', () => {
  const html = renderDiagram({ type: 'compare', columns: ['Case', 'some'], rows: [['x', 'true'], ['y', 'false']] });
  assert.match(html, /<table/);
  assert.match(html, /is-yes/);
  assert.match(html, /is-no/);
  assert.match(html, /<th scope="col">Case<\/th>/);
});

test('code renders a pre block with a language label and highlighting', () => {
  const html = renderDiagram({ type: 'code', lang: 'sparql', code: 'SELECT ?u WHERE {\n  ?u :Contain "x" .\n}' });
  assert.match(html, /<pre dir="ltr"/);
  assert.match(html, /SPARQL/);
  assert.match(html, /<span class="tk-var">\?u<\/span>/);
  assert.match(html, /<span class="tk-name">:Contain<\/span>/);
  assert.match(html, /<span class="tk-str">&quot;x&quot;<\/span>/);
  assert.match(html, /<span class="tk-kw">SELECT<\/span>/);
});

test('highlight escapes text between tokens', () => {
  assert.equal(highlight('a < b', 'text'), 'a &lt; b');
});
