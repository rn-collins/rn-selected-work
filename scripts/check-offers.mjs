// Offers check (RN, Dec 13, 2026, CLAUDE.md rule 20): the media kit is the single source for every service, price,
// title and contact route. This fails the build when a page drifts from it, so RN never has to point it out.
// Checks: 1) every "$N" price on the offer pages is a price in the kit; 2) RN's one title is the same on every page
// that states it; 3) retired wording is gone; 4) every Work with me service is named in the kit (or the kit says it
// is priced by proposal). Runs after `next build`.
import { readFileSync } from "node:fs";

const TITLE = "Neuroscientist, builder, producer and knowledge content creator";
const kit = readFileSync("data/media-kit.html", "utf8");
const kitText = kit.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const kitPrices = new Set([...kitText.matchAll(/\$\d{1,3}(?:,\d{3})*/g)].map((m) => m[0]));

const OFFER_PAGES = ["app/work-with-me/page.tsx", "app/for-organizations/page.tsx", "app/contact/page.tsx",
  "app/links/page.tsx", "app/work/ddw-2026/page.tsx", "data/links-hub.json"];
const TITLE_FILES = ["app/page.tsx", "app/about/page.tsx", "app/for-organizations/page.tsx", "components/gallery/gallery.tsx",
  "data/links-hub.json"];
const RETIRED = [/3- or 12-month/i, /builder and knowledge content creator/i, /Email about a partnership/,
  /storytelling strategist, content and experiential producer/i];

const problems = [];
for (const f of OFFER_PAGES) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\$\d{1,3}(?:,\d{3})+|\$\d{3}/g)) {
    if (!kitPrices.has(m[0])) problems.push(`${f}: price ${m[0]} is not in the media kit`);
  }
}
for (const f of TITLE_FILES) {
  if (!readFileSync(f, "utf8").toLowerCase().includes(TITLE.toLowerCase())) problems.push(`${f}: RN's title is not "${TITLE}"`);
}
for (const f of [...new Set([...OFFER_PAGES, ...TITLE_FILES, "data/media-kit.html"])]) {
  const src = readFileSync(f, "utf8");
  for (const r of RETIRED) if (r.test(src)) problems.push(`${f}: retired wording ${r}`);
}
const wwm = readFileSync("app/work-with-me/page.tsx", "utf8");
const services = [...wwm.matchAll(/\{ name: "([^"]+)", what:/g)].map((m) => m[1]);
// A Work with me group named differently from the kit points at the kit heading that prices it.
const KIT_NAME = {
  "Content production": "Single pieces",   // the kit groups pieces under "1. Single pieces" (K1, Dec 25)
  "Sites and tools": "Builds & resources",
  "Talks, workshops and courses": "Keynote or talk",
  "Event coverage and film": "Event coverage",
};
const kitLower = kitText.toLowerCase();
for (const n of services) {
  if (!kitLower.includes((KIT_NAME[n] ?? n).toLowerCase())) problems.push(`app/work-with-me/page.tsx: service "${n}" has no section in the media kit`);
}

if (problems.length) {
  console.error("Offers check failed (CLAUDE.md rule 20: the media kit is the single source):\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log(`Offers check: prices, title and wording match the media kit (${OFFER_PAGES.length} pages).`);
