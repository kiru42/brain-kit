# ADR-0001: Record system decisions as ADRs

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
The brain changes often, frequently through an agent. Choices about how it works (a convention, a tool, an automation) end up scattered in chat history, so a later session undoes one without knowing its reason.

## Decision
A decision about the system itself — a convention, a tool, an integration, an automation's safety rule, the layout — is an ADR in `areas/second-brain/adr/`, listed in `README.md`. Before changing any of these, an agent reads the index and either complies or writes a superseding ADR. An accepted ADR is never rewritten: a new ADR carries `Supersedes: ADR-NNNN` and the old one's status becomes `superseded by ADR-MMMM` (the only edit allowed). Project-level decisions stay as one line in that project's `About.md` `## Decisions`.

## Alternatives rejected
- Only `## Decisions` lines: a one-liner loses the context and the rejected options, and system choices span several projects.
- Editing ADRs in place: the history of why the system changed disappears.

## Consequences
One more place to write, limited to cross-project choices. `AGENTS.md` points here.
