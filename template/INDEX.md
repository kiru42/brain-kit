# Brain Index

Entry point for any agent working in this brain. Read this first, then open **only** the files the task needs. Do not load the whole tree.

- Conventions and profile: `AGENTS.md`; full syntax: `areas/second-brain/Conventions.md`; system decisions: `areas/second-brain/adr/README.md`.
- PARA layout (ADR-0002): `projects/` (outcome + due), `areas/` (standard kept forever), `resources/` (reference, ideas, journal, sources), `archives/` (done or dropped). One level per item, no hubs.
- Status values: `active`, `paused`, `done`, followed by the PARA type.
- Reference: `resources/reference/Goals.md`, `resources/reference/12 Favorite Problems.md`, `resources/reference/Intermediate Packets.md`; raw sources: `resources/sources/INDEX.md`; ideas: `resources/ideas/Ideas.md`.

Updated: __TODAY__.

## Projects (outcome + due)

| Path | Status | Updated | What |
|---|---|---|---|
| `projects/q3-migration/` | active · project | __TODAY__ | Example: move the billing services off the legacy cluster. |

## Areas (standard kept forever)

| Path | Status | Updated | What |
|---|---|---|---|
| `areas/team-leadership/` | active · area | __TODAY__ | Example: run the team — 1:1s, rituals, hiring, growth. |
| `areas/second-brain/` | active · area | __TODAY__ | This brain itself: conventions, ADRs, weekly review. |

## Resources

| Path | Status | Updated | What |
|---|---|---|---|

## Archives (done, read-only)

| Path | Status | Updated | What |
|---|---|---|---|
| `archives/legacy-ci-cleanup/` | done · project | __TODAY__ | Example of a closed project with its `## Outcome`. |

## How to use this index

Rebuild the rows from each `About.md` frontmatter (`status`, `type`, `updated`, title, first line) after any project is added, paused, renamed or archived — never hand-edit row by row. Keep `paused` visible so no agent resumes parked work by accident.
