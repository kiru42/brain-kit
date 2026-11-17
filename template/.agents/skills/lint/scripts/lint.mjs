#!/usr/bin/env node
// Mechanical health check of the brain (ADR-0006). Read-only: prints a Markdown report, changes nothing.
// Usage: node .agents/skills/lint/scripts/lint.mjs [brainDir]
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const root = resolve(process.argv[2] ?? process.cwd());
const STALE_DAYS = 21;
// Local date of the machine; set BRAIN_TZ (e.g. "America/New_York") to force a time zone.
const today = new Date().toLocaleDateString("sv-SE", process.env.BRAIN_TZ ? { timeZone: process.env.BRAIN_TZ } : {});
const days = (d) => Math.round((Date.parse(today) - Date.parse(d)) / 86_400_000);

// Imported raw material and archives are history, not the living brain: no link checks there.
const SKIP = [/^\./, /^node_modules$/];
const QUIET = ["areas/second-brain/files/", "archives/", ".agents/", ".tmp/"];
// PARA (ADR-0002): the top folders that hold an About.md, and the type each one must carry.
const TOPS = { projects: "project", areas: "area", resources: "resource" };
const isAbout = (f) => /^(projects|areas|resources)\/[^/]+\/About\.md$/.test(f);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.some((r) => r.test(name))) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(relative(root, p));
  }
  return out;
}

const files = walk(root);
const md = files.filter((f) => f.endsWith(".md"));
const living = md.filter((f) => !QUIET.some((q) => f.startsWith(q)));
const read = (f) => readFileSync(join(root, f), "utf8");
const front = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const o = {};
  if (m) for (const l of m[1].split("\n")) {
    const kv = l.match(/^([\w-]+):\s*(.*)$/);
    if (kv) o[kv[1]] = kv[2].trim();
  }
  return o;
};

const sections = [];
const add = (title, rows, hint) => sections.push({ title, rows, hint });

