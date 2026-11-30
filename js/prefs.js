// Visitor preferences kept only in this browser (localStorage). No cookies, nothing sent anywhere.
(function (root) {
  'use strict';

  const PREF_KEYS = { lang: 'sw-lang', theme: 'sw-theme', moreOpen: 'sw-more-open' };
  const ALLOWED = {
    lang: ['en', 'tr', 'fa', 'ar'],
    theme: ['system', 'light', 'dark'],
    moreOpen: ['closed', 'open'],
  };
  const DEFAULTS = { lang: 'en', theme: 'system', moreOpen: 'closed' };

  /** @param {Storage|null} storage */
  function createPrefs(storage) {
    function get(name) {
      try {
        const v = storage ? storage.getItem(PREF_KEYS[name]) : null;
        return ALLOWED[name].includes(v) ? v : DEFAULTS[name];
      } catch (e) {
        return DEFAULTS[name];
      }
    }

    /** @returns {boolean} true when the value was stored */
    function set(name, value) {
      if (!ALLOWED[name] || !ALLOWED[name].includes(value) || !storage) return false;
      try {
        // Picking the default again removes the override (follow the system / default).
        if (value === DEFAULTS[name]) storage.removeItem(PREF_KEYS[name]);
        else storage.setItem(PREF_KEYS[name], value);
        return true;
      } catch (e) {
        return false;
      }
    }

    function reset() {
      Object.values(PREF_KEYS).forEach((k) => {
        try { if (storage) storage.removeItem(k); } catch (e) { /* storage blocked: nothing stored */ }
      });
    }

    return { get, set, reset };
  }

  const api = { createPrefs, PREF_KEYS, ALLOWED, DEFAULTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SWPrefs = api;
}(typeof window !== 'undefined' ? window : globalThis));
