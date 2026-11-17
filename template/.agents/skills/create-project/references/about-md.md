Skeleton for every project and area `About.md` (and `resources/identity`).

```markdown
---
status: active   # active | paused | done
updated: <today, YYYY-MM-DD>
type: project   # project | area | resource — must match the top folder (PARA, ADR-0002, ADR-0002)
outcome: <what done looks like>   # project only
due: <YYYY-MM-DD, YYYY-MM, YYYY-Qn or To fill>   # project only
# standard: <level to keep, with goal IDs>   # area only, instead of outcome/due
---

# <Name>

<One paragraph: what it is and the goal.>

## Key info
- Links, ids, accounts, paths

## Current state
- What is done, what is next (short)

## Decisions
- <YYYY-MM-DD> <what was decided>, because <why>
- <YYYY-MM-DD> Not <option>, because <why>
```

Something with no end (health, a blog cadence, a family follow-up) is an `area` with a `standard:`, not a project. Leave `## Decisions` out until there is a first decision with its reason; `/done` adds it.
