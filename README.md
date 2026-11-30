# Semantic Web Dictionary

A searchable, static dictionary of Semantic Web terms: RDF, RDFS, OWL, SPARQL, SWRL, SQWRL, the OWL API and more.

**Open it:** https://mohammad007kh.github.io/semantic-web-dictionary/

Type any word and get:

- a plain-language **meaning**
- a worked **example**
- **Learn first**: the terms you need to understand before this one
- **Leads to**: the terms that build on it

Search is forgiving. It handles abbreviations (`OWA`), short forms (`some`, `subClassOf`), different spacing and small typos (`ontolgy`). You can also browse by topic in learning order, or A–Z.

## Keyboard

| Key | Action |
| --- | --- |
| `/` | Jump to the search box |
| `Enter` | Open the top result |
| `↓` | Move into the results |
| `Esc` | Clear the search |

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

Run the tests (Node 18+):

```sh
npm test
npm run coverage
```

## Project layout

```
index.html          page shell
css/styles.css      styles (light and dark)
js/terms-data.js    the dictionary data (generated)
js/search.js        search and ranking (pure, unit-tested)
js/views.js         HTML rendering
js/app.js           routing, search box, theme
tests/              node:test suites
```

## Found a mistake?

Open an issue with the term name and what should change.
