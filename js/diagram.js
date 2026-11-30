// Renders visual example specs (graph, tree, sets, flow, compare, code) as HTML.
// Diagrams are technical and always left-to-right, whatever the result language.
(function (root) {
  'use strict';

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
  const RELATIONS = ['disjoint', 'subset', 'overlap', 'equal'];
  const LANG_LABEL = {
    turtle: 'Turtle', xml: 'XML', sparql: 'SPARQL', swrl: 'SWRL', manchester: 'Manchester',
    java: 'Java', ntriples: 'N-Triples', text: 'Text',
  };
  const TITLES = {
    graph: 'As a graph', tree: 'As a tree', sets: 'As sets', flow: 'Step by step',
    compare: 'Side by side', code: 'Laid out',
  };

  function validNode(n) {
    return n && isStr(n.label) && (!n.children || (Array.isArray(n.children) && n.children.every(validNode)));
  }

  /** @param {unknown} spec @returns {boolean} */
  function isValidSpec(spec) {
    if (!spec || typeof spec !== 'object') return false;
    switch (spec.type) {
      case 'graph':
        return Array.isArray(spec.triples) && spec.triples.length > 0
          && spec.triples.every((t) => t && isStr(t.s) && isStr(t.p) && isStr(t.o));
      case 'tree':
        return validNode(spec.root);
      case 'sets': {
        if (!RELATIONS.includes(spec.relation) || !Array.isArray(spec.sets)) return false;
        const n = spec.sets.length;
        const okCount = spec.relation === 'disjoint' ? n >= 2 && n <= 4 : n === 2;
        return okCount && spec.sets.every((s) => s && isStr(s.label)
          && (!s.items || (Array.isArray(s.items) && s.items.every(isStr))));
      }
      case 'flow':
        return Array.isArray(spec.steps) && spec.steps.length >= 2 && spec.steps.every((s) => s && isStr(s.label));
      case 'compare':
        return Array.isArray(spec.columns) && spec.columns.length >= 2 && spec.columns.every(isStr)
          && Array.isArray(spec.rows) && spec.rows.length > 0
          && spec.rows.every((r) => Array.isArray(r) && r.length === spec.columns.length && r.every((c) => typeof c === 'string'));
      case 'code':
        return isStr(spec.code) && Object.prototype.hasOwnProperty.call(LANG_LABEL, spec.lang);
      default:
        return false;
    }
  }

  function graph(spec) {
    const counts = {};
    spec.triples.forEach((t) => [t.s, t.o].forEach((n) => { counts[n] = (counts[n] || 0) + 1; }));
    const shared = Object.keys(counts).filter((n) => counts[n] > 1);
    const node = (label) => {
      const i = shared.indexOf(label);
      return `<span class="dg-node"${i >= 0 ? ` data-shared="${i % 4}"` : ''}>${esc(label)}</span>`;
    };
    const rows = spec.triples.map((t) => `<li class="dg-triple${t.inferred ? ' is-inferred' : ''}">
      ${node(t.s)}<span class="dg-edge"><span class="dg-edge-label">${esc(t.p)}</span></span>${node(t.o)}
      ${t.inferred ? '<span class="dg-badge">inferred</span>' : ''}</li>`).join('');
    const legend = shared.length || spec.triples.some((t) => t.inferred)
      ? `<p class="dg-legend">${shared.length ? '<span class="dg-key dg-key-shared"></span>same node, colour-matched' : ''}${spec.triples.some((t) => t.inferred) ? '<span class="dg-key dg-key-inferred"></span>derived, not written in the data' : ''}</p>`
      : '';
    return `<ul class="dg-graph">${rows}</ul>${legend}`;
  }

  function treeNode(n) {
    const kids = n.children && n.children.length ? `<ul>${n.children.map(treeNode).join('')}</ul>` : '';
    return `<li><span class="dg-tnode${n.inferred ? ' is-inferred' : ''}">${esc(n.label)}</span>${kids}</li>`;
  }

  function tree(spec) {
    return `<ul class="dg-tree">${treeNode(spec.root)}</ul>`;
  }

  function circle(set, cls) {
    const items = (set.items || []).map((i) => `<span class="dg-item">${esc(i)}</span>`).join('');
    return `<div class="dg-circle ${cls || ''}"><span class="dg-set-label">${esc(set.label)}</span>${items}</div>`;
  }

  function sets(spec) {
    const [a, b] = spec.sets;
    let body;
    if (spec.relation === 'subset') {
      body = `<div class="dg-circle dg-outer"><span class="dg-set-label">${esc(b.label)}</span>${(b.items || []).map((i) => `<span class="dg-item">${esc(i)}</span>`).join('')}${circle(a, 'dg-inner')}</div>`;
    } else if (spec.relation === 'equal') {
      const items = [...(a.items || []), ...(b.items || [])].map((i) => `<span class="dg-item">${esc(i)}</span>`).join('');
      body = `<div class="dg-circle"><span class="dg-set-label">${esc(a.label)}</span><span class="dg-eq">≡</span><span class="dg-set-label">${esc(b.label)}</span>${items}</div>`;
    } else {
      body = spec.sets.map((s, i) => circle(s, `dg-c${i}`)).join('');
    }
    const note = { disjoint: 'no shared members', subset: `every member of the inner set is in the outer set`, overlap: 'some members in common', equal: 'exactly the same members' }[spec.relation];
    return `<div class="dg-sets dg-sets-${spec.relation}">${body}</div><p class="dg-legend">${esc(note)}</p>`;
  }

  function flow(spec) {
    return `<ol class="dg-flow">${spec.steps.map((s) => `<li><span class="dg-step">${esc(s.label)}</span>${isStr(s.note) ? `<span class="dg-note">${esc(s.note)}</span>` : ''}</li>`).join('')}</ol>`;
  }

  const MARKS = {
    true: ['is-yes', '✓ true'], yes: ['is-yes', '✓ yes'], '✓': ['is-yes', '✓'],
    false: ['is-no', '✗ false'], no: ['is-no', '✗ no'], '✗': ['is-no', '✗'],
  };

  function compare(spec) {
    const cell = (c) => {
      const m = MARKS[c.trim().toLowerCase()];
      return m ? `<td class="${m[0]}">${m[1]}</td>` : `<td>${esc(c)}</td>`;
    };
    return `<div class="dg-table-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="dg-table">
      <thead><tr>${spec.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${spec.rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  const TOKEN = new RegExp([
    '(?<str>"[^"\\n]*"(?:\\^\\^[\\w:]+|@[a-z-]+)?)',
    '(?<comment>(?:#|//)[^\\n]*|<!--[\\s\\S]*?-->)',
    '(?<var>\\?[A-Za-z_]\\w*)',
    '(?<tag></?[A-Za-z][\\w:.-]*|/?>)',
    '(?<kw>\\b(?:SELECT|WHERE|FILTER|OPTIONAL|ASK|CONSTRUCT|ORDER BY|PREFIX|a|and|or|not|some|only|value|min|max|exactly|SubClassOf|EquivalentTo|new|true|false)\\b)',
    '(?<name>(?:[A-Za-z][\\w-]*)?:[A-Za-z_][\\w-]*)',
  ].join('|'), 'g');
  const CLASS = { str: 'tk-str', comment: 'tk-comment', var: 'tk-var', tag: 'tk-tag', kw: 'tk-kw', name: 'tk-name' };

  /** Minimal syntax highlighting: escapes everything, wraps recognised tokens. */
  function highlight(code, lang) {
    if (lang === 'text') return esc(code);
    let out = '';
    let last = 0;
    for (const m of code.matchAll(TOKEN)) {
      const kind = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
      // Comments only make sense where the language has them.
      if (kind === 'comment' && m[0].startsWith('#') && lang !== 'turtle' && lang !== 'sparql') continue;
      out += esc(code.slice(last, m.index)) + `<span class="${CLASS[kind]}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }

  function code(spec) {
    return `<pre dir="ltr" class="dg-code" tabindex="0"><span class="dg-code-lang">${LANG_LABEL[spec.lang]}</span><code>${highlight(spec.code, spec.lang)}</code></pre>`;
  }

  const RENDER = { graph, tree, sets, flow, compare, code };

  /** @param {unknown} spec @returns {string} HTML, or '' when the spec is unusable */
  function renderDiagram(spec) {
    if (!isValidSpec(spec)) return '';
    return `<figure class="dg dg-${spec.type}-wrap" dir="ltr" lang="en">
      <figcaption class="label">${TITLES[spec.type]}</figcaption>${RENDER[spec.type](spec)}</figure>`;
  }

  const api = { renderDiagram, isValidSpec, highlight };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SWDiagram = api;
}(typeof window !== 'undefined' ? window : globalThis));
