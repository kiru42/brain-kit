# <Your name>'s work brain

Work command center for <Your name>, <Role> at <Company>, maintained by AI coding agents (Claude Code, Codex, Copilot). Everything is organised with **PARA** (ADR-0002). This file is the single guide every agent reads; never create a `CLAUDE.md` next to it.

**This is a work brain.** It holds <Company> work only and is never mixed with a personal brain (ADR-0007): no personal content comes in, nothing from here goes out to personal tools, accounts or repositories.

## <Your name>

- Role: <Role> at <Company>, team <Team>. Time zone: <Time zone>.
- Tech level and stack: <e.g. developer — TypeScript, Java, Kubernetes>.
- Tools every day: <e.g. Outlook, Teams, Jira, Confluence, GitHub Enterprise>. Only the tools approved for AI use by <Company> may be connected to an agent (MCP servers, CLIs).
- Never without asking: send a message on my behalf, comment on a ticket or PR, publish anything, delete data, change shared infrastructure, share information outside the team. Research, analysis, organisation, drafts and reversible edits inside this folder are allowed (ADR-0004).
- Data I never put here: <e.g. customer personal data, credentials, data classified above "internal" — check the <Company> policy>.

## Working with me

- Reply language: <e.g. French in chat, English in files>. Length: short, lead with the answer.
- Every file in this folder is written in English (verbatim quotes keep their language).

## Layout (PARA, ADR-0002)

- `INDEX.md`: **start here for any task** — one table of every project, area and resource (path, status · type, last update, one line). Open only the files a task needs; never load the whole tree.
- `projects/<slug>/`: work with an outcome and a date (`type: project`): a migration, a launch, an RFC.
- `areas/<slug>/`: responsibilities kept to a standard, no end date (`type: area`): team leadership, on-call, a service you own, hiring.
- `resources/`: consulted, never actionable — `reference/` (evergreen notes, `Goals.md`, `12 Favorite Problems.md`), `ideas/`, `journal/` (`YYYY-MM-DD.md`, written by `/done`), `sources/` (raw sources kept untouched, ADR-0006).
- `archives/<slug>/`: done or dropped work, read-only.
- `.agents/skills/`: the brain skills (`.claude/skills` is a link to it). `.agents/hooks/`: the `commit-msg` hook. `.tmp/`: scratch, ignored by git.

Nothing else at the root. One level per item: no hubs, no nesting. Never create an empty folder.

## Projects and areas

Each folder has an `About.md` (status, what it is, key links, current state, `## Decisions` with the reason for each) and, when there are open tasks, a `Roadmap.md`. Status: `active`, `paused`, `done`; a `done` folder moves to `archives/`. Full syntax: `areas/second-brain/Conventions.md` — **read it before writing a todo or a frontmatter**.

### What to record (work)

- **Teams and stakeholders**: who owns what, who decides, preferred channel — in the `About.md` of the project or area concerned, work facts only.
- **Decisions**: one line `- <date> <decision>, because <why>` in the `About.md`; a decision about how this brain works is an ADR.
- **1:1 notes**: `areas/team-leadership/files/1-1-<first-name>.md` — topics, agreed actions, follow-ups. Nothing about health or private life; write only what you would show that person.
- **Incidents**: a project folder per significant incident (`projects/incident-<date>-<slug>/`) with timeline, impact, actions; the postmortem itself lives in the <Company> tool of record, linked from `About.md`.
- **Tickets and PRs**: link them, do not copy them. The brain says why and what's next; the tracker stays the source for the ticket itself.

## Hygiene

- A todo lives in the `Roadmap.md` of its project or area — there is no inbox (ADR-0003). When none fits, ask which one. An idea not started goes to `resources/ideas/`.
- One fact, one place. Update an existing file before creating a new one.
- A decision about the system itself (a convention, a tool, an integration, an automation rule, the layout) is an ADR in `areas/second-brain/adr/`. Never edit an accepted ADR: write a superseding one (ADR-0001).
- Commit every change at once: `done: <project>: <what changed>`; `project: create <name>` for a creation; `dream: …` for a dream (ADR-0005). The `commit-msg` hook enforces it.
- No status dumps, no `final-v2.md`. Fold the useful result into `About.md`, delete the rest. Archive rather than delete.

## Skills

The brain skills live in `.agents/skills/`, only for this folder (never installed globally).

- `/create-project`: short interview, then the folder with `About.md` and `Roadmap.md`.
- `projects`: load, list or archive a project ("load project X").
- `/done`: end of session — updates `About.md` (with reasons), `Roadmap.md`, the journal, commits. Can run on its own in the background.
- `/dream`: consolidates the whole brain since the last dream (duplicates, stale facts, relative dates).
- `ingest`: a link or document to keep → `resources/sources/`, takeaways folded into the pages it informs.
- `lint`: weekly health check before the weekly review; it reports, I decide.
- `meeting-to-actions`: a meeting becomes decisions, todos and follow-up drafts, never sent.
- `/cleanup`: proposes what to archive, merge or move.
