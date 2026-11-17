# Keeping a work brain and a personal brain apart

**Rule: two brains, never one.** Same method, same skills, separate everything else — folder, git remote, git identity, agent account and configuration, integrations, tokens.

A single brain with `pro/` and `perso/` folders looks simpler, but one remote, one agent context and one search index then see both. That is how employer data ends up in a personal cloud account, and personal data on an employer's system you will lose access to.

> **Legal and compliance points are marked _check with your employer_.** This guide gives a safe default setup; it does not state what your contract, your employer's security policy or local law require. When in doubt, ask security / IT / legal / your manager **before** putting work information into an AI tool.

## 0. Before anything: check with your employer

- [ ] Which AI assistants are **approved** for work data, under which plan/account (enterprise or team plan with its data-retention and training terms)? — _check with your employer_
- [ ] Which **data classes** may go into an AI tool and into notes (public / internal / confidential / restricted, customer personal data, source code)? — _check with your employer_
- [ ] Where may work notes be **stored** (company git host, company drive, local only)? — _check with your employer_
- [ ] Are meeting recordings/transcripts allowed as input, and with what consent from participants? — _check with your employer_
- [ ] As a contractor/freelancer: does the client contract say anything about notes, tools, IP or data retention? — _check with your client_

Write the answers (not the policy itself) in the work brain's `AGENTS.md` under "Data I never put here".

## 1. Separate folder and separate remote

| | Personal brain | Work brain |
|---|---|---|
| Folder | `~/brain` (personal machine) | `~/work/brain` (work machine) |
| Remote | your personal git account, private | the **employer-approved** host (GitHub Enterprise, GitLab, Azure DevOps…), private, or a company drive / local only if that is the rule |
| Machine | personal devices | the work machine (ideally only there) |

- Never push the work brain to a personal GitHub/GitLab account, even private, even "just as a backup".
- Never clone the personal brain on the work machine (and vice versa if policy forbids it).
- This kit repo is the only thing that may exist on both sides, because it contains **no** employer, client or personal data. Keep it that way: never commit back into the kit anything that came from a real brain.

## 2. Git identity per folder

Use `includeIf` so every repo under `~/work/` commits with the work identity automatically, whatever the global default is.

`~/.gitconfig` on the work machine:

```ini
[user]
    name = <Your Name>
    email = <you>@company.example      # default on the work machine = work

[includeIf "gitdir:~/work/"]
    path = ~/.gitconfig-work
```

`~/.gitconfig-work`:

```ini
[user]
    name = <Your Name>
    email = <you>@company.example
# optional: signing key and credential helper approved by IT
```

On a personal machine that also hosts client repos, do the reverse (personal default, `includeIf "gitdir:~/work/"` → work identity). Check with `git -C ~/work/brain config user.email`. `setup.sh --git-email` also writes the identity into the brain's own `.git/config`.

Use separate SSH keys / credential helpers per host (`~/.ssh/config` `Host` entries) so a work push never authenticates with a personal key.

## 3. Separate agent configuration

Everything the agent needs is **project-level**, inside the brain:

- `AGENTS.md` (Claude Code, Codex and Copilot read it) — no `CLAUDE.md` next to it.
- `.claude/settings.json` (hooks) and `.claude/skills → .agents/skills` (skills).

Keep the **global** level neutral on the work machine:

- [ ] No personal global memory or rules: nothing personal in `~/.claude/CLAUDE.md`, `~/.agents/AGENTS.md`, `~/.codex/AGENTS.md`, Copilot custom instructions. If you need global rules at work, write generic ones (style, language) only.
- [ ] No brain skills installed globally (`~/.claude/skills`, `~/.agents/skills`): they would apply in every folder and point at the wrong brain. The kit skills locate the brain from their own folder, never from a global file.
- [ ] Use the **employer-approved account/plan** for the agent on the work brain (company SSO, enterprise/team seat), with its data terms. Never log the work machine into a personal AI subscription — _check with your employer_.
- [ ] If one machine must run both (e.g. a personal laptop that also does client work, when allowed): separate the agent configs:
  - Claude Code: `CLAUDE_CONFIG_DIR=~/.claude-work claude` for the work brain (separate login, settings, transcripts, memory); e.g. an alias `alias claude-work='CLAUDE_CONFIG_DIR=$HOME/.claude-work claude'`. The auto-done scripts honour `CLAUDE_CONFIG_DIR`.
  - Codex: `CODEX_HOME=~/.codex-work`.
  - Stronger: a separate OS user account or browser profile for work.
