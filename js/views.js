// HTML builders. All data text is escaped (SWFormat) before insertion.
(function (root) {
  'use strict';

  const { esc, rich } = root.SWFormat;
  const { renderDiagram } = root.SWDiagram;

  const LANGS = [
    { code: 'en', label: 'English', english: 'English', dir: 'ltr' },
    { code: 'tr', label: 'Türkçe', english: 'Turkish', dir: 'ltr' },
    { code: 'fa', label: 'فارسی', english: 'Persian', dir: 'rtl' },
    { code: 'ar', label: 'العربية', english: 'Arabic', dir: 'rtl' },
  ];
  const langInfo = (code) => LANGS.find((l) => l.code === code) || LANGS[0];

  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const termLink = (t, cls) => `<a class="${cls || 'chip'}" href="#/term/${t.slug}">${esc(t.name)}</a>`;
  const attrs = (l) => `lang="${l.code}" dir="${l.dir}"`;

  /** The text of a term in the chosen language, falling back to English. */
  function localized(ctx, t) {
    const info = langInfo(ctx.lang);
    const tr = info.code !== 'en' && ctx.i18n[info.code] ? ctx.i18n[info.code][t.id] : null;
    if (!tr) return { info: LANGS[0], name: null, meaning: t.meaning, example: t.example, translated: false };
    return { info, name: tr.name, meaning: tr.meaning, example: tr.example, translated: true };
  }

  function snippet(text, max) {
    const plain = String(text).replace(/`/g, '');
    return plain.length > max ? `${plain.slice(0, max).replace(/\s+\S*$/, '')}…` : plain;
  }

  function langPicker(ctx, id) {
    const pending = ctx.lang !== 'en' && !ctx.i18n[ctx.lang];
    return `<fieldset class="langpick" data-langpick>
      <legend>Show results in</legend>
      <div class="seg">${LANGS.map((l) => `<label class="seg-opt">
        <input type="radio" name="${id}" value="${l.code}"${ctx.lang === l.code ? ' checked' : ''}>
        <span ${attrs(l)}>${esc(l.label)}</span><span class="sr-only"> (${l.english})</span>
      </label>`).join('')}</div>
      ${pending ? '<p class="langpick-note" role="status">Loading translation…</p>' : ''}
    </fieldset>`;
  }

  function card(ctx, t) {
    const L = localized(ctx, t);
    return `<li><a class="card" href="#/term/${t.slug}">
      <span class="card-title">${esc(t.name)}${L.name ? ` <span class="card-local" ${attrs(L.info)}>${esc(L.name)}</span>` : ''}</span>
      <span class="card-topic">${esc(ctx.topicsById[t.topic].title)}</span>
      <span class="card-text" ${attrs(L.info)}>${esc(snippet(L.meaning, 150))}</span>
    </a></li>`;
  }

  const cardList = (ctx, terms) => `<ul class="cards">${terms.map((t) => card(ctx, t)).join('')}</ul>`;

  function azBar(letters, active) {
    return `<nav class="az" aria-label="Browse by letter">${'abcdefghijklmnopqrstuvwxyz'.split('').map((l) => (letters.has(l)
      ? `<a href="#/az/${l}"${l === active ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`
      : `<span aria-hidden="true">${l.toUpperCase()}</span>`)).join('')}</nav>`;
  }

  function topicGrid(topics, counts) {
    return `<ol class="topics">${topics.map((tp) => `<li><a class="topic" href="#/topic/${tp.id}">
      <span class="topic-num">${String(tp.id).padStart(2, '0')}</span>
      <span class="topic-title">${esc(tp.title)}</span>
      <span class="topic-blurb">${esc(tp.blurb)}</span>
      <span class="topic-count">${plural(counts[tp.id] || 0, 'term')}</span>
    </a></li>`).join('')}</ol>`;
  }

  function home(ctx) {
    const first = ctx.terms[0];
    return `<section class="hero">
      <p class="eyebrow">${plural(ctx.terms.length, 'term')} · ${plural(ctx.topics.length, 'topic')} · 4 languages</p>
      <h1>Look up any <span class="accent">Semantic Web</span> word.</h1>
      <p class="lede">Each term has a plain meaning, an example (most with a diagram) and what to learn first, from <em>triple</em> to <em>SWRL</em>. Read the answers in English, Türkçe, <span lang="fa" dir="rtl">فارسی</span> or <span lang="ar" dir="rtl">العربية</span>.</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" data-focus-search>Start searching</button>
        <a class="btn" href="#/term/${first.slug}">New here? Start at “${esc(first.name)}”</a>
      </div>
      <p class="try"><span>Try:</span>${['ontology', 'OWA', 'some vs only', 'reasoner', 'SPARQL', 'blank node']
        .map((w) => `<a href="#/search/${encodeURIComponent(w)}">${esc(w)}</a>`).join('')}</p>
    </section>
    <section class="block">
      <div class="block-head"><h2>Browse by topic</h2><p>Topics run from the basics up. Each term only needs terms that come before it.</p></div>
      ${topicGrid(ctx.topics, ctx.counts)}
    </section>
    <section class="block">
      <div class="block-head"><h2>A–Z</h2></div>
      ${azBar(ctx.letters)}
    </section>`;
  }

  function results(ctx, query, found) {
    if (!found.length) {
      return `<section class="page">
        <h1 class="page-title">No match for “${esc(query)}”</h1>
        <p class="muted">Check the spelling, try a shorter word, or browse the <a href="#/topics">topics</a> or the <a href="#/az/a">A–Z list</a>.</p>
      </section>`;
    }
    const strong = found[0].score >= ctx.SCORE.FUZZY;
    const rest = found.slice(strong ? 1 : 0).map((r) => r.term);
    const others = rest.length
      ? (strong
        ? `<details class="more" data-more${ctx.moreOpen ? ' open' : ''}>
            <summary><span class="more-title">Other matches</span><span class="more-count">${rest.length}</span><span class="more-icon" aria-hidden="true"></span></summary>
            ${cardList(ctx, rest)}
          </details>`
        : `<h2 class="sub">Matches</h2>${cardList(ctx, rest)}`)
      : '';
    return `<section class="page">
      <div class="page-bar"><p class="eyebrow">${plural(found.length, 'result')} for “${esc(query)}”</p>${langPicker(ctx, 'lang-results')}</div>
      ${strong ? termBody(ctx, found[0].term, 2) : ''}
      ${others}
    </section>`;
  }

  function exampleBox(L, t, ctx) {
    const diagram = renderDiagram(ctx.visuals[t.id]);
    if (!L.example && !diagram) return '';
    return `<div class="example">
      <span class="label" lang="en">Example</span>
      ${L.example ? `<p>${rich(L.example, L.info.dir)}</p>` : ''}
      ${diagram}
    </div>`;
  }

  function termBody(ctx, t, level) {
    const h = `h${level}`;
    const topic = ctx.topicsById[t.topic];
    const L = localized(ctx, t);
    const needs = t.needs.map((n) => ctx.byId[n]);
    const unlocks = ctx.dependents[t.id] || [];
    const aliases = t.aliases.filter((a) => !t.name.startsWith(a));
    const original = L.translated ? `<details class="original">
        <summary>Show original English</summary>
        <div lang="en" dir="ltr"><p class="meaning">${rich(t.meaning, 'ltr')}</p>${t.example ? `<p class="original-example"><span class="label">Example</span>${rich(t.example, 'ltr')}</p>` : ''}</div>
      </details>` : '';
    return `<article class="entry">
      <p class="entry-meta"><a href="#/topic/${topic.id}">${esc(topic.title)}</a> · #${t.id} of ${ctx.terms.length}</p>
      <${h} class="entry-title">${level === 2 ? `<a href="#/term/${t.slug}">${esc(t.name)}</a>` : esc(t.name)}</${h}>
      ${L.name ? `<p class="entry-local" ${attrs(L.info)}>${esc(L.name)}</p>` : ''}
      ${aliases.length ? `<p class="aka">Also: ${aliases.map((a) => `<span>${esc(a)}</span>`).join('')}</p>` : ''}
      <div class="entry-body" ${attrs(L.info)}>
        <p class="meaning">${rich(L.meaning, L.info.dir)}</p>
        ${exampleBox(L, t, ctx)}
      </div>
      ${original}
      <div class="relations">
        <div><span class="label">Learn first</span>
          ${needs.length ? `<div class="chips">${needs.map((n) => termLink(n)).join('')}</div>` : '<p class="muted small">Nothing. A good place to start.</p>'}
        </div>
        <div><span class="label">Leads to</span>
          ${unlocks.length ? `<div class="chips">${unlocks.map((n) => termLink(n, 'chip chip-soft')).join('')}</div>` : '<p class="muted small">No later term builds on this one.</p>'}
        </div>
      </div>
    </article>`;
  }

  function term(ctx, t) {
    const prev = ctx.byId[t.id - 1];
    const next = ctx.byId[t.id + 1];
    return `<section class="page">
      <div class="page-bar page-bar-end">${langPicker(ctx, 'lang-term')}</div>
      ${termBody(ctx, t, 1)}
      <div class="entry-actions"><button type="button" class="btn btn-small" data-copy>Copy link</button></div>
      <nav class="pager" aria-label="Learning order">
        ${prev ? `<a class="pager-prev" href="#/term/${prev.slug}"><span>Previous</span>${esc(prev.name)}</a>` : '<span></span>'}
        ${next ? `<a class="pager-next" href="#/term/${next.slug}"><span>Next</span>${esc(next.name)}</a>` : '<span></span>'}
      </nav>
    </section>`;
  }

  function topic(ctx, tp) {
    const list = ctx.terms.filter((t) => t.topic === tp.id);
    const prev = ctx.topicsById[tp.id - 1];
    const next = ctx.topicsById[tp.id + 1];
    return `<section class="page">
      <p class="eyebrow">Topic ${tp.id} of ${ctx.topics.length} · ${plural(list.length, 'term')}</p>
      <h1 class="page-title">${esc(tp.title)}</h1>
      <p class="lede">${esc(tp.blurb)}</p>
      <div class="page-bar">${langPicker(ctx, 'lang-topic')}</div>
      <ol class="path">${list.map((t) => {
        const L = localized(ctx, t);
        return `<li><a href="#/term/${t.slug}"><span class="path-num">${t.id}</span><span class="path-name">${esc(t.name)}${L.name ? ` <span class="card-local" ${attrs(L.info)}>${esc(L.name)}</span>` : ''}</span><span class="path-text" ${attrs(L.info)}>${esc(snippet(L.meaning, 110))}</span></a></li>`;
      }).join('')}</ol>
      <nav class="pager" aria-label="Topics">
        ${prev ? `<a class="pager-prev" href="#/topic/${prev.id}"><span>Previous topic</span>${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="pager-next" href="#/topic/${next.id}"><span>Next topic</span>${esc(next.title)}</a>` : '<span></span>'}
      </nav>
    </section>`;
  }

  function topics(ctx) {
    return `<section class="page">
      <h1 class="page-title">Topics</h1>
      <p class="lede">Read top to bottom and every term only depends on what you have already seen.</p>
      ${topicGrid(ctx.topics, ctx.counts)}
    </section>`;
  }

  function az(ctx, letter, list) {
    return `<section class="page">
      <h1 class="page-title">A–Z</h1>
      ${azBar(ctx.letters, letter)}
      <div class="page-bar"><h2 class="sub">${letter.toUpperCase()} · ${plural(list.length, 'term')}</h2>${langPicker(ctx, 'lang-az')}</div>
      ${list.length ? cardList(ctx, list) : '<p class="muted">No terms start with this letter.</p>'}
    </section>`;
  }

  function about(ctx) {
    return `<section class="page prose">
      <h1 class="page-title">About &amp; privacy</h1>
      <p class="lede">A free Semantic Web dictionary, made by a student who got tired of answering the same questions.</p>

      <h2>Privacy</h2>
      <ul>
        <li><strong>No cookies, no analytics, no ads, no accounts.</strong> The site makes no requests to third parties; fonts are served from this site.</li>
        <li>Your choices are saved <strong>only in this browser</strong> (localStorage) so you do not have to pick them again: <code>sw-lang</code> (result language), <code>sw-theme</code> (colour theme) and <code>sw-more-open</code> (whether “Other matches” starts open). They never leave your device.</li>
        <li>The site is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security; see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub Privacy Statement</a>.</li>
      </ul>
      <p><button type="button" class="btn btn-small" data-reset>Reset my preferences</button> <span class="muted small" data-reset-status role="status"></span></p>

      <h2>Disclaimer</h2>
      <ul>
        <li>This is an independent student project. It is not affiliated with or endorsed by the W3C, Stanford University, any other university, or any software vendor. Names such as W3C, OWL, Protégé and Java belong to their owners and are used only to describe the technologies.</li>
        <li>I wrote the definitions in my own words. The worked examples use a small, made-up allergy-checking scenario.</li>
        <li>The Turkish, Persian and Arabic texts were machine-translated, then checked by automated tests and a second AI review. No native speaker has checked them yet, so they may contain mistakes. The English text is the reference, and corrections are very welcome.</li>
        <li>Provided for learning, as is, without warranty.</li>
      </ul>

      <h2>Licences</h2>
      <ul>
        <li>Code: MIT licence.</li>
        <li>Dictionary text: CC BY 4.0, except the illustrative example scenario, which is not covered by this licence.</li>
        <li>Fonts (Inter, Fraunces, JetBrains Mono, Vazirmatn, Noto Naskh Arabic): SIL Open Font License 1.1; licence files are in the <code>fonts</code> folder.</li>
      </ul>

      <h2>Found a mistake or a problem?</h2>
      <p>Please <a href="${ctx.repo}/issues" rel="noopener">open an issue on GitHub</a>. If you believe something here infringes your rights, open an issue and I will look at it quickly and take it down if needed.</p>
    </section>`;
  }

  function notFound() {
    return `<section class="page"><h1 class="page-title">Page not found</h1>
      <p class="muted">That link does not point to a term. <a href="#/">Go to the start</a>.</p></section>`;
  }

  root.SWViews = { LANGS, langInfo, home, results, term, topic, topics, az, about, notFound };
}(window));
