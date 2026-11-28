# CLAUDE.md — Research Projects

An English-only static Astro site that teaches students (upper elementary to junior high school)
how to run a research project, using real topics as worked examples (first: heat waves).
Deployed at `www.kynd.info/research_projects/` (base `/research_projects`) by
`.github/workflows/deploy.yml` on every push to `main` (requires Settings → Pages → Source:
GitHub Actions; without it the `configure-pages` step fails). Built on the template of
[`kynd/ai-discussions`](https://github.com/kynd/ai-discussions) (semantic search, in-prose term
links) with collapsible sections and a side index like kynd.info/writing. See `README.md`.

## How pages change

Pages grow out of a conversation with the user:

1. The user asks for content or gives feedback (often pasting a revised text to use as is).
2. Research on the web before writing new facts; check names, dates and numbers against more than
   one source, and link sources.
3. Update the pages. When the user pastes text, use it as given (their links to `…#` are just the
   site's auto term links — leave them as plain text; the linker adds them).
4. Keep the example report consistent with the how-to page (same questions, people, sources).
5. Log substantial changes in `docs/changes.md` (newest first).
6. Build (`npx astro build`), commit, and push. End the reply with links to the changed pages:
   `https://www.kynd.info/research_projects/articles/<slug>/` and the GitHub source
   `https://github.com/kynd/research_projects/blob/<branch>/src/content/articles/<slug>.md`.

## Rules for pages

- **English only.** No Japanese paragraphs or headings; plain English titles.
- **Audience.** Readers are about 10–15 years old; write so a 5th grader can read it alone. Follow "Writing for young readers" in
  `docs/style.md`: everyday words, new words explained on first use, short sentences, concrete
  examples, an encouraging tone ("Let's …"), and answer each heading in its first sentences
  (see "Answer the heading"). Keep paragraphs short; the user's simplified
  how-to page is the model for length and tone.
- **Format.** Frontmatter `title`, `created`, `updated` (bump on real content edits), optional
  `order` (reading order in the side index, lower first), `topics`, `draft`.
  The first paragraph is the summary (used in search results).
- **Collapsible structure.** Sections are separated by `---` and start with a `##` heading; steps
  inside them start with `###`. At build time `rehypeFoldSections` (in `astro.config.mjs`) turns
  them into nested collapsible blocks; the summary stays open. Numbered headings (*Step 1*,
  *Question A*) are fine. The side index lists each article's `##` sections as anchors.
- **Sources for kids.** Prefer sources a student can read: government science agencies (NOAA,
  NASA, Met Office, Japan Meteorological Agency, Ministry of the Environment), science magazines
  for young readers (Science News Explores), encyclopedias, universities, research groups.
  Summarize; never quote at length. List sources in `<aside class="resources">` blocks (label
  "Sources we used") with a one-line summary each. Markdown does not work inside these HTML
  blocks — use `<em>` / `<strong>`.
- **Tip boxes:** `<aside class="note">` with a `<p class="note-title">` (e.g. ⏰ Check your progress).
- **Index terms.** Capture new people, events and keywords in `src/data/index-terms.mjs`; they
  feed the in-prose term links (click → semantic search). There are no index pages.
- **No homepage.** The site root redirects to the article with the lowest `order` (the how-to
  page); the side index and search reach the rest. No AI note or disclaimer anywhere on the site.
- **Reference docs are not published:** `docs/policy.md`, `docs/style.md`, `docs/changes.md`.

## Design

Same visual language as kynd.info/writing and AI Discussions: white background, `#343434` text,
`rgb(49,113,222)` links, Lora ↔ Sora font toggle, thin 1px borders, no header bar (floating
controls), collapsible side index. Keep the folding and side-index scripts inline (`is:inline`)
so they work even if the search model's CDN is slow.

## Commands

```bash
npm install
npm run reindex   # regenerate public/search-index.json (downloads the model from huggingface.co)
npm run dev
npm run build     # reindex + static build into dist/
```

In cloud sessions huggingface.co may be blocked: verify with `npx astro build` (stub
`public/*.json` as `[]` / `{}`, don't commit them); the Pages workflow builds the real index.
