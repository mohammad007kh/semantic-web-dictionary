// Checks the generated static site: pages, sitemap, robots, llms files.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const data = require('./load-data.js');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://mohammad007kh.github.io/semantic-web-dictionary/';
const LANGS = ['en', 'tr', 'fa', 'ar'];
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const termPath = (lang, slug) => `${lang === 'en' ? '' : `${lang}/`}term/${slug}/`;

test('every term has a pre-rendered page in every language', () => {
  for (const lang of LANGS) {
    for (const t of data.terms) {
      assert.ok(fs.existsSync(path.join(ROOT, termPath(lang, t.slug), 'index.html')), `${lang} ${t.slug}`);
    }
  }
});

test('term pages carry canonical, hreflang, base, route and content', () => {
  const t = data.terms.find((x) => x.slug === 'ontology');
  for (const lang of LANGS) {
    const html = read(`${termPath(lang, t.slug)}index.html`);
    assert.ok(html.includes(`<link rel="canonical" href="${SITE}${termPath(lang, t.slug)}">`), `${lang} canonical`);
    for (const l of [...LANGS, 'x-default']) assert.ok(html.includes(`hreflang="${l}"`), `${lang} hreflang ${l}`);
    assert.match(html, /<base href="(\.\.\/)+">/);
    assert.ok(html.includes('data-route="#/term/ontology"'));
    assert.ok(html.includes('class="entry-title"'));
    assert.ok(html.includes('"@type":"DefinedTerm"'));
    if (lang !== 'en') {
      assert.ok(html.includes(`data-lang="${lang}"`));
      assert.ok(html.includes(`lang="${lang}"`));
      assert.ok(html.includes(`js/i18n/${lang}.js`));
    }
  }
});

test('Persian and Arabic pages mark their content right-to-left', () => {
  for (const lang of ['fa', 'ar']) {
    const html = read(`${termPath(lang, 'inference')}index.html`);
    assert.match(html, new RegExp(`class="entry-body" lang="${lang}" dir="rtl"`));
  }
});

test('pre-rendered pages use crawlable links, not hash routes, for terms and topics', () => {
  const html = read(`${termPath('fa', 'inference')}index.html`);
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.ok(!/href="#\/term\//.test(main));
  assert.ok(!/href="#\/topic\//.test(main));
  assert.ok(main.includes('href="fa/term/knowledge/"'));
});

test('sitemap lists the home page, all term pages, topics and about', () => {
  const xml = read('sitemap.xml');
  const locs = xml.match(/<loc>[^<]+<\/loc>/g);
  assert.equal(locs.length, 1 + data.terms.length * LANGS.length + data.topics.length + 1);
  assert.ok(xml.includes(`<loc>${SITE}</loc>`));
  assert.ok(xml.includes(`<loc>${SITE}fa/term/ontology/</loc>`));
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.equal(new Set(locs).size, locs.length, 'no duplicate URLs');
});

test('robots.txt points to the sitemap', () => {
  assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}sitemap.xml`));
});

test('llms.txt follows the llmstxt.org shape and llms-full.txt has every term', () => {
  const llms = read('llms.txt');
  assert.match(llms, /^# Semantic Web Dictionary\n\n> /);
  assert.ok(llms.includes('## Topics'));
  const full = read('llms-full.txt');
  for (const t of data.terms) assert.ok(full.includes(`### ${t.name}\n`), t.name);
});

test('404 page is not indexable', () => {
  assert.ok(read('404.html').includes('<meta name="robots" content="noindex">'));
});
