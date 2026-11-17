# ADR-0002: PARA layout, one `AGENTS.md`, `INDEX.md` entry point

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
Agents need to find the right file fast and to know what kind of work a folder holds. A flat `projects/` list mixing ongoing responsibilities and finite projects says nothing; walking the whole tree is slow and costly.

## Decision
1. Four top folders, each holding one type: `projects/` (`type: project`, `outcome:` + `due:`), `areas/` (`type: area`, `standard:`), `resources/` (`type: resource` and note folders), `archives/` (done or dropped). One level, no hubs, no nesting. A type change moves the folder.
2. Every project and area has an `About.md` (frontmatter `status`, `updated`, `type` + its PARA fields) and, when there are open tasks, a `Roadmap.md`.
3. `AGENTS.md` is the single instruction file for every agent; no `CLAUDE.md` next to it. Brain files are written in English.
4. `INDEX.md` is the first file any agent reads: one row per item, rebuilt from the `About.md` frontmatter, never hand-edited row by row.

## Alternatives rejected
- Frontmatter type only, folders unchanged: the folder keeps saying nothing.
- Hubs (`areas/team/x`): PARA has none; nesting hides items from the index.
- A `CLAUDE.md` next to `AGENTS.md`: two guides drift apart.

## Consequences
The lint checks folder vs type and index drift. Moving an item is a `git mv` plus a link fix.