- [ ] Session transcripts are stored by the agent on disk (`~/.claude/projects/…`, `~/.codex/sessions/…`): they contain work content. Keep them on the work machine/profile only and out of any personal backup.

## 4. Separate integrations, MCP servers and tokens

- [ ] MCP servers and CLIs for the work brain (Jira, Confluence, Slack/Teams, mail, calendar, meeting recorder) are configured **in the work brain or work profile** (`.mcp.json` in the brain, or the work `CLAUDE_CONFIG_DIR`), with tokens issued by the employer, and only for tools approved for AI use — _check with your employer_.
- [ ] No personal MCP server (personal mail, personal calendar, personal notes, personal bots) in the work profile, and no work token in the personal one.
- [ ] Secrets never in the brain: `.env*` is gitignored; use the OS keychain or the company secret manager.
- [ ] Drafts only (ADR-0004): the agent never sends from the work mailbox or posts in work channels by itself.

## 5. No bridges

- [ ] No sync tool between the two brains (Syncthing, Dropbox/iCloud/OneDrive personal folders, rsync scripts, a shared Obsidian vault, a git submodule).
- [ ] No personal dashboard, automation server, chat bot or scheduled agent (on a personal server or account) connected to the work brain, its remote or its accounts.
- [ ] No personal cloud backup of the work machine's brain folder or agent transcripts.
- [ ] No forwarding of work mail/notifications to personal accounts to "feed" the personal brain.

## 6. What may cross, what never crosses

| May cross (both ways) | Never crosses |
|---|---|
| This kit: generic skills, scripts, templates, conventions | People: names, roles, 1:1 notes, performance, HR matters |
| Methods (PARA, ADRs, weekly review, 12 favourite problems) | Clients, partners, deals, prices, contracts |
| Generic, public knowledge you learnt (a public article, a book, a language feature) — rewritten in your own words | Code, architecture, internal docs, tickets, incidents, roadmaps |
| Improvements to a skill, **after** removing anything specific | Credentials, tokens, URLs of internal systems, IPs, account ids |
| | Meeting recordings, transcripts, screenshots of internal tools |

A useful test: *would I be comfortable if my employer read this personal file, and if a colleague read this work file?* If not, it is in the wrong brain.

Improving a skill at work and wanting it at home: rewrite the change generically in the kit (no names, no internal paths, no examples from the real brain), review the diff, then pull it on each side with `setup.sh --update-skills`. When in doubt, keep it on the work side only.

## 7. Offboarding

The work brain is a work product: it **stays with the employer** (or client) — _check with your employer / contract_ for who owns it and what to do.

- [ ] Before leaving: archive closed projects, write handover notes in the relevant `About.md`, push to the company remote; hand over or transfer the repo as agreed.
- [ ] Do not copy the work brain, its transcripts or exports to personal storage.
- [ ] Remove local clones, the work `CLAUDE_CONFIG_DIR`/`CODEX_HOME`, MCP tokens and SSH keys from any device that is not returned.
- [ ] What you keep is what you could always keep: the method, this kit, and public knowledge.

## Checklist (quick)

- [ ] Employer policy checked: AI tool, plan, data classes, storage.
- [ ] Work brain in `~/work/brain`, remote on the company host, private.
- [ ] `includeIf gitdir:~/work/` → work identity; separate SSH keys.
- [ ] Agent logged into the employer-approved account; no personal global memory/skills; `CLAUDE_CONFIG_DIR` / OS profile if the machine is shared.
- [ ] Work MCP/tokens only in the work profile; secrets never in git.
- [ ] No sync, no personal bot/dashboard/backup touching the work brain.
- [ ] Offboarding plan: the brain stays with the employer.

## En bref (FR)

Deux cerveaux, jamais un seul. Le cerveau pro vit sur la machine du travail, dans `~/work/brain`, poussé uniquement sur le git **approuvé par l'employeur** (jamais sur ton GitHub perso), avec l'identité git pro (`includeIf gitdir:~/work/`), le compte IA **fourni/approuvé par l'employeur**, sa propre config d'agent (`AGENTS.md` + `.claude/` dans le dépôt, `CLAUDE_CONFIG_DIR` séparé si la machine est partagée), ses propres MCP et jetons. Aucune synchro, aucun bot ni dashboard perso branché dessus. Seule la méthode circule (ce kit, les skills génériques) ; jamais les personnes, clients, code, tickets ou identifiants. Au départ, le cerveau pro reste chez l'employeur. Tous les points juridiques : **à vérifier avec ton employeur**.
