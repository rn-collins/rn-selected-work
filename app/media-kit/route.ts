import { readFile } from "node:fs/promises";
import path from "node:path";

// RN's media kit and rate card (RN, Dec 1, 2026: "proceed"; the media kit is the price list in use). The page is the
// RN Collins studio's aan-studio/biz/RN-Collins-Media-Kit-updated.html (Dec 1), served as is, with four site edits:
// the logo links home, both "partnership" buttons go to /work-with-me#contact, "not just seen" is cut (VOICE.md AI
// tell), and "Build index: 74 builds" reads "74 builds" (insider word).
// Dec 1 (RN: "figure it out yourself"): AI integration as your COO, $3,500 setup then $2,000 a month (the kit's own
// anchors: a content studio build is $7,500 and the advisory retainer $2,000 a month); the Polymath offer reads
// "Limited to 3" (a rule RN set) instead of "3 spots" (a claim about how many are left).
// Dec 21: data/media-kit.html is now the source. Edit prices there; never re-copy the older studio file over it (that copy
// lacks the COO card and the Dec 21 seat sizes: from $2,000, $4,600 and $9,900 a month, RN "Yes, put them live").
export const dynamic = "force-static";

type Audience = { asOf: string; threshold: number; networks: { brand: string; network: string; followers: number | null }[] };

// The Audience row appears by itself once any network reaches the threshold in data/audience.json (updated weekly
// from Metricool); until then the kit leads with its work and publications.
function audienceRow(a: Audience) {
  const shown = a.networks.filter((n) => (n.followers ?? 0) >= a.threshold).sort((x, y) => (y.followers ?? 0) - (x.followers ?? 0));
  if (!shown.length) return "";
  const asOf = new Date(`${a.asOf}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const list = shown.map((n) => `${n.brand} ${n.network}: ${(n.followers ?? 0).toLocaleString("en-US")}`).join(" · ");
  return `<div class="row"><dt>Audience</dt><dd>${list} (followers, as of ${asOf})</dd></div>\n   `;
}

export async function GET() {
  const audience = JSON.parse(await readFile(path.join(process.cwd(), "data", "audience.json"), "utf8")) as Audience;
  const raw = await readFile(path.join(process.cwd(), "data", "media-kit.html"), "utf8");
  // The builds count follows data/builds.json (RN, Dec 13, 2026: counts update themselves, never a stale number).
  const builds = JSON.parse(await readFile(path.join(process.cwd(), "data", "builds.json"), "utf8")) as { counts: { published: number } };
  const body = raw.replace(/<h3>\d+ builds<\/h3>/, `<h3>${builds.counts.published} builds</h3>`).replace('<div class="row"><dt>Reply</dt>', `${audienceRow(audience)}<div class="row"><dt>Reply</dt>`);
  return new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
