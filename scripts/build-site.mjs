// Generates the indexable static pages, sitemap.xml, robots.txt, llms.txt, llms-full.txt and 404.html.
// The pages are pre-rendered with the same view code the app uses, so markup is identical.
// Usage: node scripts/build-site.mjs        (run after the data files change)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://mohammad007kh.github.io/semantic-web-dictionary/';
const LANGS = ['en', 'tr', 'fa', 'ar'];
const LOCALE = { en: 'en_US', tr: 'tr_TR', fa: 'fa_IR', ar: 'ar_AR' };

// ---------- Load the browser scripts into a sandbox ----------
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
const load = (rel) => vm.runInContext(
  readFileSync(path.join(ROOT, rel), 'utf8').replace(/typeof module !== 'undefined' && module\.exports/g, 'false'),
  sandbox, { filename: rel },
);
['js/terms-data.js', 'js/i18n/names.js', 'js/visuals-data.js', 'js/search.js', 'js/format.js',
  'js/diagram.js', 'js/views.js', 'js/i18n/tr.js', 'js/i18n/fa.js', 'js/i18n/ar.js'].forEach(load);

const { SW_DATA: data, SWViews: V, SW_I18N: i18n, SW_VISUALS: visuals } = sandbox;
const { esc } = sandbox.SWFormat;
const { normalize, SCORE } = sandbox.SWSearch;

function context(lang) {
  const byId = Object.fromEntries(data.terms.map((t) => [t.id, t]));
  const dependents = {};
  data.terms.forEach((t) => t.needs.forEach((n) => { dependents[n] = [...(dependents[n] || []), t]; }));
  const counts = {};
  data.terms.forEach((t) => { counts[t.topic] = (counts[t.topic] || 0) + 1; });
  return {
    terms: data.terms, topics: data.topics, byId, dependents, counts, SCORE, visuals, i18n, lang,
    topicsById: Object.fromEntries(data.topics.map((tp) => [tp.id, tp])),
    letters: new Set(data.terms.map((t) => normalize(t.name).charAt(0))),
    moreOpen: false, repo: 'https://github.com/mohammad007kh/semantic-web-dictionary',
  };
}

// ---------- URLs ----------
export const termPath = (lang, slug) => `${lang === 'en' ? '' : `${lang}/`}term/${slug}/`;
const topicPath = (id) => `topic/${id}/`;

/** Turns in-app hash links into real, crawlable paths (relative to <base>). */
function crawlableLinks(html, lang) {
  return html
    .replace(/href="#\/term\/([a-z0-9-]+)"/g, (_, slug) => `href="${termPath(lang, slug)}"`)
    .replace(/href="#\/topic\/(\d+)"/g, (_, id) => `href="${topicPath(id)}"`)
    .replace(/href="#\/about"/g, 'href="about/"')
    .replace(/href="#\/"/g, 'href="./"');
}

