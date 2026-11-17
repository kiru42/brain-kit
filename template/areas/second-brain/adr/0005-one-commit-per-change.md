# ADR-0005: One commit per change, `done:` prefix enforced by a hook

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
Git is the brain's history and undo. The automatic `/done` and `/dream` count commits whose message starts with `done` to decide when to consolidate; other prefixes are invisible to them.

## Decision
Every change is committed at once as `done: <project>: <what changed>`; `project: create <name>` for a pure creation; `dream: …` for dream commits. The `commit-msg` hook in `.agents/hooks/` prepends `done: ` to anything else (`git config core.hooksPath .agents/hooks` once per clone). No AI co-author trailers. Pull with rebase before pushing; never force-push.

## Alternatives rejected
- Free-form messages: break the dream counter and make the log unreadable.

## Consequences
`git log --oneline` reads as a changelog of the brain; any change is one `git revert` away.
