import { readFile } from "node:fs/promises";
import path from "node:path";

// RN's media kit and rate card (RN, Dec 1, 2026: "proceed"; the media kit is the price list in use). The page is the
// RN Collins studio's aan-studio/biz/RN-Collins-Media-Kit-updated.html (Dec 1), served as is, with four site edits:
// the logo links home, both "partnership" buttons go to /work-with-me#contact, "not just seen" is cut (VOICE.md AI
// tell), and "Build index: 74 builds" reads "74 builds" (insider word).
// Dec 1 (RN: "figure it out yourself"): AI integration as your COO, $3,500 setup then $2,000 a month (the kit's own
// anchors: a content studio build is $7,500 and the advisory retainer $2,000 a month); the Polymath offer reads
// "Limited to 3" (a rule RN set) instead of "3 spots" (a claim about how many are left). Re-copy it to data/media-kit.html when the
// studio updates the kit.
export const dynamic = "force-static";

export async function GET() {
  const body = await readFile(path.join(process.cwd(), "data", "media-kit.html"), "utf8");
  return new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
