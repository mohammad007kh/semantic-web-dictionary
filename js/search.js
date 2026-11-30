// Pure search logic. Works as a browser script (window.SWSearch) and in Node (require).
(function (root) {
  'use strict';

  const SCORE = {
    EXACT: 100,
    PREFIX: 80,
    WORD_PREFIX: 60,
    CONTAINS: 50,
    FUZZY: 40,
    MEANING: 20,
    EXAMPLE: 10,
  };

  // Letter variants unified so Arabic- and Persian-keyboard spellings match.
  const LETTER_MAP = {
    'ي': 'ی', 'ى': 'ی', 'ئ': 'ی', 'ك': 'ک', 'ة': 'ه', 'ؤ': 'و',
    'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ı': 'i',
  };
  const LETTER_RE = new RegExp(`[${Object.keys(LETTER_MAP).join('')}]`, 'g');
  const DIGITS_RE = /[٠-٩۰-۹]/g;

  /** Lowercases, strips diacritics, unifies script variants, collapses punctuation. */
  function normalize(s) {
    return String(s)
      .replace(/İ/g, 'i')
      .normalize('NFKD')
      .replace(/\p{M}/gu, '') // accents, Arabic tashkeel, dot of i̇
      .toLowerCase()
      .replace(/[‌‍]/g, ' ') // ZWNJ/ZWJ act as word breaks
      .replace(/ـ/g, '') // tatweel
      .replace(LETTER_RE, (c) => LETTER_MAP[c])
      .replace(DIGITS_RE, (d) => String((d.charCodeAt(0) & 0xf) % 10))
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  /** @param {string} s @returns {string} */
  function compact(s) {
    return normalize(s).replace(/ /g, '');
  }

  /** @param {string} a @param {string} b @returns {number} */
  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i += 1) {
      const cur = [i];
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function allowedTypos(len) {
    if (len >= 7) return 2;
    if (len >= 4) return 1;
    return 0;
  }

  /** Score one label (a name or alias) against the query. */
  function scoreLabel(label, qNorm, qCompact) {
    const lNorm = normalize(label);
    const lCompact = lNorm.replace(/ /g, '');
    if (!lCompact) return 0;
    if (lCompact === qCompact) return SCORE.EXACT;
    if (lCompact.startsWith(qCompact)) return SCORE.PREFIX - Math.min(10, (lCompact.length - qCompact.length) / 4);
    if (lNorm.split(' ').some((w) => w.startsWith(qNorm))) return SCORE.WORD_PREFIX;
    if (qCompact.length >= 3 && lCompact.includes(qCompact)) return SCORE.CONTAINS;
    const typos = allowedTypos(qCompact.length);
    if (typos && Math.abs(lCompact.length - qCompact.length) <= typos
      && levenshtein(lCompact, qCompact) <= typos) return SCORE.FUZZY;
    return 0;
  }

  function scoreText(text, words) {
    const t = normalize(text);
    return words.length > 0 && words.every((w) => t.includes(w));
  }

  /**
   * @param {ReadonlyArray<object>} terms
   * @param {string} query
   * @returns {Array<{term: object, score: number}>}
   */
  function search(terms, query) {
    const qNorm = normalize(query || '');
    const qCompact = qNorm.replace(/ /g, '');
    if (!qCompact) return [];
    const words = qNorm.split(' ').filter((w) => w.length >= 3);

    return terms
      .map((term) => {
        const labelScore = Math.max(0, ...[term.name, ...term.aliases]
          .map((l) => scoreLabel(l, qNorm, qCompact)));
        let score = labelScore;
        if (!score && scoreText(term.meaning, words)) score = SCORE.MEANING;
        if (!score && scoreText(term.example, words)) score = SCORE.EXAMPLE;
        return { term, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => (b.score - a.score) || (a.term.id - b.term.id));
  }

  /** Top-N results for the autocomplete list. */
  function suggest(terms, query, limit) {
    return search(terms, query).slice(0, limit || 8);
  }

  const api = { normalize, compact, levenshtein, search, suggest, SCORE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SWSearch = api;
}(typeof window !== 'undefined' ? window : globalThis));
