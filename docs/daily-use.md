# Daily use

Work **inside the brain folder** (`cd ~/work/brain && claude`), so the agent loads `AGENTS.md`, the skills and the hooks. Talk in your language; the agent writes files in English.

## Every day

| When | Say / do | What happens |
|---|---|---|
| Something to remember | "Note that the cutover window moved to the 12th, because ops freeze" | The fact goes in the right `About.md` (`## Decisions` with the reason). |
| A task appears | "Add a todo on q3-migration: review the rollback plan, due Friday" | A line in `Roadmap.md` with `[due::]` (real date) and the goal it serves. No inbox: if no folder fits, the agent asks. |
| Start of work on a topic | "Load project q3-migration" (`projects`) | Reads `About.md` + `Roadmap.md`, tells where it stands and the next step. |
| New piece of work | `/create-project` | Short interview → `projects/<slug>/` or `areas/<slug>/` with `About.md` and `Roadmap.md`. |
| After a meeting | Paste the notes/transcript + "process this meeting" (`meeting-to-actions`) | Decisions, your todos, a "Waiting on" list, follow-up **drafts** (never sent). |
| A link or doc worth keeping | "Ingest this: <url>" (`ingest`) | Raw text in `resources/sources/`, 3–5 takeaways, folded into the pages it informs. Only material you may store (see `AGENTS.md`). |
| End of a session | `/done` | `About.md`, `Roadmap.md`, journal updated, one commit `done: <project>: <what>`, pushed. Runs on its own ~20 min after a quiet conversation if you enabled the schedule. |

## Regularly

- **`/dream`** (auto ~once a day when enabled, or on demand): consolidates everything saved since the last dream — merges duplicates, fixes stale facts, turns "next Friday" into a date. `undo-dream` takes it back.
- **`/cleanup`** (monthly): proposes what to archive, merge or move; does only what you approve.
- **`lint`** (weekly, before the review): `node .agents/skills/lint/scripts/lint.mjs .` + the agent's judgement pass. Reports; you decide.

## Weekly review (pick a fixed weekday, e.g. Friday afternoon, ~45 min)

The routine lives in `areas/second-brain/Roadmap.md` (`[every:: fri] [meta:: true]`).

1. [ ] Run the lint; fix or decide each finding.
2. [ ] Empty your heads and other inboxes (mail flags, chat saved items, paper): each item → a todo in a `Roadmap.md`, a fact in an `About.md`, an idea in `resources/ideas/`, or the bin.
3. [ ] Walk `INDEX.md`: each **active project** — is Current state true? Is there a next step? Still active, or `paused`?
4. [ ] Each **area** — is the standard kept this week? If not: what's the smallest fix?
5. [ ] Todos: past `due`, todos without a `goal` (and not `meta`), `## Waiting on` items to chase (draft the chasers).
6. [ ] Look at next week's calendar: block time for the 3 most important todos (`[plan::]`).
7. [ ] Close what is finished (`## Outcome`, `status: done`, `/cleanup` archives it).
8. [ ] `/done` to commit the review.

Quarterly: review `Goals.md` and the 12 favourite problems; yearly: rewrite the goals.

## 30-minute setup checklist — work machine

| # | EN | FR | Min |
|---|---|---|---|
| 1 | Check the employer's AI policy: approved assistant + plan, data classes, where notes may be stored. | Vérifier la politique IA de l'employeur : assistant + offre approuvés, classes de données, stockage autorisé. | 5 |
| 2 | Install git, Node.js 18+, the approved agent CLI; log in with the **work** account. | Installer git, Node.js 18+, la CLI d'agent approuvée ; se connecter avec le compte **pro**. | 5 |
| 3 | Create a **private** repo on the company git host (never a personal account). | Créer un dépôt **privé** sur le git de l'entreprise (jamais un compte perso). | 2 |
| 4 | `~/.gitconfig`: `includeIf "gitdir:~/work/"` → work identity; work SSH key. | `~/.gitconfig` : `includeIf "gitdir:~/work/"` → identité pro ; clé SSH pro. | 3 |
| 5 | Get the kit (clone or ZIP) and run `bash brain-kit/scripts/setup.sh ~/work/brain --remote <url> --git-name "…" --git-email <work email>`. | Récupérer le kit (clone ou ZIP) et lancer `setup.sh` avec l'URL et l'identité pro. | 2 |
| 6 | Fill the `<placeholders>` in `AGENTS.md`, including "Data I never put here". | Remplir les `<placeholders>` d'`AGENTS.md`, dont « Data I never put here ». | 5 |
| 7 | Make sure no personal global rules/skills/memory exist (`~/.claude/CLAUDE.md`, `~/.claude/skills`, `~/.agents/`). | Vérifier qu'il n'y a aucune règle/skill/mémoire perso globale. | 2 |
| 8 | `cd ~/work/brain && claude` → "Interview me to create my current projects and areas"; archive the examples. | `cd ~/work/brain && claude` → « Interviewe-moi pour créer mes projets et domaines » ; archiver les exemples. | 5 |
| 9 | `node .agents/skills/lint/scripts/lint.mjs .` → 0 findings; `git push -u origin main`. | Lint à 0, puis `git push -u origin main`. | 1 |
| 10 | Put the weekly review in your calendar; optionally `auto-done.mjs schedule` if policy allows background agent runs. | Bloquer la revue hebdo dans l'agenda ; `auto-done.mjs schedule` seulement si la politique l'autorise. | — |

Windows: use Git Bash or WSL; enable symlinks (`git config --global core.symlinks true` + Developer Mode) or `.claude/skills` arrives as a text file.
