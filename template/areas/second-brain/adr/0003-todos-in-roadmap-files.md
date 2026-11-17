# ADR-0003: Todos live in `Roadmap.md` files, with inline fields; no inbox

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
Tasks spread across chat, notes and trackers get lost, and an inbox becomes a second backlog nobody triages.

## Decision
A todo is one checkbox line in the `Roadmap.md` of the project or area it serves, with optional inline fields `[key:: value]` (`goal`, `due`, `plan`, `est`, `prio`, `every`, `repeat`, `link`, `meta`, `done`) and an optional description in the indented lines under it. Steering work carries `[meta:: true]` instead of a goal. There is no inbox: when no folder fits, the agent asks which one. Full syntax in `Conventions.md`.

## Alternatives rejected
- An inbox file: grows untriaged.
- Tasks only in the company tracker: personal work steps (prepare a 1:1, read an RFC) do not belong there; the brain links the tracker instead of copying it.

## Consequences
Any viewer that reads Dataview fields can show the todos; agents keep the fields and the description when rewriting a line.
