// Wiring: hash routing, live search, keyboard shortcuts, theme.
(function () {
  'use strict';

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

  const ctx = buildContext(data);

  function buildContext({ terms, topics }) {
    const byId = Object.fromEntries(terms.map((t) => [t.id, t]));
    const bySlug = Object.fromEntries(terms.map((t) => [t.slug, t]));
    const topicsById = Object.fromEntries(topics.map((tp) => [tp.id, tp]));
    const dependents = {};
    terms.forEach((t) => t.needs.forEach((n) => { dependents[n] = [...(dependents[n] || []), t]; }));
    const counts = {};
    terms.forEach((t) => { counts[t.topic] = (counts[t.topic] || 0) + 1; });
    const letterOf = (t) => normalize(t.name).charAt(0);
    const letters = new Set(terms.map(letterOf));
    return { terms, topics, byId, bySlug, topicsById, dependents, counts, letters, letterOf, SCORE };
  }

  function parseRoute() {
    let hash = location.hash.replace(/^#/, '');
    try { hash = decodeURIComponent(hash); } catch (err) { /* malformed escape: use the raw hash */ }
    const [, view = '', ...rest] = hash.split('/');
    return { view, arg: rest.join('/') };
  }

  function render() {
    const { view, arg } = parseRoute();
    let html;
    let title = 'Semantic Web Dictionary';
    if (view === 'search' && arg.trim()) {
      const found = search(ctx.terms, arg);
      html = V.results(ctx, arg, found);
      live.textContent = `${found.length} results`;
      if (document.activeElement !== input) input.value = arg;
      title = `“${arg}” · ${title}`;
    } else if (view === 'term' && ctx.bySlug[arg]) {
      const t = ctx.bySlug[arg];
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
    } else if (!view || view === 'search') {
      html = V.home(ctx);
    } else {
      html = V.notFound();
    }
    main.innerHTML = html;
    document.title = title;
    if (view !== 'search') {
      if (document.activeElement !== input) input.value = '';
      window.scrollTo(0, 0);
    }
  }

  let typingTimer;
  input.addEventListener('input', () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      const q = input.value;
      const target = q.trim() ? `#/search/${encodeURIComponent(q)}` : '#/';
      history.replaceState(null, '', target);
      render();
    }, 90);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = main.querySelector('.entry-title a, .card');
      if (first) first.click();
    } else if (e.key === 'ArrowDown') {
      const first = main.querySelector('.entry-title a, .card');
      if (first) { e.preventDefault(); first.focus(); }
    } else if (e.key === 'Escape') {
      input.value = '';
      history.replaceState(null, '', '#/');
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); input.focus(); input.select(); }
  });

  main.addEventListener('click', (e) => {
    if (e.target.closest('[data-focus-search]')) { input.focus(); return; }
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const done = (msg) => { copy.textContent = msg; setTimeout(() => { copy.textContent = 'Copy link'; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => done('Copied'), () => done('Copy failed'));
      else done('Copy not supported');
    }
  });

  document.getElementById('random').addEventListener('click', () => {
    const t = ctx.terms[Math.floor(Math.random() * ctx.terms.length)];
    location.hash = `#/term/${t.slug}`;
  });

  document.getElementById('theme').addEventListener('click', () => {
    const rootEl = document.documentElement;
    const current = rootEl.getAttribute('data-theme')
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nextTheme = current === 'dark' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', nextTheme);
    try { localStorage.setItem('sw-theme', nextTheme); } catch (err) { /* not persisted; still applied */ }
  });

  window.addEventListener('hashchange', render);
  render();
}());
