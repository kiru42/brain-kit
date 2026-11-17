# ADR-0004: Agents draft messages, never send them

- Status: accepted
- Date: __TODAY__
- Supersedes: —

## Context
Agents can read mail, chat and meeting transcripts and write in the user's name. A wrong message to a colleague, customer or manager is not reversible; a wrong draft is.

## Decision
Agents create drafts (mail client drafts folder through an approved integration, or text in chat), never send. Sending, publishing, commenting on tickets or PRs, paying and deleting stay manual or approved per message. Drafts never contain secrets.

## Alternatives rejected
- Auto-send for "low-risk" recipients: the risk class is not reliably detectable.

## Consequences
The user reviews and sends. Agents may delete only drafts they created in the same session.
