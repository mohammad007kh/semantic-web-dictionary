const test = require('node:test');
const assert = require('node:assert/strict');
const { createPrefs, PREF_KEYS } = require('../js/prefs.js');

function memoryStorage(initial) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
    dump: () => ({ ...data }),
  };
}

const throwing = {
  getItem: () => { throw new Error('blocked'); },
  setItem: () => { throw new Error('blocked'); },
  removeItem: () => { throw new Error('blocked'); },
};

test('returns defaults when nothing is stored', () => {
  const p = createPrefs(memoryStorage());
  assert.equal(p.get('lang'), 'en');
  assert.equal(p.get('theme'), 'system');
  assert.equal(p.get('moreOpen'), 'closed');
});

test('stores and reads allowed values', () => {
  const s = memoryStorage();
  const p = createPrefs(s);
  assert.equal(p.set('lang', 'fa'), true);
  assert.equal(p.get('lang'), 'fa');
  assert.equal(s.dump()[PREF_KEYS.lang], 'fa');
});

test('rejects values outside the allow-list', () => {
  const p = createPrefs(memoryStorage());
  assert.equal(p.set('lang', 'xx'), false);
  assert.equal(p.get('lang'), 'en');
  assert.equal(p.set('nope', 'x'), false);
});

test('ignores tampered stored values', () => {
  const p = createPrefs(memoryStorage({ [PREF_KEYS.lang]: '<script>' }));
  assert.equal(p.get('lang'), 'en');
});

test('choosing the default theme removes the stored override', () => {
  const s = memoryStorage();
  const p = createPrefs(s);
  p.set('theme', 'dark');
  p.set('theme', 'system');
  assert.equal(PREF_KEYS.theme in s.dump(), false);
});

test('reset clears every preference', () => {
  const s = memoryStorage();
  const p = createPrefs(s);
  p.set('lang', 'ar');
  p.set('theme', 'light');
  p.set('moreOpen', 'open');
  p.reset();
  assert.deepEqual(s.dump(), {});
});

test('works when storage is blocked', () => {
  const p = createPrefs(throwing);
  assert.equal(p.get('lang'), 'en');
  assert.equal(p.set('lang', 'tr'), false);
  assert.doesNotThrow(() => p.reset());
});

test('works with no storage at all', () => {
  const p = createPrefs(null);
  assert.equal(p.get('theme'), 'system');
  assert.equal(p.set('theme', 'dark'), false);
});
