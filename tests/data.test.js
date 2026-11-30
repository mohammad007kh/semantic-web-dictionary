const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('./load-data.js');

test('every term has the required fields', () => {
  for (const t of data.terms) {
    assert.equal(typeof t.id, 'number');
    assert.ok(t.name.length > 0, `term ${t.id} has a name`);
    assert.ok(t.meaning.length > 0, `term ${t.id} has a meaning`);
    assert.match(t.slug, /^[a-z0-9-]+$/);
    assert.ok(Array.isArray(t.needs));
    assert.ok(Array.isArray(t.aliases));
  }
});

test('ids run 1..N in order', () => {
  data.terms.forEach((t, i) => assert.equal(t.id, i + 1));
});

test('slugs are unique', () => {
  const slugs = data.terms.map((t) => t.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('every prerequisite is an earlier term', () => {
  for (const t of data.terms) {
    for (const n of t.needs) assert.ok(n >= 1 && n < t.id, `${t.id} needs ${n}`);
  }
});

test('every term belongs to an existing topic', () => {
  const ids = new Set(data.topics.map((tp) => tp.id));
  for (const t of data.terms) assert.ok(ids.has(t.topic), `term ${t.id} topic ${t.topic}`);
});

test('every topic has at least one term', () => {
  for (const tp of data.topics) assert.ok(data.terms.some((t) => t.topic === tp.id), tp.title);
});