const snippet = (s, n) => {
  const plain = String(s).replace(/`/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > n ? `${plain.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : plain;
};

// ---------- Page template (from index.html) ----------
const TEMPLATE = readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
if (!BLOCK.test(TEMPLATE)) throw new Error('index.html is missing the <!-- seo:start --> block');

function page({ rel, url, title, description, lang, route, mainHtml, alternates, jsonLd, extraScript }) {
  const head = [
    '<!-- seo:start -->',
    `<base href="${rel}">`,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...(alternates || []).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`),
    '<meta property="og:type" content="article">',
    '<meta property="og:site_name" content="Semantic Web Dictionary">',
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LOCALE[lang]}">`,
    '<meta name="twitter:card" content="summary">',
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '',
    '<!-- seo:end -->',
  ].filter(Boolean).join('\n  ');
  return TEMPLATE
    .replace(BLOCK, head)
    .replace('<body>', `<body data-route="${esc(route)}"${lang !== 'en' ? ` data-lang="${lang}"` : ''} data-prerendered>`)
    .replace('<main id="main" tabindex="-1"></main>', `<main id="main" tabindex="-1">${mainHtml}</main>`)
    .replace('<script src="js/app.js"></script>', `${extraScript || ''}<script src="js/app.js"></script>`);
}

function write(relPath, html) {
  const file = path.join(ROOT, relPath, 'index.html');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf8');
}

// ---------- Build ----------
for (const dir of ['term', 'topic', 'about', ...LANGS.filter((l) => l !== 'en')]) {
  const p = path.join(ROOT, dir);
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

const urls = [];
const termSet = { '@type': 'DefinedTermSet', name: 'Semantic Web Dictionary', url: SITE };

for (const lang of LANGS) {
  const ctx = context(lang);
  for (const t of data.terms) {
    const tr = lang === 'en' ? null : i18n[lang][t.id];
    const localName = tr && tr.name ? tr.name : null;
    const meaning = tr ? tr.meaning : t.meaning;
    const rel = `${termPath(lang, t.slug).split('/').filter(Boolean).map(() => '..').join('/')}/`;
    const url = SITE + termPath(lang, t.slug);
    const alternates = [...LANGS.map((l) => ({ hreflang: l, href: SITE + termPath(l, t.slug) })),
      { hreflang: 'x-default', href: SITE + termPath('en', t.slug) }];
    const title = localName ? `${localName} (${t.name}) | Semantic Web Dictionary` : `${t.name} | Semantic Web Dictionary`;
    const jsonLd = {
      '@context': 'https://schema.org', '@type': 'DefinedTerm', name: t.name,
      ...(localName ? { alternateName: localName } : {}),
      description: snippet(meaning, 300), inLanguage: lang, url, inDefinedTermSet: termSet,
    };
    write(termPath(lang, t.slug), page({
      rel, url, title, lang, alternates, jsonLd,
      description: snippet(meaning, 155),
      route: `#/term/${t.slug}`,
      mainHtml: crawlableLinks(V.term(ctx, t), lang),
      extraScript: lang === 'en' ? '' : `<script src="js/i18n/${lang}.js"></script>\n  `,
    }));
    urls.push({ loc: url, alternates });
  }
}

const enCtx = context('en');
for (const tp of data.topics) {
  const url = SITE + topicPath(tp.id);
  write(topicPath(tp.id), page({
    rel: '../../', url, lang: 'en', title: `${tp.title} | Semantic Web Dictionary`,
    description: `${tp.blurb} ${enCtx.counts[tp.id]} terms, from the basics up.`,
    route: `#/topic/${tp.id}`, mainHtml: crawlableLinks(V.topic(enCtx, tp), 'en'),
  }));
  urls.push({ loc: url });
}

write('about', page({
  rel: '../', url: `${SITE}about/`, lang: 'en', title: 'About & privacy | Semantic Web Dictionary',
  description: 'Who made the Semantic Web Dictionary, what it stores in your browser (only your language and theme), licences and how to report a mistake.',
  route: '#/about', mainHtml: crawlableLinks(V.about(enCtx), 'en'),
}));
urls.push({ loc: `${SITE}about/` });
urls.unshift({ loc: SITE });

// ---------- sitemap.xml ----------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>${(u.alternates || []).map((a) => `
    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('')}
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

// Plain-text sitemap: one URL per line (accepted by Search Console as a fallback).
writeFileSync(path.join(ROOT, 'sitemap.txt'), `${urls.map((u) => u.loc).join('\n')}\n`, 'utf8');

writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`, 'utf8');

// ---------- llms.txt / llms-full.txt (https://llmstxt.org) ----------
const topicLines = data.topics.map((tp) => `- [${tp.title}](${SITE}${topicPath(tp.id)}): ${tp.blurb}`).join('\n');
writeFileSync(path.join(ROOT, 'llms.txt'), `# Semantic Web Dictionary

> A free dictionary of ${data.terms.length} Semantic Web terms (RDF, RDFS, OWL 2, SPARQL, SWRL, SQWRL, XML Schema, the OWL API, OWL-S). Each entry has a plain definition, a worked example, the terms to learn first, and the terms it leads to. Entries are available in English, Turkish, Persian and Arabic.

Terms are ordered so that each one depends only on earlier terms. Term pages live at ${SITE}term/<slug>/ (English), ${SITE}tr/term/<slug>/, ${SITE}fa/term/<slug>/ and ${SITE}ar/term/<slug>/. The English text is the reference version; the dictionary text is licensed CC BY 4.0.

## Full text

- [All entries in English, as Markdown](${SITE}llms-full.txt): every term with its meaning, example and prerequisites.

## Topics

${topicLines}

## Optional

- [About, privacy and licences](${SITE}about/)
- [Sitemap](${SITE}sitemap.xml)
- [Source code](https://github.com/mohammad007kh/semantic-web-dictionary)
`, 'utf8');

const byId = Object.fromEntries(data.terms.map((t) => [t.id, t]));
const full = data.topics.map((tp) => {
  const entries = data.terms.filter((t) => t.topic === tp.id).map((t) => [
    `### ${t.name}`,
    '',
    `URL: ${SITE}${termPath('en', t.slug)}`,
    '',
    `**Meaning:** ${t.meaning}`,
    t.example ? `\n**Example:** ${t.example}` : '',
    t.needs.length ? `\n**Learn first:** ${t.needs.map((n) => byId[n].name).join(', ')}` : '',
  ].join('\n')).join('\n\n');
  return `## ${tp.id}. ${tp.title}\n\n${tp.blurb}\n\n${entries}`;
}).join('\n\n');
writeFileSync(path.join(ROOT, 'llms-full.txt'), `# Semantic Web Dictionary: full text (English)

> ${data.terms.length} Semantic Web terms in learning order. Licence: CC BY 4.0 (Semantic Web Dictionary by Mohammad Khoddami, ${SITE}). The illustrative allergy example scenario is not covered by the licence.

${full}
`, 'utf8');

// ---------- 404.html (GitHub Pages serves it for unknown paths) ----------
writeFileSync(path.join(ROOT, '404.html'), page({
  rel: '/semantic-web-dictionary/', url: SITE, lang: 'en', title: 'Page not found | Semantic Web Dictionary',
  description: 'This page does not exist. Search the Semantic Web Dictionary instead.',
  route: '#/404', mainHtml: V.notFound(),
}).replace(/<link rel="canonical"[^>]*>\s*/, '').replace('<!-- seo:start -->', '<!-- seo:start -->\n  <meta name="robots" content="noindex">'), 'utf8');

console.log(`Built ${urls.length} indexable pages, sitemap.xml, sitemap.txt, robots.txt, llms.txt, llms-full.txt, 404.html`);