// 1. Broken links: relative Markdown links and [[wikilinks]] in living files.
const byBase = new Map();
for (const f of md) {
  const base = f.split("/").pop().replace(/\.md$/, "").toLowerCase();
  if (!byBase.has(base)) byBase.set(base, []);
  byBase.get(base).push(f);
}
const inbound = new Map();
const broken = [];
for (const f of living) {
  const text = read(f).replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    let target = m[1].split("#")[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    try { target = decodeURIComponent(target); } catch { /* keep raw */ }
    const abs = relative(root, resolve(root, dirname(f), target));
    if (existsSync(join(root, abs))) inbound.set(abs, (inbound.get(abs) ?? 0) + 1);
    else broken.push(`\`${f}\` → \`${m[1]}\``);
  }
  for (const m of text.matchAll(/\[\[([^\]|#]+)/g)) {
    const hits = byBase.get(m[1].trim().split("/").pop().toLowerCase());
    if (hits) for (const h of hits) inbound.set(h, (inbound.get(h) ?? 0) + 1);
    else broken.push(`\`${f}\` → \`[[${m[1]}]]\``);
  }
  // Plain backtick paths count as references too (the brain mostly links that way).
  for (const m of read(f).matchAll(/`((?:projects|areas|resources|archives)\/[^`]+?)`/g)) {
    const p = m[1].replace(/\/$/, "");
    inbound.set(p, (inbound.get(p) ?? 0) + 1);
  }
}
add("Broken links", broken, "fix the path or drop the link");

// 2. INDEX.md drift: every project About.md listed, status/updated in step.
const index = read("INDEX.md");
const drift = [];
for (const f of md.filter(isAbout)) {
  const dir = dirname(f);
  const fm = front(read(f));
  const row = index.split("\n").find((l) => l.startsWith("|") && (l.includes(`\`${dir}/\``) || l.includes(`\`${dir}\``)));
  if (!row) { drift.push(`\`${dir}\` missing from INDEX.md`); continue; }
  if (fm.status && !row.toLowerCase().includes(fm.status)) drift.push(`\`${dir}\`: status ${fm.status} in About.md, not in INDEX.md`);
  if (fm.updated && !row.includes(fm.updated)) drift.push(`\`${dir}\`: updated ${fm.updated} in About.md, INDEX.md differs`);
}
add("INDEX.md drift", drift, "rebuild INDEX.md from the About.md frontmatter");

// 3. Active projects not updated for STALE_DAYS days.
const stale = [];
for (const f of md.filter(isAbout)) {
  const fm = front(read(f));
  if (fm.status === "active" && fm.updated && days(fm.updated) >= STALE_DAYS)
    stale.push(`\`${dirname(f)}\` — updated ${fm.updated} (${days(fm.updated)} d)`);
}
add(`Active projects untouched for ${STALE_DAYS}+ days`, stale, "still active? update Current state, or pause it");

// 4. Past-dated next steps still written as future in About.md.
const pastNext = [];
for (const f of living.filter((f) => f.endsWith("About.md"))) {
  for (const l of read(f).split("\n")) {
    // Only lines that announce future work: "Next: …", "- Next …", "Planned …".
    if (!/^\s*(?:[-*]\s*)?(?:\*\*)?(?:next|planned|to do)\b/i.test(l)) continue;
    if (l.match(/\b20\d\d-\d\d-\d\d\b/g)?.some((x) => days(x) > 7))
      pastNext.push(`\`${f}\`: ${l.trim().slice(0, 140)}`);
  }
}
add("Next steps dated more than 7 days ago", pastNext, "done, moved or dropped? say which");

// 5. Sources: every file in resources/sources/ listed in its INDEX.md and ingested.
const SRC = "resources/sources/";
const srcRows = [];
if (existsSync(join(root, SRC))) {
  const sIndex = existsSync(join(root, `${SRC}INDEX.md`)) ? read(`${SRC}INDEX.md`) : "";
  for (const f of files.filter((f) => f.startsWith(SRC) && f !== `${SRC}INDEX.md`)) {
    const name = f.slice(SRC.length);
    if (name.startsWith("assets/")) continue;
    if (!sIndex.includes(name)) srcRows.push(`\`${f}\` not in ${SRC}INDEX.md`);
    else if (f.endsWith(".md") && front(read(f)).status === "pending") srcRows.push(`\`${f}\` waiting for ingestion`);
  }
}
add("Sources not ingested", srcRows, "run the ingest skill on each");

// 6. Orphans: reference notes and sources nothing points to.
const orphans = living
  .filter((f) => (f.startsWith("resources/reference/") || f.startsWith(SRC)) && f !== `${SRC}INDEX.md`)
  .filter((f) => !inbound.get(f) && !inbound.get(dirname(f)) && !index.includes(f));
add("Orphan pages (no inbound link)", orphans.map((f) => `\`${f}\``), "link from the About.md or topic page it serves, or archive");

// 7. Open todos in paused or done projects.
const parked = [];
for (const f of md.filter((f) => /^(projects|areas|resources)\/[^/]+\/Roadmap\.md$/.test(f))) {
  const about = join(dirname(f), "About.md");
  const st = existsSync(join(root, about)) ? front(read(about)).status : undefined;
  if (st !== "paused" && st !== "done") continue;
  const open = read(f).split("\n").filter((l) => /^- \[ \]/.test(l) && !/\[every::/.test(l)).length;
  if (open) parked.push(`\`${dirname(f)}\` is ${st} with ${open} open todo(s)`);
}
add("Open todos in paused/done projects", parked, "drop, move or keep on purpose");

// 8. PARA fields (ADR-0002): type on every About.md, outcome + due on projects, standard on areas.
const para = [];
const areas = [];
for (const f of md.filter(isAbout)) {
  const fm = front(read(f));
  const dir = dirname(f);
  if (fm.status === "done") continue;
  const blank = (v) => !v || /^to fill$/i.test(v);
  if (!["project", "area", "resource"].includes(fm.type)) { para.push(`\`${dir}\`: type missing or invalid (${fm.type ?? "none"})`); continue; }
  if (fm.type === "project") for (const k of ["outcome", "due"]) if (blank(fm[k])) para.push(`\`${dir}\`: project without ${k}`);
  if (fm.type === "area") { if (blank(fm.standard)) para.push(`\`${dir}\`: area without standard`); else areas.push(dir); }
}
add("PARA fields missing (ADR-0002)", para, "ask the user for the outcome/due or the standard, or change the type");

// 8b. Folder vs type (ADR-0002): projects/ holds only type project, areas/ only area, resources/ only resource;
// one level, no hub, no About.md nested deeper or left in the old notes/ and sources/ folders.
const placed = [];
for (const f of md.filter((f) => f.endsWith("/About.md") && !f.startsWith("archives/") && !f.startsWith(".") && !f.includes("/files/"))) {
  const dir = dirname(f);
  const top = dir.split("/")[0];
  const want = TOPS[top];
  const type = front(read(f)).type ?? "none";
  if (!want || !isAbout(f)) placed.push(`\`${dir}\`: not one level under projects/, areas/ or resources/`);
  else if (type !== want) placed.push(`\`${dir}\`: type ${type} in ${top}/ (must be ${want})`);
}
add("Folder does not match its type (ADR-0002)", placed, "git mv the folder to the top folder of its type, or fix the type");

// 9. Areas with no commit for STALE_DAYS days: the standard is probably not being kept.
const idle = [];
for (const dir of areas) {
  let last = "";
  try { last = execFileSync("git", ["-C", root, "log", "-1", "--format=%cs", "--", dir], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { /* not a git checkout */ }
  if (last && days(last) >= STALE_DAYS) idle.push(`\`${dir}\` — last change ${last} (${days(last)} d)`);
}
add(`Areas idle for ${STALE_DAYS}+ days`, idle, "is the standard still kept? log it, lower it on purpose, or drop the area");

// 10. Reference pages: distill level and favourite-problem numbers.
const probFile = "resources/reference/12 Favorite Problems.md";
const probs = new Set(existsSync(join(root, probFile)) ? [...read(probFile).matchAll(/^\| (\d+) \|/gm)].map((m) => m[1]) : []);
const refRows = [];
for (const f of living.filter((f) => f.startsWith("resources/reference/"))) {
  const fm = front(read(f));
  if (!/^[0-3]$/.test(fm.distill ?? "")) refRows.push(`\`${f}\`: no distill level`);
  for (const n of (fm.problems ?? "").split(/[,\s]+/).filter(Boolean)) if (!probs.has(n)) refRows.push(`\`${f}\`: problem ${n} not in the list`);
}
for (const f of living) for (const m of read(f).replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "").matchAll(/\[problem:: ([^\]]+)\]/g))
  for (const n of m[1].split(/[,\s]+/).filter(Boolean)) if (!probs.has(n)) refRows.push(`\`${f}\`: [problem:: ${n}] not in the list`);
add("Reference pages: distill / problems", refRows, "set distill: 0-3; use a number from 12 Favorite Problems.md");

// Report.
const total = sections.reduce((n, s) => n + s.rows.length, 0);
console.log(`# Brain lint — ${today}\n`);
console.log(`${total} finding(s), ${living.length} living files checked.\n`);
for (const s of sections) {
  console.log(`## ${s.title} (${s.rows.length})`);
  if (!s.rows.length) console.log("- none");
  else {
    for (const r of s.rows.slice(0, 25)) console.log(`- ${r}`);
    if (s.rows.length > 25) console.log(`- … ${s.rows.length - 25} more`);
    console.log(`→ ${s.hint}`);
  }
  console.log("");
}
