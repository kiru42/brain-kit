# ADR-0006: Raw sources, the `ingest` skill and a weekly `lint`

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
Articles, docs and transcripts worth keeping end up scattered or lost in chat, and nothing checks the brain's structure.

## Decision
1. `resources/sources/` holds raw sources, untouched once filed (`YYYY-MM-DD-<slug>.md`, frontmatter `title, author, kind, url, ingested, status, pages`), listed in `resources/sources/INDEX.md`, which is also the ingestion log.
2. The `ingest` skill files the source, tells the takeaways and folds them into the existing pages they inform.
3. The `lint` skill runs before the weekly review: `scripts/lint.mjs` (read-only) checks broken links, index drift, stale projects, sources not ingested, orphans, PARA fields and folder/type mismatches; the agent adds what a script cannot see. It reports and proposes; the user decides. Only `INDEX.md` drift is fixed automatically.

## Alternatives rejected
- Vector search: a brain of a few hundred files is well served by `INDEX.md`.

## Consequences
Material classified above what the brain may hold (see `AGENTS.md`) is linked, never filed.
