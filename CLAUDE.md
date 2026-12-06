# etalii.adp.ide.akmeon.site

The website of Akmeon at akmeon.net: the documentation of ADP's tools and languages, built from `develop` of [etalii.adp.ide.akmeon](https://github.com/etalii-adp/etalii.adp.ide.akmeon) and published on GitHub Pages by `.github/workflows/publish.yml`. Every ADP tool is a diagram, a designer or an editor; these words mean what [ADP terminology](https://github.com/etalii-adp/etalii.adp/blob/develop/docs/terminology.md) says they mean, which is their single source.

No page of the site lives here: a change to a page goes to etalii.adp.ide.akmeon, and arrives on akmeon.net within 15 minutes of its merge. `README.md` says what each address serves and how a publication is made.

## How work is done here: spec-driven development (GitHub Spec Kit)

Every change starts as a specification, written in [etalii.adp](https://github.com/etalii-adp/etalii.adp) rather than here: this repository has no Spec Kit setup of its own. A feature is `specs/NNN-feature-name/` in etalii.adp, specified, planned and split into tasks with etalii.adp's Spec Kit skills as its `CLAUDE.md` describes; its tasks name files here as `etalii.adp.ide.akmeon.site/...`, and the code arrives here in a pull request of its own. That pull request's description links the feature's folder in etalii.adp and names the etalii.adp commit its tasks were taken from, and the tasks are ticked in etalii.adp only once it is merged. The website is specified by spec `104-akmeon-website`.

This repository's principles, which every plan for it is checked against, are in etalii.adp's [`.specify/memory/repositories/etalii.adp.ide.akmeon.site.md`](https://github.com/etalii-adp/etalii.adp/blob/develop/.specify/memory/repositories/etalii.adp.ide.akmeon.site.md).

Specs say *what* and *why*; plans say *how*. Do not put implementation choices in a spec.

## Branches and delivery

- `develop` is the integration branch, and what is on it is published.
- Feature work happens on its own branch named `features/<name>`, in its own worktree; a Spec Kit feature's branch is named as etalii.adp's Spec Kit named it, `features/<number>-<name>`. The one exception is `claude/<name>`, which Claude's cloud sessions are handed by their harness.
- A feature branch is never merged locally into `develop`. When its work is done, push the branch from the worktree it was built in to `origin` and open a pull request into `develop`; nothing reaches `develop` except through a pull request.
- Pull requests are merged with a merge commit, never a squash or a rebase, and only once every check of the Build workflow has passed.
- When the pull request is merged or closed, delete the branch locally and on `origin`, and remove the worktree.

## Conventions

- End commit messages written by an agent with a `Co-Authored-By:` trailer naming the model.
- When writing markdown files do not split lines to ensure a maximum line length is honored.
