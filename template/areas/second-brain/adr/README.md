# Architecture Decision Records — this brain

ADRs record *why* the brain works the way it does, so a later change (by you or an agent) does not silently break an earlier choice (ADR-0001).

- Project-level decisions stay as one line in that project's `About.md` `## Decisions`. An ADR is for a choice that shapes how the system works across projects.
- Never edit an accepted ADR's decision. Write a new ADR with `Supersedes: ADR-NNNN` and set the old one's status to `superseded by ADR-MMMM`.
- File name: `NNNN-short-title.md`, numbered in order. Copy [template.md](template.md).

## Index

| ADR | Title | Status | Date |
|---|---|---|---|
| [0001](0001-record-system-decisions-as-adrs.md) | Record system decisions as ADRs | accepted | __TODAY__ |
| [0002](0002-para-layout.md) | PARA layout, one `AGENTS.md`, `INDEX.md` entry point | accepted | __TODAY__ |
| [0003](0003-todos-in-roadmap-files.md) | Todos live in `Roadmap.md` files, with inline fields; no inbox | accepted | __TODAY__ |
| [0004](0004-agents-draft-never-send.md) | Agents draft messages, never send them | accepted | __TODAY__ |
| [0005](0005-one-commit-per-change.md) | One commit per change, `done:` prefix enforced by a hook | accepted | __TODAY__ |
| [0006](0006-sources-ingest-weekly-lint.md) | Raw sources, the `ingest` skill and a weekly `lint` | accepted | __TODAY__ |
| [0007](0007-separate-from-personal-brain.md) | This work brain is separate from any personal brain | accepted | __TODAY__ |
