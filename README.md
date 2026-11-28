# Research Projects

A small English-only static site that shows students, from upper elementary to junior high school
(about 10–15 years old), **how to run a research project**, step by step. Each project uses a real
topic as a worked example; the first one is **heat waves**. The pages are written by AI under human
direction, after research on the web.

It is built on the same Astro template as [AI Discussions](https://github.com/kynd/ai-discussions):
semantic search and in-prose term links — with one addition: **every section of an article folds
open and closed**, so readers can go step by step.

Intended address: **https://www.kynd.info/research_projects/** (base path `/research_projects`),
published by the GitHub Pages workflow in `.github/workflows/deploy.yml` on every push to `main`.
GitHub Pages must be enabled for the repository with **Settings → Pages → Source: GitHub Actions**;
without it the workflow's build succeeds but the `configure-pages` step fails.

## Pages

Only the articles are published. There is no homepage: the site root redirects to the first
article in reading order (`src/pages/index.astro`), and the side index and search reach the rest.

- `src/content/articles/how-to-run-a-research-project.md` — the process in four steps: set a goal
  and make a question map (and research together); answer one question at a time (break it down,
  find helpful sources, follow up on Peter Stott and Eric Klinenberg, update the map); check what
  you found (compare sources, numbers that don't match, explain what you learned); write the report
  and share it.
- `src/content/articles/heat-waves-research-report.md` — the finished example report: what a heat
  wave is, what causes heat waves, what problems they cause, who studies them, how to stay safe,
  what we learned, and the sources.

The two pages are kept consistent: same goal, question map, people, and sources.

## Reference docs (not published)

- `docs/policy.md` — editorial policy: purpose, sources for young readers, accuracy, balance.
- `docs/style.md` — writing style: writing for young readers, page structure, tip boxes, source lists.
- `docs/changes.md` — log of substantial content changes, newest first.
- `CLAUDE.md` — working instructions for editing the site.

## Writing an article

Articles are Markdown in `src/content/articles/` with frontmatter `title`, `created`, `updated`,
optional `order` (reading order in the side index, lower first; the lowest is where the site root goes), `topics`, and `draft`. The first paragraph is the
summary shown in search results. See `docs/style.md` for the details.

At build time the rehype plugin `rehypeFoldSections` in `astro.config.mjs` turns:

- each `---`-separated section that starts with a `##` heading into a collapsible block, and
- each `###` heading inside it into a nested collapsible step.

The first block (the summary) always stays open. Article pages have "Open all / Close all".

People, events, and keywords listed in `src/data/index-terms.mjs` are linked automatically in the
prose; clicking one runs a semantic search.

## Layout

Like kynd.info/writing: no header bar. Floating controls (index toggle, search, font switch) sit
over the page, and a collapsible side index lists every article in reading order with its sections
as anchors (open by default on wide screens, remembered per visitor). The index and folding scripts
are inline, so they work even if the search model's CDN is slow or blocked.

## Commands

```bash
npm install
npm run reindex   # regenerate public/search-index.json (downloads the model from huggingface.co)
npm run dev
npm run build     # reindex + static build into dist/
```
