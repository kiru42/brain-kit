# Brain conventions (full syntax)

The detailed syntax `AGENTS.md` points to. Read the section you need before writing a todo, routine, log or `About.md` frontmatter. Each rule cites the ADR that decided it.

## PARA (ADR-0002)

- **The folder is the type.** `projects/` holds only `type: project`, `areas/` only `type: area`, `resources/` only `type: resource` and note folders, `archives/` what is done or dropped. One level under the top folder, lowercase-with-dashes, no hubs. The lint checks it.
- **`About.md` frontmatter**:

  ```yaml
  ---
  status: active          # active | paused | done
  updated: YYYY-MM-DD
  type: project           # project | area | resource
  outcome: <what done looks like>   # project only
  due: YYYY-MM-DD         # project only (or YYYY-MM, YYYY-Qn)
  # standard: <level to keep, with goal IDs>   # area only
  ---
  ```

  `To fill` when the user has not said; the lint lists it.
- **Type changes move the folder**: a project that ends goes `projects/x → archives/x`; a project that becomes ongoing goes `projects/x → areas/x`.
- **Closing a project**: add `## Outcome` (result, what was learnt, packets produced), `status: done`, `git mv` to `archives/`, move its `INDEX.md` row, add reusable pieces to `resources/reference/Intermediate Packets.md`.
- **No inbox.** Every todo sits in a project or area `Roadmap.md`. An idea not started is a line in `resources/ideas/Ideas.md`.

## Todos (ADR-0003)

- One top-level checkbox line with optional inline fields (`[key:: value]`, the Obsidian Dataview syntax, so any viewer can read them):

  ```markdown
  - [ ] Text [goal:: G-1] [due:: 2026-11-30] [plan:: 2026-11-24] [est:: 1h30] [prio:: high]
  - [x] Text [goal:: G-1] [done:: 2026-11-20]
  ```

| Field | Meaning |
|---|---|
| `goal` | goal IDs it advances, from `resources/reference/Goals.md` (`G-1, G-3`) |
| `meta` | `true` for steering work (reviews, plans, brain upkeep) that serves every goal — never to dodge choosing a goal |
| `due` | deadline: `YYYY-MM-DD`, `YYYY-MM`, `YYYY-Qn` or `YYYY` |
| `plan` | the day you plan to do it (distinct from `due`); optional `slot:: morning\|afternoon\|evening` |
| `est` | time it takes: `45m`, `1h`, `1h30` |
| `prio` | `high` or `low` (none = normal) |
| `status` | `doing`, `waiting` (none = backlog) |
| `every` | makes it a routine: `day`, `weekdays`, `mon`, `mon,thu`, `3/week`, `2d` |
| `repeat` | on a dated todo: `daily`, `weekly`, `monthly`, `quarterly`, `yearly`, `14d` — ticking it adds the next occurrence |
| `link` | the one page the todo opens (ticket, doc), http(s) only |
| `short` | short display name (routines) |
| `done` | date it was ticked |

- **Description**: the indented non-checkbox lines right under a todo, before its subtasks — Markdown, no blank lines. Put details there instead of in the title, and keep them when rewriting the todo line.
- **Subtasks**: indented checkbox lines under a todo.
- **Routines**: `- [ ] Text [every:: mon]` is never ticked; each check-in is a line `- YYYY-MM-DD · <routine text>` in that folder's `Routine Log.md`.
- **Metric logs** (optional): a `<Name> Log.md` with frontmatter `goal`, `unit`, `target` and a `| YYYY-MM-DD | value |` table; append a row when the user gives a new value.
- Done todos older than 90 days may move to `<folder>/Done.md`.

## Goals and favourite problems

- `resources/reference/Goals.md`: the goals of the next 12 months, one row each with an ID (`G-1`, never reused), a measure and a date. Todos cite them with `[goal::]`; area standards cite them too.
- `resources/reference/12 Favorite Problems.md`: the capture filter. Reference pages carry `problems: N` in their frontmatter, idea lines `[problem:: N]`. Numbers never change once used.
- Reference pages carry `distill: 0-3` (0 raw, 1 key passages bold, 2 highlights, 3 own summary on top).

## Commits (ADR-0005)

`done: <project>: <what changed>` for every change, `project: create <name>` for a pure creation, `dream: …` for a dream. One change, one commit, pushed at once.
