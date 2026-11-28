---
title: Writing Style
intro: How we write the pages — from the overall voice down to headings, tip boxes, and source lists. Like the policy, this is a living document.
---

## Writing for young readers

Write for a 5th grader (about 10–11 years old). The site is for upper elementary to junior high school, but if a 5th grader can read a page on their own, older readers can too. The how-to page, simplified by the user to short, direct paragraphs, is the model for length and tone.

- **Everyday words.** Say *check*, not *verify*; *find out*, not *determine*.
- **Explain new words the first time.** Do it in the same sentence or the next one: "When high air pressure stays in one place, air sinks, gets squeezed, and warms up, a little like air in a bicycle pump."
- **Short sentences, one idea each.** Start with the subject. Break a long sentence in two rather than joining it with dashes.
- **Short paragraphs.** Usually two to five sentences, each making one point.
- **Concrete examples.** A bicycle pump, a black T-shirt in the sun, a parking lot at noon — not abstract ideas.
- **5th-grade words.** If a 5th grader wouldn't use a word, find a simpler one or explain it. Say *target*, not *objective*; *how far you've come*, not *progress toward completion*.
- **Numbers with units and a source.** "41.8°C in Isesaki, Japan, in 2025", with the source listed, not "a very high temperature."

---

## An encouraging voice

Speak to the reader as a fellow explorer. Invite them in with *Let's …* ("Let's make a map of big questions", "Let's check what we found"), and cheer them on. Treat surprises, sources that disagree, and questions with no answer as discoveries, not failures: "That's OK — write down the question and keep it on your map."

Be friendly without talking down. Readers are curious and capable; we show them how real researchers work, in words they know.

---

## Show the process, not just the result

The how-to page teaches by doing. Each step shows what we did with the heat-wave project: the question we picked, the sources we found, what they said, and what new questions came up. Then it says how the reader can do the same with their own topic.

Keep the example report consistent with the how-to page: the same goal, the same four big questions, the same people (Peter Stott and Eric Klinenberg), and the same sources.

---

## Answer the heading

If a heading asks a question or promises a reason, answer it right away, in the first sentence or two. Don't circle around it with background first.

For example, *Why you need a goal* must say why: a goal is a clear target. It tells you what "done" looks like, so you can check how far you've come and what is left. Then show it with the example ("Can we explain what a heat wave is? Yes? Then that part is done."). Other reasons, like not getting lost, come after.

A quick test: read only the heading and the first two sentences. Did they answer the heading? If not, rewrite.

---

## Accuracy in plain words

Plain writing must still be correct. When a fact is debated or uncertain, say so simply: "Scientists are still studying this", "Sources give different numbers because they count in different ways." Name who said something when it matters ("The Met Office says…"). Don't overstate: write "climate change made the 2003 heat wave more likely", not "climate change caused it", when that is what the research says.

---

## Page structure

- **Summary first.** The first paragraph, with no heading, says what the page is about. It is used in search results.
- **Sections.** Separate sections with `---`. Each starts with a `##` heading. Steps inside a section start with `###`. At build time these become collapsible blocks; the summary stays open.
- **Numbered headings are fine.** *Step 1: Let's set a goal and make a question map*, *Question A: Which kinds of science study heat waves?* — they help a young reader follow along.
- **Headings say what is inside.** Plain and descriptive: *Compare more than one source*, *A lid of high pressure*. No clever images or label prefixes.
- **Frontmatter.** `title`, `created`, `updated` (bump on real content edits), optional `order` (reading order in the side index, lower first), `topics`, `draft`.

---

## Tip boxes and source lists

**Tip boxes** highlight one piece of advice the reader should act on:

```html
<aside class="note">
<p class="note-title"><span class="note-icon" aria-hidden="true">⏰</span> Check your progress</p>
<p>…</p>
</aside>
```

**Source lists** go in a resources box. On the how-to page the label is "Sources we used"; in the example report, the Sources section has one box per question, labelled with the question.

```html
<aside class="resources">
<p class="resources-label">Sources we used</p>
<ul>
<li><a href="…">Title (Publisher)</a> — One line saying what it explains.</li>
</ul>
</aside>
```

Markdown does not work inside these HTML blocks, so use `<em>` and `<strong>`. Say when a source is not in English ("in Japanese").

---

## Links between pages

The how-to page may point to its worked example ("Our finished example"), because that helps a reader see where the steps lead. Otherwise, avoid sentences whose only job is to send the reader elsewhere. Terms in `src/data/index-terms.mjs` become links automatically; don't add those links by hand, and leave `…#` term links in pasted text as plain text.

---

## Emphasis

Use emphasis sparingly — if everything stands out, nothing does.

- **Bold** marks the few key words a reader should catch, such as the label at the start of a list item. Never bold whole sentences.
- *Italics* mark a new term on first use (*urban heat island*), the titles of books and pages, and words in other languages (*mōshobi*).

---

## Names, dates, and punctuation

- Give a person's full name and what they do on first mention ("Peter Stott, a climate scientist at the UK's Met Office"), then the surname.
- Write years as "2003", decades as "1990s", ranges with an en dash ("1995–2003"), and temperatures with the degree sign and unit ("40°C").
- Use the Oxford comma. Use dashes sparingly, set off with spaces ( — ).
- Exclamation points are fine in moderation, to share excitement ("share it with others!"), but not in every paragraph.

---

## What we avoid

- Hard words where an everyday one works, and terms left unexplained.
- Long, winding sentences and walls of text.
- Hype and drama ("the deadliest disaster ever", "scientists are terrified").
- Scary or graphic descriptions of illness and death.
- Phrases that sound good but say nothing. If a sentence can't answer "what does this actually tell the reader?", rewrite it plainly.
- Copying from sources. Summarize in your own words — the same thing we ask readers to do.
