# Semantic Web Dictionary

**Open it:** https://mohammad007kh.github.io/semantic-web-dictionary/

## Why this exists

While I was learning the Semantic Web, people kept asking me what each term meant. *What is a blank node again? What's the difference between `some` and `only`? Why does domain/range "infer" instead of "constrain"?* It was the same handful of questions, over and over, every week.

Honestly, I got tired of explaining the same things. So I put everything I had written down into something simple: a dictionary you can open, type a word into, and get the answer. Now when someone asks, I send them a link.

## What you get

Type a word and you get:

- **Meaning**: a plain definition.
- **Example**: a worked example, and for 210 of the 258 terms a diagram as well. RDF statements are drawn as small graphs (statements a reasoner or rule derives are dashed and labelled "inferred"), class hierarchies as trees, disjointness and subclasses as circles, processes as numbered steps, contrasts as tables, and code laid out on several lines.
- **Learn first**: the terms you need to understand before this one.
- **Leads to**: the terms that build on it.
- **Four languages**: read the answers in English, Türkçe, فارسی or العربية. You search in English (or by the term's Turkish, Persian or Arabic name) and only the results change language. Persian and Arabic run right to left, while code, identifiers and formulas stay left to right so they stay readable. Technical names such as `rdfs:subClassOf`, `OWL` or `Product and (Contain some (Triggers some Allergy))` are never translated.

There are 258 terms in 13 topics. They are ordered so that every term only depends on the ones before it, so you can read it like a short course or just look things up.

Search is forgiving. It understands abbreviations (`OWA`), short forms (`some`, `subClassOf`), different spacing, small typos (`ontolgy`), and Turkish, Persian and Arabic spellings (dotless ı, ي/ی, ك/ک, diacritics).

### Keyboard

| Key | Action |
| --- | --- |
| `/` | Jump to the search box |
| `Enter` | Open the top result |
| `↓` | Move into the results |
| `Esc` | Clear the search, or close the theme menu |

## How it works

The whole site is static files on GitHub Pages. There is no server, no database, no framework and no build step for the app itself. Plain HTML, CSS and JavaScript run in the browser.

**The app.** `index.html` loads the dictionary data and a few small scripts. Navigation uses hash routes (`#/term/ontology`, `#/search/owa`), so moving around never reloads the page. Search runs locally in the browser over all 258 terms. It is fast enough to update the results on every keystroke.

**Languages.** The English data is always loaded. The Turkish, Persian and Arabic texts (about 70–90 KB each) are separate files that load only when someone picks that language. A small index of translated term names is always loaded so that native-script searches work. Results are wrapped in an element with the right `lang` and `dir`. Inside Persian and Arabic text, every run of Latin text (identifiers, code, IRIs) is wrapped in `<bdi dir="ltr">` so brackets and punctuation keep the right order.

**Diagrams.** Each diagram is a small JSON spec (graph, tree, sets, flow, compare or code). `js/diagram.js` turns it into HTML and CSS. No images and no chart library are involved, so diagrams follow the theme, scale to phone width, and stay sharp.

**Pages for search engines.** Hash routes are great for the app, but Google treats everything after `#` as the same page. So `scripts/build-site.mjs` also writes a real page for every term in every language, 1,047 pages in total, for example:

- `/term/ontology/`
- `/tr/term/ontology/`
- `/fa/term/ontology/`
- `/ar/term/ontology/`
- plus topic pages and `/about/`

These pages are rendered with the same code the app uses, so they look identical. They contain the full text, so they work without JavaScript. Each one has its own title, description, canonical URL, `hreflang` links to the other three languages, and schema.org `DefinedTerm` data. Once the page loads, the app takes over and everything is interactive as usual.

**Theme.** Light, Dark or System (the default, which follows your device). The choice is applied before the first paint, so there is no flash of the wrong colours.

**Preferences.** Your result language, your theme and whether "Other matches" starts open are stored in `localStorage` under `sw-lang`, `sw-theme` and `sw-more-open`. They never leave your device. There are no cookies, so no consent banner is needed. You can clear them on the About page.

## The stack

| Part | What it uses |
| --- | --- |
| Hosting | GitHub Pages (static files from the `main` branch) |
| App | HTML, CSS and vanilla JavaScript (ES2020), no dependencies |
| Styling | Hand-written CSS with custom properties for light/dark themes, logical properties for right-to-left layout, and a responsive layout tested down to 320 px wide |
| Fonts | Self-hosted woff2 subsets under the SIL Open Font License: Inter (UI), Fraunces (headings), JetBrains Mono (code), Vazirmatn (Persian), Noto Naskh Arabic (Arabic) |
| Search | Own ranking: exact name, prefix, word prefix, substring, typo tolerance (Levenshtein), then meaning text |
| Tests | Node's built-in test runner (`node:test`), no packages |
| Site generator | `scripts/build-site.mjs` (Node), writes static pages, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` and `404.html` |

### Files

```
index.html             the app shell (also the template for generated pages)
css/styles.css         all styles, light/dark, right-to-left aware
fonts/                 self-hosted fonts + their licences (OFL-*.txt)
js/terms-data.js       English dictionary: topics and terms (generated)
js/i18n/names.js       Turkish/Persian/Arabic term names, for search
js/i18n/tr|fa|ar.js    full translations, loaded on demand
js/visuals-data.js     diagram specs (generated)
js/search.js           normalisation and ranking (pure, tested)
js/format.js           HTML escaping and bidi isolation (pure, tested)
js/diagram.js          diagram renderer (pure, tested)
js/prefs.js            browser-only preferences (pure, tested)
js/views.js            HTML for every page
js/app.js              routing, search box, language loading, theme
scripts/build-site.mjs generates the indexable pages, sitemap and llms files
term/ tr/ fa/ ar/      generated pages, one per term and language
topic/ about/          generated topic and about pages
sitemap.xml robots.txt llms.txt llms-full.txt 404.html   generated
tests/                 unit tests and checks on the generated site
```

### How the content was made

The English definitions are my own notes, written while studying. The Turkish, Persian and Arabic versions were machine-translated against a fixed terminology table. Then they were checked in two ways:

- An automated validator checks every entry: all identifiers and code survive exactly, the correct letters are used for each script (ی/ک for Persian, ي/ك for Arabic), and no entries or examples are missing.
- A second AI review checked each language for accuracy and terminology.

No native speaker has checked them yet, so corrections are very welcome. Diagram specs were generated the same way, and a validator rejects any label that is not taken from the term's own text.

## Run it locally

Open `index.html` in a browser, or serve the folder (the generated `/term/...` pages need a server):

```sh
npx serve .
# or
python -m http.server 8000
```

Run the tests (Node 18 or newer):

```sh
npm test
npm run coverage
```

After changing any data file, regenerate the static pages and sitemap:

```sh
node scripts/build-site.mjs
```

## Search engines and AI tools

- `sitemap.xml` lists all 1,047 pages, with `hreflang` alternates for each term.
- `robots.txt` allows everything and points to the sitemap. GitHub project sites live under a sub-path, and crawlers only read `robots.txt` at the domain root. So submit the sitemap in Google Search Console directly; don't rely on `robots.txt` for that.
- `llms.txt` (see [llmstxt.org](https://llmstxt.org)) gives AI tools a short map of the site, and `llms-full.txt` has the whole English dictionary as Markdown.

## Privacy

No cookies, no analytics, no ads and no third-party requests. The site is hosted on GitHub Pages, and GitHub logs visitor IP addresses for security; see the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Disclaimer

This is an independent student project. It is not affiliated with or endorsed by the W3C, Stanford University, any other university or any software vendor. Names such as W3C, OWL, Protégé and Java belong to their owners. The worked examples use a small, made-up allergy-checking scenario.

## Found a mistake?

[Open an issue](https://github.com/mohammad007kh/semantic-web-dictionary/issues) with the term, the language and what should change.

## Licences

- Code: [MIT](LICENSE)
- Dictionary text: [CC BY 4.0](LICENSE-content). The illustrative example scenario is excluded.
- Fonts: SIL Open Font License 1.1, see `fonts/OFL-*.txt`.

Made with lots of ♥ for Semantic Web lovers.
