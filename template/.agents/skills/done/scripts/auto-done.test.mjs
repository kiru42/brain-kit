// node --test .agents/skills/done/scripts/
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), "auto-done.mjs");
const sh = (cwd, ...args) => execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8" }).trim();
const ID = ["-c", "user.name=T", "-c", "user.email=t@example.com"];

function tmp() {
  return fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), "auto-done-"));
}

// A bare remote and one clone that looks like a brain.
function brainWithRemote() {
  const root = tmp();
  const remote = path.join(root, "remote.git");
  execFileSync("git", ["init", "-q", "--bare", "-b", "main", remote]);
  const a = path.join(root, "a");
  execFileSync("git", ["clone", "-q", remote, a]);
  fs.mkdirSync(path.join(a, ".agents/skills/done"), { recursive: true });
  fs.writeFileSync(path.join(a, ".agents/skills/done/SKILL.md"), "x\n");
  fs.writeFileSync(path.join(a, ".gitignore"), ".tmp/\n");
  sh(a, "add", "-A");
  sh(a, ...ID, "commit", "-qm", "done: init");
  sh(a, "push", "-q", "-u", "origin", "HEAD:main");
  return { root, remote, a };
}

function run(cwd, ...args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, AUTO_DONE: "", CLAUDE_PROJECT_DIR: "" },
  });
}

test("--help prints usage and does not sweep", () => {
  const { a } = brainWithRemote();
  const r = run(a, "--help", a);
  assert.match(r.stdout, /usage/i);
  assert.equal(fs.existsSync(path.join(a, ".tmp", "auto-done")), false);
});

test("an unknown mode does not sweep either", () => {
  const { a } = brainWithRemote();
  run(a, "wat", a);
  assert.equal(fs.existsSync(path.join(a, ".tmp", "auto-done")), false);
});

test("push rebases on the remote first when another machine pushed", () => {
  const { root, remote, a } = brainWithRemote();
  const b = path.join(root, "b");
  execFileSync("git", ["clone", "-q", remote, b]);
  fs.writeFileSync(path.join(b, "from-b.md"), "b\n");
  sh(b, "add", "-A");
  sh(b, ...ID, "commit", "-qm", "done: from b");
  sh(b, "push", "-q");

  fs.writeFileSync(path.join(a, "from-a.md"), "a\n");
  sh(a, "add", "-A");
  sh(a, ...ID, "commit", "-qm", "done: from a");

  run(a, "undo-dream", a); // no dream: only pushes
  const log = sh(remote, "log", "--format=%s", "main");
  assert.match(log, /from a/);
  assert.match(log, /from b/);
});

test("a rebase conflict is aborted, never left half-done", () => {
  const { root, remote, a } = brainWithRemote();
  const b = path.join(root, "b");
  execFileSync("git", ["clone", "-q", remote, b]);
  fs.writeFileSync(path.join(b, "same.md"), "b\n");
  sh(b, "add", "-A");
  sh(b, ...ID, "commit", "-qm", "done: b");
  sh(b, "push", "-q");

  fs.writeFileSync(path.join(a, "same.md"), "a\n");
  sh(a, "add", "-A");
  sh(a, ...ID, "commit", "-qm", "done: a");

  run(a, "undo-dream", a);
  assert.equal(fs.existsSync(path.join(a, ".git", "rebase-merge")), false);
  assert.equal(fs.existsSync(path.join(a, ".git", "rebase-apply")), false);
  assert.equal(sh(a, "log", "-1", "--format=%s"), "done: a");
});
