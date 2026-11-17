# brain-kit

A template and a guide to set up a **second brain maintained by an AI coding agent** (Claude Code, Codex, GitHub Copilot) — and to run a **work brain fully separate from a personal one**.

The brain is a plain folder of Markdown files under git. The agent reads it at the start of every session, writes to it at the end, and keeps it tidy. You talk; it files.

- **PARA layout** — `projects/` (outcome + date), `areas/` (standards kept forever), `resources/` (reference, ideas, journal, raw sources), `archives/` (done). The folder *is* the type.
- **One `About.md` per project or area** — status, what it is, key links, current state, and `## Decisions` with the reason behind each.
- **`Roadmap.md` todos with inline fields** — `- [ ] Write the cutover plan [goal:: G-1] [due:: 2026-12-15] [est:: 2h]`, readable by any Dataview-style viewer. No inbox.
- **ADRs** — every decision about the system itself is an Architecture Decision Record, never rewritten, only superseded.
- **Skills** — `/done`, `/dream`, `ingest`, `lint`, `/cleanup`, `/create-project`, `projects`, `meeting-to-actions` live *inside* the brain (`.agents/skills/`), not globally.
- **Git as history** — one commit per change, `done: <project>: <what>`. Every change is one `git revert` away.

## Principles

1. **The brain is the single source of truth.** Chat is ephemeral; anything worth keeping lands in a file. One fact, one place.
2. **Agents write drafts, never send.** No message, ticket comment, PR comment or post goes out on your behalf without your explicit OK.
3. **ADRs are never rewritten, only amended** by a new ADR that supersedes them.
4. **One commit per change**, `done: <project>: <what changed>`, enforced by a `commit-msg` hook.
5. **`INDEX.md` first** — the agent opens only the files a task needs.
6. **Two brains, never one.** Work and personal brains share a method, never content. → [docs/separation-pro-perso.md](docs/separation-pro-perso.md)

## What's in this repo

| Path | What |
|---|---|
| `template/` | An empty, ready-to-copy brain: `AGENTS.md` with placeholders, `INDEX.md`, PARA folders with one fictitious work example each, `areas/second-brain/` (conventions + 7 starter ADRs), skills, hook, Claude Code settings. |
| `scripts/setup.sh` | Copies the template to a folder, `git init`, links skills, installs the hook, optional remote. Idempotent. |
| `docs/separation-pro-perso.md` | How to keep a work brain and a personal brain apart (git, identity, agent config, accounts, MCP, offboarding). |
| `docs/daily-use.md` | Daily routine with the agent, weekly review checklist, 30-minute setup checklist (EN + FR). |

This repo holds **no employer or client data** and must never receive any. The work brain you create from it lives elsewhere.

## Setup on a work machine (step by step)

> Before step 1: read the employer's policy on AI tools and data classification, and confirm which AI assistant, plan and git host you may use for work notes. If unclear, ask (security / IT / your manager). Everything below assumes the answer is yes.

1. **Prerequisites**: git, Node.js 18+ (lint and auto-done scripts), Python 3 (optional, cleanup page), the **employer-approved** agent CLI (e.g. Claude Code logged into the company account/plan).
2. **Get the kit** (it contains no personal or work data): clone it or download it as a ZIP onto the work machine. If personal GitHub access from the work machine is not allowed, download the ZIP from a personal device and transfer only the kit, or retype what you need.
3. **Create the remote** for the work brain on the employer's git host (GitHub Enterprise / GitLab / Azure DevOps / Bitbucket) as a **private** repo in your own namespace or the one IT designates. Never on a personal account.
4. **Set the git identity per folder** (work email for `~/work/`), see [separation § 2](docs/separation-pro-perso.md#2-git-identity-per-folder).
5. **Run the setup**:

   ```bash
   bash brain-kit/scripts/setup.sh ~/work/brain \
     --remote git@git.company.example:<you>/brain.git \
     --git-name "<Your Name>" --git-email <you>@company.example
   ```

6. **Fill `AGENTS.md`**: replace every `<placeholder>` (name, role, company, team, tools, what you never store). Keep it under ~120 lines.
7. **Open the agent inside the brain**: `cd ~/work/brain && claude` (project-level `AGENTS.md`, `.claude/settings.json` and skills load from there). Ask: *"Read AGENTS.md and INDEX.md, then interview me to create my current projects and areas."*
8. **Replace the examples**: archive or delete `projects/q3-migration`, `areas/team-leadership` if they don't fit; write `resources/reference/Goals.md` and draft the 12 favourite problems.
9. **Push**: `git push -u origin main`.
10. **Optional automation**: hooks in `.claude/settings.json` already pull on session start and save + push on stop. The background `/done` / `/dream` (`auto-done.mjs`) launches the agent CLI in the background — enable it only if the employer's AI terms allow it: `node .agents/skills/done/scripts/auto-done.mjs schedule`, then `... status`.

Check: `node .agents/skills/lint/scripts/lint.mjs .` reports 0 findings.

## Updating the skills later

```bash
git -C brain-kit pull
bash brain-kit/scripts/setup.sh ~/work/brain --update-skills   # refreshes .agents/skills and .agents/hooks only
cd ~/work/brain && git add -A && git commit -m "done: second-brain: update skills from brain-kit"
```

## Démarrage rapide (FR)

Un « second cerveau » = un dossier Markdown versionné que ton agent (Claude Code, Codex, Copilot) lit et tient à jour : PARA, un `About.md` par projet/domaine, des todos dans `Roadmap.md`, des ADR pour les décisions, des skills locaux, git comme historique.

1. Vérifie la politique de ton employeur (outils IA autorisés, classification des données, hébergement git).
2. Crée un dépôt **privé** sur le git de l'entreprise — jamais sur ton GitHub perso.
3. Configure une identité git par dossier (`includeIf`, voir `docs/separation-pro-perso.md`).
4. `bash brain-kit/scripts/setup.sh ~/work/brain --remote <url-entreprise> --git-name "…" --git-email <mail-pro>`
5. Remplis les `<placeholders>` d'`AGENTS.md`, puis `cd ~/work/brain && claude` et demande-lui de t'interviewer pour créer tes projets.

Deux cerveaux, jamais un seul : seule la méthode circule entre pro et perso, jamais le contenu.
