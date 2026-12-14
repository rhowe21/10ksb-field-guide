#!/usr/bin/env node
// Review loop for the 10KSB Field Guide content.
// Goes through every module and fails if one breaks a rule, then rebuilds llms.txt.
//   node scripts/check.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const window = {};
new Function("window", readFileSync(join(root, "js/data.js"), "utf8"))(window);
const G = window.GUIDE;

const problems = [];
const bad = (m, msg) => problems.push(`${m.num} ${m.title}: ${msg}`);
const words = t => t.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(w => w.length > 3);
const norm = t => words(t).join(" ");
const seen = new Map(); // normalized line -> where it first appeared

for (const m of G.modules) {
  // 1. Main lessons: 3 to 5, each short enough to read at a glance
  if (!m.lessons || m.lessons.length < 3 || m.lessons.length > 5) bad(m, `needs 3–5 main lessons, has ${m.lessons?.length ?? 0}`);
  (m.lessons || []).forEach(l => { if (l.length > 240) bad(m, `lesson too long (${l.length} chars): "${l.slice(0, 50)}…"`); });
  if (!m.bigIdea) bad(m, "no big idea");

  // 2. Quiz: at least 3 questions, well formed, and about this module
  if (m.quiz.length < 3) bad(m, `quiz has ${m.quiz.length} questions, needs at least 3`);
  const corpus = new Set(words([m.bigIdea, ...m.lessons, ...m.sections.flatMap(s => [s.h, ...s.points]), ...m.terms.flat()].join(" ")));
  const positions = new Set();
  m.quiz.forEach((q, i) => {
    const tag = `quiz ${i + 1}`;
    if (q.a.length !== 4) bad(m, `${tag} needs 4 options`);
    if (!(q.c >= 0 && q.c < q.a.length)) bad(m, `${tag} has no valid answer`);
    if (new Set(q.a).size !== q.a.length) bad(m, `${tag} repeats an option`);
    if (!q.why) bad(m, `${tag} has no explanation`);
    // "Which is NOT…" questions are covered when the other three options are the module's material
    const isNot = /\bNOT\b/.test(q.q);
    const answer = words(isNot ? q.a.filter((_, k) => k !== q.c).join(" ") : q.a[q.c] || "");
    const hits = answer.filter(w => corpus.has(w)).length;
    if (answer.length && hits / answer.length < 0.5) bad(m, `${tag} answer "${q.a[q.c]}" isn't covered by this module's lessons or detail`);
    positions.add(q.c);
  });
  if (m.quiz.length >= 3 && positions.size < 2) bad(m, "every correct answer is in the same position");

  // 3. No redundancy: the same line shouldn't appear twice anywhere in the guide
  const lines = [...m.lessons.map(t => ["lesson", t]), ...m.sections.flatMap(s => s.points.map(t => [s.h, t]))];
  for (const [where, t] of lines) {
    const k = norm(t);
    if (k.length < 20) continue;
    if (seen.has(k)) bad(m, `repeats a line from ${seen.get(k)}: "${t.slice(0, 60)}…"`);
    else seen.set(k, `${m.title} (${where})`);
  }
  m.sections.forEach(s => { if (!s.points.length) bad(m, `empty section "${s.h}"`); });

  // 4. Every module gives the reader something to do
  if (!m.apply.length) bad(m, "no apply prompt");
  if (!m.terms.length) bad(m, "no flashcards");
  m.tools.forEach(t => { if (!G.tools[t]) bad(m, `unknown tool "${t}"`); });
}
for (const [id, t] of Object.entries(G.tools)) {
  if (!t.how) problems.push(`tool ${id}: no "how to use it" line`);
  if (!G.modules.some(m => m.tools.includes(id))) problems.push(`tool ${id}: not attached to any module`);
}

if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ` + problems.join("\n- "));
  process.exit(1);
}

// llms.txt: the curriculum as plain text, for pasting into or fetching from an AI assistant
const out = [
  "# 10KSB Field Guide",
  "",
  "> Unofficial study guide to the 10,000 Small Businesses curriculum, written from one scholar's class notes (Spring 2024). Not affiliated with or endorsed by Goldman Sachs, Babson College or the program. Not legal, tax or financial advice.",
  "",
  "Interactive version with quizzes, calculators and an AI check-in: https://robhowe.io/10ksb/",
  ""
];
for (const m of G.modules) {
  out.push(`## ${m.kind}: ${m.title}`, "", m.bigIdea, "", "Main lessons:");
  m.lessons.forEach(l => out.push(`- ${l}`));
  m.sections.forEach(s => { out.push("", `${s.h}:`); s.points.forEach(p => out.push(`- ${p}`)); });
  out.push("", "Questions to apply it:");
  m.apply.forEach(a => out.push(`- ${a.q}`));
  out.push("", "Terms:");
  m.terms.forEach(t => out.push(`- ${t[0]}: ${t[1]}`));
  out.push("");
}
writeFileSync(join(root, "llms.txt"), out.join("\n"));

const q = G.modules.reduce((n, m) => n + m.quiz.length, 0);
console.log(`OK: ${G.modules.length} modules, ${G.modules.reduce((n, m) => n + m.lessons.length, 0)} lessons, ${q} quiz questions (min ${Math.min(...G.modules.map(m => m.quiz.length))} per module), ${Object.keys(G.tools).length} tools. llms.txt rebuilt.`);
