// Wiring: routing, live search, result language, theme, preferences.
(function () {
  'use strict';

  const REPO = 'https://github.com/mohammad007kh/semantic-web-dictionary';
  const data = window.SW_DATA;
  const { search, normalize, SCORE } = window.SWSearch;
  const V = window.SWViews;
  const main = document.getElementById('main');
  const input = document.getElementById('q');
  const live = document.getElementById('live');

  if (!data || !Array.isArray(data.terms)) {
    main.innerHTML = '<section class="page"><h1 class="page-title">Could not load the dictionary</h1><p class="muted">Please refresh the page.</p></section>';
    return;
  }

  function safeStorage() {
    try { return window.localStorage; } catch (e) { return null; }
  }
  const prefs = window.SWPrefs.createPrefs(safeStorage());
  function safeStorageHas(key) {
    try { const st = safeStorage(); return !!st && st.getItem(key) !== null; } catch (e) { return false; }
  }

  // Pre-rendered pages (term/…, fa/term/…) carry their route and language on <body>.
  const pageRoute = document.body.dataset.route || '';
  const pageLang = document.body.dataset.lang || '';
  const prerendered = 'prerendered' in document.body.dataset;

  if (pageLang && !safeStorageHas('sw-lang')) prefs.set('lang', pageLang);
  let lastStoredLang = prefs.get('lang');

  const ctx = buildContext(data);

  function buildContext({ terms, topics }) {
    const byId = Object.fromEntries(terms.map((t) => [t.id, t]));
    const bySlug = new Map(terms.map((t) => [t.slug, t]));
    const topicsById = Object.fromEntries(topics.map((tp) => [tp.id, tp]));
    const dependents = {};
    terms.forEach((t) => t.needs.forEach((n) => { dependents[n] = [...(dependents[n] || []), t]; }));
    const counts = {};
    terms.forEach((t) => { counts[t.topic] = (counts[t.topic] || 0) + 1; });
    const letterOf = (t) => normalize(t.name).charAt(0);
    // Search also matches the Turkish, Persian and Arabic names of each term.
    const names = window.SW_NAMES || {};
    const searchTerms = terms.map((t) => ({
      ...t,
      aliases: [...t.aliases, ...Object.values(names).map((m) => m[t.id]).filter(Boolean)],
    }));
    return {
      terms, topics, byId, bySlug, topicsById, dependents, counts, letterOf, searchTerms, SCORE,
      letters: new Set(terms.map(letterOf)),
      visuals: window.SW_VISUALS || {},
      i18n: window.SW_I18N || {},
      lang: pageLang || prefs.get('lang'),
      moreOpen: prefs.get('moreOpen') === 'open',
      repo: REPO,
    };
  }

  // ---------- Result language ----------
  const loading = {};
  function ensureLang(lang) {
    if (lang === 'en' || ctx.i18n[lang]) return Promise.resolve();
    if (!loading[lang]) {
      loading[lang] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = `js/i18n/${lang}.js`;
        s.onload = () => { ctx.i18n = window.SW_I18N || {}; resolve(); };
        s.onerror = () => { delete loading[lang]; reject(new Error(`Could not load ${lang}`)); };
        document.head.appendChild(s);
      });
    }
    return loading[lang];
  }

  function refocusLang(lang) {
    const r = main.querySelector(`[data-langpick] input[value="${lang}"]`);
    if (r) r.focus({ preventScroll: true });
  }

  function setLang(lang, { announce, keepFocus } = {}) {
    ctx.lang = lang;
    prefs.set('lang', lang);
    lastStoredLang = prefs.get('lang');
    render({ keepScroll: true });
    if (keepFocus) refocusLang(lang);
    ensureLang(lang).then(() => {
      if (ctx.lang !== lang) return;
      render({ keepScroll: true });
      if (keepFocus) refocusLang(lang);
      if (announce) live.textContent = `Showing results in ${V.langInfo(lang).english}.`;
    }).catch(() => {
      if (ctx.lang !== lang) return;
      prefs.set('lang', 'en');
      lastStoredLang = 'en';
      live.textContent = 'That translation could not be loaded. Showing English.';
      ctx.lang = 'en';
      render({ keepScroll: true });
    });
  }

  // ---------- Theme ----------
  const themeMeta = document.querySelectorAll('meta[name="theme-color"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    const rootEl = document.documentElement;
    if (theme === 'system') rootEl.removeAttribute('data-theme');
    else rootEl.setAttribute('data-theme', theme);
    const effective = theme === 'system' ? (darkQuery.matches ? 'dark' : 'light') : theme;
    themeMeta.forEach((m) => {
      m.setAttribute('content', effective === 'dark' ? '#111615' : '#f7f5f0');
      m.removeAttribute('media');
    });
    document.querySelectorAll('input[name="theme"]').forEach((r) => { r.checked = r.value === theme; });
    const sys = document.getElementById('theme-system-state');
    if (sys) sys.textContent = `(currently ${darkQuery.matches ? 'dark' : 'light'})`;
  }

  // ---------- Routing ----------
  function parseRoute() {
    const routeHash = location.hash.startsWith('#/') ? location.hash : pageRoute;
    let hash = routeHash.replace(/^#/, '');
    try { hash = decodeURIComponent(hash); } catch (err) { /* malformed escape: use the raw hash */ }
    const [, view = '', ...rest] = hash.split('/');
    return { view, arg: rest.join('/') };
  }

  function render({ keepScroll } = {}) {
    const { view, arg } = parseRoute();
    let html;
    let title = 'Semantic Web Dictionary';
    if (view === 'search' && arg.trim()) {
      const found = search(ctx.searchTerms, arg).map((r) => ({ ...r, term: ctx.byId[r.term.id] }));
      html = V.results(ctx, arg, found);
      if (!keepScroll) live.textContent = `${found.length} results`;
      if (document.activeElement !== input) input.value = arg;
      title = `“${arg}” · ${title}`;
    } else if (view === 'term' && ctx.bySlug.has(arg)) {
      const t = ctx.bySlug.get(arg);
      html = V.term(ctx, t);
      title = `${t.name} · ${title}`;
    } else if (view === 'topic' && ctx.topicsById[Number(arg)]) {
      const tp = ctx.topicsById[Number(arg)];
      html = V.topic(ctx, tp);
      title = `${tp.title} · ${title}`;
    } else if (view === 'topics') {
      html = V.topics(ctx);
    } else if (view === 'az' && /^[a-z]$/.test(arg)) {
      html = V.az(ctx, arg, ctx.terms
        .filter((t) => ctx.letterOf(t) === arg)
        .sort((a, b) => normalize(a.name).localeCompare(normalize(b.name))));
    } else if (view === 'about') {
      html = V.about(ctx);
      title = `About & privacy · ${title}`;
    } else if (!view || view === 'search') {
      html = V.home(ctx);
    } else {
      html = V.notFound();
    }
    main.innerHTML = html;
    document.title = title;
    if (view !== 'search' && document.activeElement !== input) input.value = '';
    if (!keepScroll && view !== 'search') window.scrollTo(0, 0);
  }

  // ---------- Search box ----------
  let typingTimer;
  const appUrl = (hash) => new URL(hash, document.baseURI).href;
  function runSearch() {
    clearTimeout(typingTimer);
    const q = input.value;
    const target = appUrl(q.trim() ? `#/search/${encodeURIComponent(q)}` : '#/');
    // Leaving a pre-rendered page: push once so Back returns to it.
    if (location.href.split('#')[0] !== target.split('#')[0]) history.pushState(null, '', target);
    else history.replaceState(null, '', target);
    render();
  }
  input.addEventListener('input', () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(runSearch, 90);
  });

  const firstResult = () => main.querySelector('.entry-title a, .card');
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (e.isComposing || !input.value.trim()) return;
      runSearch();
      const first = firstResult();
      if (first) first.click();
    } else if (e.key === 'ArrowDown') {
      const first = firstResult();
      if (first) { e.preventDefault(); first.focus(); }
    } else if (e.key === 'Escape') {
      input.value = '';
      runSearch();
    }
  });

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); input.focus(); input.select(); }
    if (e.key === 'Escape') closeSettings(true);
  });

  // ---------- Page interactions ----------
  main.addEventListener('change', (e) => {
    const r = e.target;
    if (r.matches('[data-langpick] input[type="radio"]')) setLang(r.value, { announce: true, keepFocus: true });
  });

  // "Other matches" open state is remembered across searches.
  main.addEventListener('toggle', (e) => {
    if (!e.target.matches('[data-more]')) return;
    ctx.moreOpen = e.target.open;
    prefs.set('moreOpen', ctx.moreOpen ? 'open' : 'closed');
  }, true);

  main.addEventListener('click', (e) => {
    if (e.target.closest('[data-focus-search]')) { input.focus(); return; }
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const done = (msg) => { copy.textContent = msg; live.textContent = msg; setTimeout(() => { copy.textContent = 'Copy link'; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => done('Copied'), () => done('Copy failed'));
      else done('Copy not supported');
      return;
    }
    if (e.target.closest('[data-reset]')) resetPrefs();
  });

  function resetPrefs() {
    prefs.reset();
    ctx.lang = 'en';
    ctx.moreOpen = false;
    applyTheme('system');
    render({ keepScroll: true });
    const status = main.querySelector('[data-reset-status]');
    if (status) status.textContent = 'Preferences cleared.';
  }

  // ---------- Settings panel (theme) ----------
  const settingsBtn = document.getElementById('settings-btn');
  const settings = document.getElementById('settings');

  function openSettings() {
    settings.hidden = false;
    settingsBtn.setAttribute('aria-expanded', 'true');
    const checked = settings.querySelector('input:checked');
    if (checked) checked.focus();
  }
  function closeSettings(returnFocus) {
    if (settings.hidden) return;
    settings.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) settingsBtn.focus();
  }
  settingsBtn.addEventListener('click', () => (settings.hidden ? openSettings() : closeSettings(false)));
  document.addEventListener('click', (e) => {
    if (!settings.hidden && !settings.contains(e.target) && !settingsBtn.contains(e.target)) closeSettings(false);
  });
  settings.addEventListener('change', (e) => {
    if (e.target.name === 'theme') {
      prefs.set('theme', e.target.value);
      applyTheme(e.target.value);
    }
  });

  darkQuery.addEventListener('change', () => applyTheme(prefs.get('theme')));

  // Keep other open tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key !== null && !e.key.startsWith('sw-')) return;
    applyTheme(prefs.get('theme'));
    ctx.moreOpen = prefs.get('moreOpen') === 'open';
    const lang = prefs.get('lang');
    if (lang !== lastStoredLang) { lastStoredLang = lang; setLang(lang); }
    else render({ keepScroll: true });
  });

  document.getElementById('random').addEventListener('click', () => {
    const t = ctx.terms[Math.floor(Math.random() * ctx.terms.length)];
    location.href = appUrl(`#/term/${t.slug}`);
  });

  document.querySelector('.skip').addEventListener('click', (e) => { e.preventDefault(); main.focus(); });
  function onNavigate() {
    if (location.hash && !location.hash.startsWith('#/')) return;
    render();
    if (!location.hash.startsWith('#/search/')) main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', onNavigate);
  window.addEventListener('popstate', () => render());
  applyTheme(prefs.get('theme'));
  // A pre-rendered page already shows the right content with crawlable links; keep it.
  if (!(prerendered && !location.hash)) render();
  if (ctx.lang !== 'en' && !ctx.i18n[ctx.lang]) ensureLang(ctx.lang).then(() => render({ keepScroll: true }), () => {});
}());
