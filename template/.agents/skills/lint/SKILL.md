---
name: lint
description: Weekly health check of the brain (structure, gaps, questions) before the weekly review. Use when the user says /lint, "check the brain", "vérifie le brain", or before the weekly review.
---

The lint finds what makes the brain wrong or hard to use; `dream` already merges duplicates and contradictions daily, so do not redo that (ADR-0006). It **reports and proposes**; the user decides at the weekly review.

1. **Mechanical pass.** `node .agents/skills/lint/scripts/lint.mjs .` (read-only). It checks broken links, `INDEX.md` drift against the `About.md` frontmatter, active projects untouched for 21+ days, past-dated next steps, sources not ingested, orphan reference pages and sources, open todos in paused/done projects, PARA fields missing (`type`, project `outcome`/`due`, area `standard`), a folder whose `type` does not match its top folder (ADR-0002), areas with no commit for 21+ days, reference pages without `distill` or with an unknown favourite-problem number (ADR-0002).
2. **Safe fix, stated.** If `INDEX.md` drifts, rebuild the rows from each `About.md` frontmatter (`status`, `updated`, title, first description line), keep the Projects / Areas / Resources grouping and the `paused` marker, commit `done: second-brain: refresh INDEX.md` and push. Nothing else is fixed automatically.
3. **Judgement pass** (read only what the findings and the last week's commits point to: `git log --since="8 days ago" --name-only --format=%s`):
   - claims in an `About.md` that a newer page, ADR or source contradicts and `dream` missed;
   - a concept, person or tool mentioned in 3+ files without a page or a fiche;
   - a source in `resources/sources/` whose takeaways never reached a page;
   - 2–3 questions worth asking or sources worth finding, tied to the current goals (`resources/reference/Goals.md`) and the area standards.
4. **Report in the user's language**, chat-friendly, under 25 lines: a one-line verdict, then sections only when non-empty — « Fixed » (what was fixed), « To decide at the weekly review » (each item with a proposed action), « Questions / sources to dig ». Long lists: the top 5 plus a count. Never invent a finding; "rien à signaler" is a valid report.
