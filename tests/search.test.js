const test = require('node:test');
const assert = require('node:assert/strict');
const { normalize, compact, levenshtein, search, suggest } = require('../js/search.js');
const data = require('./load-data.js');

const names = (results) => results.map((r) => r.term.name);

test('normalize lowercases, strips accents and punctuation', () => {
  assert.equal(normalize('Protégé'), 'protege');
  assert.equal(normalize('rdfs:subClassOf'), 'rdfs subclassof');
  assert.equal(normalize('  OWL   2  '), 'owl 2');
});

test('compact removes all spaces', () => {
  assert.equal(compact('Open World Assumption'), 'openworldassumption');
});

test('levenshtein distance', () => {
  assert.equal(levenshtein('ontology', 'ontology'), 0);
  assert.equal(levenshtein('ontolgy', 'ontology'), 1);
  assert.equal(levenshtein('', 'abc'), 3);
});

test('empty or blank query returns nothing', () => {
  assert.deepEqual(search(data.terms, ''), []);
  assert.deepEqual(search(data.terms, '   '), []);
});

test('exact name ranks first', () => {
  assert.equal(names(search(data.terms, 'Ontology'))[0], 'Ontology');
  assert.equal(names(search(data.terms, 'triple'))[0], 'Triple (statement)');
});

test('abbreviation alias finds the full term', () => {
  assert.equal(names(search(data.terms, 'OWA'))[0], 'Open World Assumption (OWA)');
  assert.equal(names(search(data.terms, 'IOPE'))[0], 'IOPE');
});

test('prefix-less property name finds the prefixed term', () => {
  assert.equal(names(search(data.terms, 'subClassOf'))[0], 'rdfs:subClassOf');
  assert.equal(names(search(data.terms, 'rdfs:subclassof'))[0], 'rdfs:subClassOf');
});

test('spacing variations still match', () => {
  assert.equal(names(search(data.terms, 'subclass of'))[0], 'rdfs:subClassOf');
});

test('short alias inside parentheses works', () => {
  assert.equal(names(search(data.terms, 'some'))[0], 'someValuesFrom (some, ∃)');
});

test('typos are tolerated', () => {
  assert.equal(names(search(data.terms, 'ontolgy'))[0], 'Ontology');
  assert.ok(names(search(data.terms, 'reasonr')).includes('Reasoner'));
});

test('prefix typing finds terms as you type', () => {
  assert.ok(names(search(data.terms, 'sparq')).includes('SPARQL'));
});

test('falls back to meaning text', () => {
  const r = search(data.terms, 'decidable');
  assert.ok(r.length > 0);
  assert.ok(r.every((x) => x.score > 0));
});

test('results are sorted by score, then by learning order', () => {
  const r = search(data.terms, 'class');
  for (let i = 1; i < r.length; i += 1) {
    const a = r[i - 1];
    const b = r[i];
    assert.ok(a.score > b.score || (a.score === b.score && a.term.id < b.term.id));
  }
});

test('nonsense returns no results', () => {
  assert.deepEqual(search(data.terms, 'zzqqxx'), []);
});

test('suggest limits the number of results', () => {
  assert.equal(suggest(data.terms, 'o', 5).length, 5);
});

test('search does not mutate the input', () => {
  const before = JSON.stringify(data.terms);
  search(data.terms, 'owl');
  assert.equal(JSON.stringify(data.terms), before);
});
