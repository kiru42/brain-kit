---
name: ingest
description: File a raw source (article, gist, video transcript, PDF, meeting notes, thread) into resources/sources/ and fold what it teaches into the brain pages it informs. Use when the user shares a link or document to keep ("garde ça", "ajoute au brain", "ingère", "lis et range", "à quoi ça sert ?" followed by "garde-le"), or says /ingest.
---

Raw sources are immutable; the brain pages are where knowledge compounds (ADR-0006). Talk to the user in their language, write every file in English (the raw source stays in its own language).

1. **File it untouched.** Fetch the full text (raw Markdown when available, a transcript for a video, text extraction for a PDF). Write `resources/sources/YYYY-MM-DD-<slug>.md` (today, local date) with frontmatter `title, author, kind (article|paper|video|podcast|thread|book|meeting|doc), url, ingested: <today>, status: pending, pages:`, a comment line `<!-- Raw source, kept as fetched on <date>. Never edit below this line (ADR-0006). -->`, then the content as fetched. A binary over 2 MB stays in `.tmp/`; only its row and a text extract go in `resources/sources/`. Never paste secrets or private data of third parties. A copyrighted work from an unauthorised upload (a book PDF on a random repo) is not filed: write a source note with the metadata and why the text is not stored, then build the pages from the work's published content as known.
2. **Read and tell.** Give the user 3–5 takeaways in 5–8 lines and how it relates to their projects, goals or ADRs. When they are in the conversation and the source is long or opinionated, ask what to emphasise before writing (one question); in a batch run, go on.
3. **Fold it in.** Read `INDEX.md` first, then only the pages concerned. For each fact, method or claim worth keeping:
   - search the brain (two or three key words, in English and in the user's language) — when it is already written, add only the source link;
   - update the existing page that owns it: a project `About.md` (Key info / Decisions), a `resources/reference/<area>/` topic page, a project `files/` note;
   - create a topic page in `resources/reference/<area>/<Topic>.md` only when no page covers it; it opens with `Source: [<title>](../../../sources/<file>)`;
   - when the source contradicts a page, fix the page if the source is clearly newer or better, otherwise write both claims with their sources and flag it to the user;
   - work it implies goes to the project `Roadmap.md` as a todo (ADR-0003 syntax), never done silently. Expect 1–15 pages touched; zero is fine when nothing is new.
4. **Index it.** Set `status: ingested` and `pages:` in the source frontmatter; add a row at the top of the `resources/sources/INDEX.md` table: filed date, `[<Author> — <Title>](<file>)`, kind, links to the pages updated. Tag what you filed with the problems it serves (`resources/reference/12 Favorite Problems.md`, ADR-0002): `problems: N` in the frontmatter of the source and of any reference page you created, `[problem:: N]` at the end of a bookmark (after pin/goal/project) or idea line; 0–2 numbers, none when it clearly serves no problem.
5. **Commit.** `git add -A && git commit -m "done: <main project>: ingest <short title>"`, then `git pull --rebase --autostash -q && git push -q`.
6. **Reply** in 3–5 lines: what it is, the pages updated, any todo or contradiction raised.

Rules: one source per run unless the user batches; never edit a filed source (a newer version is a new file); an answer the user found valuable (analysis, comparison) may be filed the same way as a page — not as a source.
