// Text-to-HTML formatting with correct bidirectional handling.
// Works as a browser script (window.SWFormat) and in Node (require).
(function (root) {
  'use strict';

  /** @param {string} s @returns {string} */
  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // A run is everything that is not an RTL letter or RTL punctuation.
  const RTL_CHARS = '֐-׿؀-ۿݐ-ݿࢠ-ࣿיִ-﷿ﹰ-﻿‌‏«»';
  const RUN_RE = new RegExp(`[^${RTL_CHARS}]+`, 'g');
  const HAS_STRONG_LTR = /[A-Za-z0-9À-ɏ]/;
  const PAIRS = [['(', ')'], ['[', ']'], ['{', '}']];

  const count = (s, ch) => s.split(ch).length - 1;

  /** Trims whitespace, sentence punctuation and unmatched brackets that belong to the RTL text. */
  function trimRun(run) {
    let lead = '';
    let core = run;
    let tail = '';
    let changed = true;
    while (changed && core) {
      changed = false;
      // A colon followed by a space is punctuation; ":Nisin" keeps its colon.
      const l = core.match(/^(?:[\s.,;!?،؛]|:(?=\s|$))+/);
      if (l) { lead += l[0]; core = core.slice(l[0].length); changed = true; }
      const t = core.match(/[\s.,;:!?،؛]+$/);
      if (t) { tail = t[0] + tail; core = core.slice(0, -t[0].length); changed = true; }
      for (const [open, close] of PAIRS) {
        if (core.endsWith(close) && count(core, close) > count(core, open)) {
          tail = close + tail; core = core.slice(0, -1); changed = true;
        }
        if (core.startsWith(open) && count(core, open) > count(core, close)) {
          lead += open; core = core.slice(1); changed = true;
        }
      }
    }
    return { lead, core, tail };
  }

  /** Escapes RTL text and wraps each embedded left-to-right run in <bdi dir="ltr">. */
  function isolateLtr(text) {
    let out = '';
    let last = 0;
    for (const m of String(text).matchAll(RUN_RE)) {
      out += esc(text.slice(last, m.index));
      const { lead, core, tail } = trimRun(m[0]);
      out += esc(lead);
      out += HAS_STRONG_LTR.test(core) ? `<bdi dir="ltr">${esc(core)}</bdi>` : esc(core);
      out += esc(tail);
      last = m.index + m[0].length;
    }
    return out + esc(String(text).slice(last));
  }

  /**
   * Formats data text: `code spans` become LTR <code>; in RTL mode, embedded
   * Latin runs are isolated so their order and punctuation render correctly.
   * @param {string} text @param {'ltr'|'rtl'} [dir]
   */
  function rich(text, dir) {
    const plain = dir === 'rtl' ? isolateLtr : esc;
    return String(text)
      .split(/(`[^`]+`)/)
      .map((part) => (/^`[^`]+`$/.test(part)
        ? `<code dir="ltr">${esc(part.slice(1, -1))}</code>`
        : plain(part)))
      .join('');
  }

  const api = { esc, rich, isolateLtr };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SWFormat = api;
}(typeof window !== 'undefined' ? window : globalThis));
