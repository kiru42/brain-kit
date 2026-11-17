#!/usr/bin/env bash
# Set up an agent-maintained PARA brain from template/ (brain-kit).
#
#   bash scripts/setup.sh <target-dir> [--remote <git-url>] [--git-name "<name>"] [--git-email <email>] [--update-skills]
#
# - First run: copies template/ into <target-dir> (dates stamped), git init, first commit.
# - Every run (idempotent): links .claude/skills -> ../.agents/skills, enables the commit-msg
#   hook (core.hooksPath), sets pull.rebase/autoStash, sets the local git identity when given,
#   adds or updates the `origin` remote when given. Existing brain files are never overwritten.
# - --update-skills: refresh .agents/skills/ and .agents/hooks/ from the kit (your notes untouched).
#
# The remote must be a host your employer approves for this data (see docs/separation-pro-perso.md).
set -euo pipefail

KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATE="$KIT/template"
TARGET="" REMOTE="" GIT_NAME="" GIT_EMAIL="" UPDATE_SKILLS=0

usage() { sed -n '2,13p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }
while [ $# -gt 0 ]; do
  case "$1" in
    --remote) REMOTE="${2:?--remote needs a URL}"; shift 2 ;;
    --git-name) GIT_NAME="${2:?}"; shift 2 ;;
    --git-email) GIT_EMAIL="${2:?}"; shift 2 ;;
    --update-skills) UPDATE_SKILLS=1; shift ;;
    -h|--help) usage 0 ;;
    -*) echo "Unknown option: $1" >&2; usage 1 ;;
    *) [ -z "$TARGET" ] && TARGET="$1" || { echo "One target only" >&2; exit 1; }; shift ;;
  esac
done
[ -n "$TARGET" ] || usage 1
command -v git >/dev/null || { echo "git is required" >&2; exit 1; }

case "$TARGET" in "$KIT"|"$KIT"/*) echo "Refusing: target is inside the kit repo ($KIT)" >&2; exit 1 ;; esac
mkdir -p "$TARGET"
TARGET="$(cd "$TARGET" && pwd)"

today="$(date +%Y-%m-%d)"
due="$(date -d '+90 days' +%Y-%m-%d 2>/dev/null || date -v+90d +%Y-%m-%d)"

# 1. Copy the template once. A folder that already holds AGENTS.md is an existing brain: keep it.
if [ -f "$TARGET/AGENTS.md" ]; then
  echo "• Existing brain found in $TARGET: files kept as they are."
else
  if [ -n "$(ls -A "$TARGET" 2>/dev/null)" ]; then
    echo "Refusing: $TARGET is not empty and has no AGENTS.md (not a brain)." >&2; exit 1
  fi
  cp -R "$TEMPLATE"/. "$TARGET"/
  # Stamp the placeholders dates (portable: no sed -i).
  find "$TARGET" -name '*.md' -not -path '*/.agents/*' -print0 | while IFS= read -r -d '' f; do
    if grep -q '__TODAY__\|__DUE__' "$f"; then
      sed -e "s/__TODAY__/$today/g" -e "s/__DUE__/$due/g" "$f" > "$f.tmp" && mv "$f.tmp" "$f"
    fi
  done
  echo "• Template copied to $TARGET (dates stamped $today, example due $due)."
fi

# 2. Optional refresh of the skills and hook from the kit.
if [ "$UPDATE_SKILLS" = 1 ]; then
  mkdir -p "$TARGET/.agents"
  rm -rf "$TARGET/.agents/skills" "$TARGET/.agents/hooks"
  cp -R "$TEMPLATE/.agents/skills" "$TEMPLATE/.agents/hooks" "$TARGET/.agents/"
  echo "• Skills and hooks refreshed from the kit."
fi

cd "$TARGET"

# 3. Git repository.
[ -d .git ] || { git init -q -b main 2>/dev/null || { git init -q && git symbolic-ref HEAD refs/heads/main; }; echo "• git init"; }
git config core.hooksPath .agents/hooks
git config pull.rebase true
git config rebase.autoStash true
[ -n "$GIT_NAME" ] && git config user.name "$GIT_NAME"
[ -n "$GIT_EMAIL" ] && git config user.email "$GIT_EMAIL"

# 4. Claude Code reads skills from .claude/skills: one relative link to the single source.
mkdir -p .claude
if [ -L .claude/skills ] || [ ! -e .claude/skills ]; then
  ln -sfn ../.agents/skills .claude/skills
else
  echo "Warning: .claude/skills is a real folder; move its content to .agents/skills and re-run." >&2
fi

# 5. Remote (optional).
if [ -n "$REMOTE" ]; then
  if git remote get-url origin >/dev/null 2>&1; then git remote set-url origin "$REMOTE"; else git remote add origin "$REMOTE"; fi
  echo "• origin = $REMOTE"
fi

# 6. First commit (only when the repository has none).
if ! git rev-parse -q --verify HEAD >/dev/null; then
  if [ -z "$(git config user.email || true)" ]; then
    echo "• No git identity for this folder: commit skipped. Set it (see docs/separation-pro-perso.md) and run:"
    echo "    git -C \"$TARGET\" add -A && git -C \"$TARGET\" commit -m 'done: second-brain: initial setup from brain-kit'"
  else
    git add -A
    git commit -q -m "done: second-brain: initial setup from brain-kit"
    echo "• First commit: $(git log -1 --format='%h %s (%an <%ae>)')"
  fi
fi

echo
echo "Brain ready in $TARGET"
echo "  identity : $(git config user.name || echo '?') <$(git config user.email || echo '?')>"
echo "  hooksPath: $(git config core.hooksPath)   skills link: $(readlink .claude/skills)"
echo "  remote   : $(git remote get-url origin 2>/dev/null || echo 'none')"
command -v node >/dev/null && echo "  lint     : node .agents/skills/lint/scripts/lint.mjs ." || echo "  (install Node.js 18+ to run the lint and auto-done scripts)"
echo "Next: fill AGENTS.md placeholders, then 'cd \"$TARGET\" && claude'."
