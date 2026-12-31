#!/usr/bin/env node
// Swap moved or dead source addresses in data/ for checked replacements (Websites desk, Dec 31, 2026).
// data/link-moves.json maps an old address to its new one. Dutch Design Week's old site, site.ddw.nl, now answers
// 503 on every page, so each of its addresses was replaced only by a page that was opened and checked.
// The data files are exported from other repos and overwritten on each export, so this runs before every build
// (npm "prebuild") as well as once by hand. Only whole addresses change: the next character must not continue a URL.
//   node scripts/apply-link-moves.mjs           rewrite data/**/*.json in place, print what changed
//   node scripts/apply-link-moves.mjs --check   print what would change, write nothing, exit 1 if anything would
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const root = new URL("../", import.meta.url).pathname;
const check = process.argv.includes("--check");
const { moves } = JSON.parse(readFileSync(join(root, "data/link-moves.json"), "utf8"));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const olds = Object.keys(moves).sort((a, b) => b.length - a.length);
// Not inside a longer address either (an Internet Archive copy ends with the old address), so a second run changes nothing.
const re = new RegExp(`(?<![A-Za-z0-9/_.%~:-])(${olds.map(esc).join("|")})(?![A-Za-z0-9/_.%~-])`, "g");
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".json") ? [p] : []; });
let files = 0, swaps = 0;
for (const f of walk(join(root, "data"))) {
  if (f.endsWith("link-moves.json")) continue;
  const s = readFileSync(f, "utf8"); let n = 0;
  const out = s.replace(re, (m) => { n++; return moves[m]; });
  if (n) { files++; swaps += n; if (!check) writeFileSync(f, out); console.log(`${check ? "would change" : "changed"} ${n} in ${f.slice(root.length)}`); }
}
console.log(`${swaps} addresses ${check ? "to move" : "moved"} in ${files} files (${olds.length} in the map).`);
if (check && swaps) process.exit(1);
