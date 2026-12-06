# etalii.adp.ide.akmeon.site

[![Build](https://github.com/etalii-adp/etalii.adp.ide.akmeon.site/actions/workflows/build.yml/badge.svg?branch=develop)](https://github.com/etalii-adp/etalii.adp.ide.akmeon.site/actions/workflows/build.yml?query=branch%3Adevelop)

The website of Akmeon at [akmeon.net](https://akmeon.net): the documentation of ADP's tools and languages, built from [etalii.adp.ide.akmeon](https://github.com/etalii-adp/etalii.adp.ide.akmeon) and published on GitHub Pages. No page of the site lives here.

| Address | Page |
| --- | --- |
| `/` | the start page |
| `/docs/` | the documentation, with the research articles |
| `/tools/` | the tool catalogue |
| `/<language>/` | the reference of each specification and definition language |
| `/<language>/schema/<version>/<file>` | the JSON Schema of each language version |
| any other | the site's not-found page |
| `/version.json` | which commits of the two repositories the site was built from |

## How it is published

The Publish workflow (`.github/workflows/publish.yml`) checks out this repository and `develop` of etalii.adp.ide.akmeon, builds the site there with `npm ci`, `npm run build` and `npm run check:links`, puts the publication together with `node assemble.mjs`, and deploys it to GitHub Pages. It runs on every change to `develop` here, by hand, and every 15 minutes, when it publishes only if akmeon's `develop` moved since the last publication. A run that fails publishes nothing, and the site stays as it was. The page checks of the site run on every pull request of etalii.adp.ide.akmeon, before its change can reach `develop`.

`assemble.mjs` refuses to publish when a page the site must answer is missing. To try it, clone etalii.adp.ide.akmeon into `akmeon/` here, run `npm ci` and `npm run build` in it, then `node assemble.mjs`; the publication is in `site/`.

The site is specified by etalii.adp's spec [`104-akmeon-website`](https://github.com/etalii-adp/etalii.adp/tree/develop/specs/104-akmeon-website).
