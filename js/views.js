// HTML builders. Every piece of data text goes through esc() before it is inserted.
(function (root) {
  'use strict';

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /** Escapes text, then turns `code spans` into <code>. */
  const rich = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

  const termLink = (t, cls) => `<a class="${cls || 'chip'}" href="#/term/${t.slug}">${esc(t.name)}</a>`;

  function snippet(text, max) {
    const plain = text.replace(/`/g, '');
    return plain.length > max ? `${plain.slice(0, max).replace(/\s+\S*$/, '')}…` : plain;
  }

  function card(t, topic) {
    return `<li><a class="card" href="#/term/${t.slug}">
      <span class="card-title">${esc(t.name)}</span>
      <span class="card-topic">${esc(topic.title)}</span>
      <span class="card-text">${esc(snippet(t.meaning, 150))}</span>
    </a></li>`;
  }

  function cardList(terms, topicsById) {
    return `<ul class="cards">${terms.map((t) => card(t, topicsById[t.topic])).join('')}</ul>`;
  }

  function azBar(letters, active) {
    const all = 'abcdefghijklmnopqrstuvwxyz'.split('');
    return `<nav class="az" aria-label="Browse by letter">${all.map((l) => (letters.has(l)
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
      <p class="eyebrow">${plural(ctx.terms.length, 'term')} · ${plural(ctx.topics.length, 'topic')}</p>
      <h1>Look up any <span class="accent">Semantic Web</span> word.</h1>
      <p class="lede">Plain meanings, worked examples, and a list of what to learn first for every term, from <em>triple</em> to <em>SWRL</em>.</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" data-focus-search>Start searching</button>
        <a class="btn" href="#/term/${first.slug}">New here? Start at “${esc(first.name)}”</a>
      </div>
      <p class="try">Try: ${['ontology', 'OWA', 'some vs only', 'reasoner', 'SPARQL', 'blank node']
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
    const best = found[0];
    const strong = best.score >= ctx.SCORE.FUZZY;
    return `<section class="page">
      <p class="eyebrow">${plural(found.length, 'result')} for “${esc(query)}”</p>
      ${strong ? `<div class="best">${termBody(ctx, best.term, 2)}</div>` : ''}
      ${found.length > (strong ? 1 : 0) ? `<h2 class="sub">${strong ? 'Other matches' : 'Matches'}</h2>
      ${cardList(found.slice(strong ? 1 : 0).map((r) => r.term), ctx.topicsById)}` : ''}
    </section>`;
  }

  function termBody(ctx, t, level) {
    const h = `h${level}`;
    const topic = ctx.topicsById[t.topic];
    const needs = t.needs.map((n) => ctx.byId[n]);
    const unlocks = ctx.dependents[t.id] || [];
    // Hide aliases that just repeat the start of the name ("OWA" stays, "Open World Assumption" goes).
    const aliases = t.aliases.filter((a) => !t.name.startsWith(a));
    return `<article class="entry">
      <p class="entry-meta"><a href="#/topic/${topic.id}">${esc(topic.title)}</a> · #${t.id} of ${ctx.terms.length}</p>
      <${h} class="entry-title">${level === 2 ? `<a href="#/term/${t.slug}">${esc(t.name)}</a>` : esc(t.name)}</${h}>
      ${aliases.length ? `<p class="aka">Also: ${aliases.map((a) => `<span>${esc(a)}</span>`).join('')}</p>` : ''}
      <p class="meaning">${rich(t.meaning)}</p>
      ${t.example ? `<div class="example"><span class="label">Example</span><p>${rich(t.example)}</p></div>` : ''}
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
      <ol class="path">${list.map((t) => `<li><a href="#/term/${t.slug}"><span class="path-num">${t.id}</span><span class="path-name">${esc(t.name)}</span><span class="path-text">${esc(snippet(t.meaning, 110))}</span></a></li>`).join('')}</ol>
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
      <h2 class="sub">${letter.toUpperCase()} · ${plural(list.length, 'term')}</h2>
      ${list.length ? cardList(list, ctx.topicsById) : '<p class="muted">No terms start with this letter.</p>'}
    </section>`;
  }

  function notFound() {
    return `<section class="page"><h1 class="page-title">Page not found</h1>
      <p class="muted">That link does not point to a term. <a href="#/">Go to the start</a>.</p></section>`;
  }

  root.SWViews = { esc, rich, home, results, term, topic, topics, az, notFound };
}(window));
