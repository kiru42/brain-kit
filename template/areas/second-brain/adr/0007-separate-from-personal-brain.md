# ADR-0007: This work brain is separate from any personal brain

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
The same person may run a personal brain and a work brain with the same method and the same agents. Mixing them leaks employer data into personal accounts (and the reverse), breaks data-classification rules, and makes offboarding impossible.

## Decision
- This brain holds work for <Company> only, in its own folder, with its own git remote on a host <Company> approves, its own git identity, its own agent configuration and accounts.
- No personal content comes in; nothing from here goes to personal tools, accounts, repositories, sync services or agents.
- Only generic methods and skills cross between brains — never people, clients, code, tickets, documents or credentials.
- The brain stays with <Company> when the engagement ends.

## Alternatives rejected
- One brain with `pro/` and `perso/` folders: one remote, one agent context and one search index see both.

## Consequences
Skills and settings are project-level (this folder), never global. See the kit guide `docs/separation-pro-perso.md`.
