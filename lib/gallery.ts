// The home page, "The Gallery" (RN, Nov 27, 2026): RN's work hung in rooms, each piece inside old tech with a wall
// label. Dated pieces (Ask a Neuroscientist posts, Reels, zines) appear on the live site only from their release date
// in Hawaii; a preview deployment shows everything, marked "Preview", so RN can review the rooms early.
import { hawaiiToday } from "./releases";
import { publicationCounts } from "./publication-archive";
import { journalArticles } from "./journal-articles";
import reelData from "../data/gallery-reels.json";

export type Dated = { date: string };
export const isPreviewDeploy = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

export function shown<T extends Dated>(items: T[], now = new Date()): T[] {
  const today = hawaiiToday(now);
  return isPreviewDeploy ? items : items.filter((x) => x.date <= today);
}

// Lobby: three carousels that swipe themselves (AaN post slides).
export const carousels = [
  { id: "mjbyb12", slides: 6, date: "2026-11-30", title: "Smell adaptation: why a steady smell fades" },
  { id: "mjbpre02", slides: 6, date: "2026-11-30", title: "What is MJBizCon? The 2026 floor by the numbers" },
  { id: "pdft01", slides: 6, date: "2026-12-04", title: "Faces in Things" },
  { id: "mj04", slides: 7, date: "2026-12-04", title: "Do Terpenes Change Your Mood?" },
  { id: "mjbyb07", slides: 7, date: "2026-12-01", title: "The First-Night Effect" },
];

// Room 1, TIL: facts from released posts, each with its source.
export const tils = [
  { date: "2026-12-04", text: "your brain sees faces in plug sockets, and its face areas respond to them.", source: "Wardle et al., 2020" },
  { date: "2026-12-01", text: "on your first night in a new bed, one half of your brain stays more alert.", source: "Tamaki et al., 2016" },
  { date: "2026-12-07", text: "a chemist described his own color blindness in 1794. His name was John Dalton.", source: "Dalton, 1798" },
  { date: "2026-12-02", text: "a table of 24 jams stopped more shoppers than a table of 6.", source: "Iyengar & Lepper, 2000" },
];

// Room 2, Try it yourself: guess first, then the study's own numbers.
export const guesses = {
  sleep: {
    date: "2026-12-01", post: "The first-night effect",
    question: "45 people slept two nights in a sleep lab, a week apart. How long did it take them to fall asleep the first night?",
    answers: [{ label: "Night 1 in the lab", value: 20.4 }, { label: "Night 2, a week later", value: 14.0 }], unit: "min", max: 40,
    credit: "Chart: RN Collins, from Wick et al. (2024) data",
  },
  jams: {
    date: "2026-12-02", post: "Noise, choices and long days standing",
    question: "A grocery store put out a tasting table. Which one stopped more passersby: 24 jams or 6 jams?",
    answers: [{ label: "24 jams on show", value: 60, detail: "145 of 242" }, { label: "6 jams on show", value: 40, detail: "104 of 260" }],
    credit: "Chart: RN Collins, from Iyengar and Lepper (2000) data",
  },
};

// Room 3, The rabbit hole: live sites RN built. image = the site's own screenshot in /previews.
// A site with a path lives inside RN Selected Work (the field kits, Dec 7, 2026): its window links to that path, shows
// that address, and its screenshot is /previews/<host>.jpg like the others.
export type Site = { host: string; title: string; medium: string; note: string; frame: string; size: string; path?: string };
export const siteHref = (x: Site) => x.path ?? `https://${x.host}.vercel.app/`;
export const siteAddr = (x: Site) => (x.path ? `rn-selected-work.vercel.app${x.path}` : `${x.host}.vercel.app`);
export const sites: Site[] = [ // RN's order (Nov 30); no content sites
  { host: "fk-ddw-2026", path: "/field-kits/ddw-2026", title: "Dutch Design Week 2026: The Archive", medium: "2026 · interactive archive", note: "Two days in Eindhoven as a scroll story: my route stop by stop, 262 of my photos, stickers and two games.", frame: "blue", size: "c6" },
  { host: "htw-field-kit", title: "Tech From Here: Field Kit", medium: "2026 · website", note: "Five days, five venues, five looks. I photographed it, then built the site that holds it all.", frame: "coral", size: "c7" },
  { host: "law-communication-library", title: "The Psychedelic Law Library", medium: "2026 · library", note: "143 plain-English articles on Oregon and Colorado psychedelic law.", frame: "blue", size: "c5" },
  { host: "destig-toolkit", title: "Destigmatization Toolkit", medium: "2026 · toolkit", note: "Pharmacology, law and policy for plant medicine, in six paths with 222 sources.", frame: "lime", size: "c5" },
  { host: "entheogen-atlas", title: "Entheogen Atlas", medium: "2026 · atlas", note: "Plants, the people who used them, and the papers behind each one.", frame: "coral", size: "c4" },
  { host: "psychonaut-bookworm", title: "The Psychonaut Bookworm", medium: "2026 · research library", note: "460 items on 11 books, each showing where it came from.", frame: "coral", size: "c5" },
  { host: "fadiman-atlas", title: "The Fadiman Knowledge Atlas", medium: "2026 · atlas", note: "Fifty-eight years of James Fadiman’s public work, 132 entries from 1968 to 2026.", frame: "blue", size: "c5" },
  { host: "keiki-robotics-oahu-ai", title: "Keiki Robotics, Oʻahu", medium: "2026 · parent guide", note: "How to get your kid into competitive robotics on Oʻahu.", frame: "blue", size: "c6" },
  { host: "patent-first-steps", title: "So You Have an Invention", medium: "2026 · guide", note: "What a patent is, the four tests an idea has to pass, and the first steps.", frame: "blue", size: "c5" },
  { host: "aloha-ai-consulting", title: "Aloha AI", medium: "2026 · AI strategy site", note: "Where I help businesses and creators bring in AI, with 15 tools that run in your browser.", frame: "coral", size: "c5" },
  { host: "zero-to-frontier", title: "Zero → Frontier", medium: "2026 · free guide", note: "AI literacy in 11 sections, with 237 linked resources and no account needed.", frame: "lime", size: "c5" },
  { host: "aloha-dea-tracker", title: "DEA Scheduling Monitor", medium: "2026 · monitor", note: "DEA scheduling changes, pulled straight from the Federal Register.", frame: "coral", size: "c5" },
  { host: "legal-risk-monitor", title: "Founder Legal Radar", medium: "2026 · tracker", note: "Early startup legal risks, each linked to its official source.", frame: "blue", size: "c5" },
  { host: "aloha-creator-rights", title: "Creator Rights Issue Spotter", medium: "2026 · tool", note: "Seven questions that show what AI use raises for a creator’s rights.", frame: "lime", size: "c5" },
  { host: "color-vision-field-guide", title: "Color Vision Field Guide", medium: "2026 · interactive guide", note: "How your eyes build color, and why your colors aren’t mine.", frame: "lime", size: "c5 tilt2" },
];

// Room 4, Screening room: Ask a Neuroscientist video only (RN, Nov 27; no Aloha AI reels here). The studio's motion
// piece, then every released Reel, newest first, from data/gallery-reels.json (web copies on Vercel Blob, with sound).
export type Channel = { kind: "video" | "still"; src: string; poster?: string; title: string; medium: string; date: string; music?: string };
const studioPiece: Channel = { kind: "video", src: "/gallery/video/claim-check.mp4", poster: "/gallery/video/claim-check.jpg", title: "Every claim, read in full", medium: "2026 · motion piece, 12 s", date: "2026-11-01" };
export const channels: Channel[] = [
  studioPiece,
  ...(reelData.reels as { lane: string; date: string; title: string; medium: string; src: string; poster: string; music: string }[])
    .filter((r) => r.lane === "reel").slice().reverse()
    .map((r) => ({ kind: "video" as const, src: r.src, poster: r.poster || undefined, title: r.title, medium: r.medium, date: r.date, music: r.music })),
];

// Room 5, TL;DR: zines (open on their release day) and publication counts from the archive.
// Titles match the AaN site's data/zines.json (each cover's alt text and link label).
export const zines = [
  { id: "2026-11-30", date: "2026-12-06", title: "This week in your brain: Nov 30 to Dec 6, 2026" },
  { id: "made-world-2026-11-30", date: "2026-12-06", title: "The Made World: Nov 30 to Dec 6, 2026" },
  { id: "2026-12-07", date: "2026-12-13", title: "This week in your brain: Dec 7 to 13, 2026" },
  { id: "made-world-2026-12-07", date: "2026-12-13", title: "The Made World: Dec 7 to 13, 2026" },
  { id: "2026-12-14", date: "2026-12-20", title: "This week in your brain: Dec 14 to 20, 2026" },
  { id: "made-world-2026-12-14", date: "2026-12-20", title: "The Made World: Dec 14 to 20, 2026" },
];
export const outlets = Object.entries(publicationCounts).sort((a, b) => b[1] - a[1]);
// The same total /writing shows: the publication archive plus the full-text journal articles.
export const pieceCount = outlets.reduce((n, [, c]) => n + c, 0) + journalArticles.length;

// Room 7, AMA: what you can hire RN for.
export const offers = [
  { title: "Content series", text: "Carousels, Reels and newsletters. Fact-checked, license-clear, on time." },
  { title: "Exhibit and event content", text: "Wall text, guides and on-site coverage that people read to the end." },
  { title: "Research briefs", text: "What the studies say, how sure we can be, and what to do next." },
  { title: "COO for your business", text: "I work as a COO for small businesses and creatives, and help them use AI, with what it writes checked against the sources." },
];

// Sound effects behind the "Sound on" switch (from Ask a Neuroscientist's sound kit, sound/sounds.json).
export const soundCredits = [
  "Typing: Michael Mol, “Sounds of Typing”, Internet Archive, CC BY 3.0 US",
  "Dial click and page turn: Patrick Lauser, Internet Archive, CC0",
  "Film projector: collettivocromocinque, radio aporee, Public Domain Mark",
  "Clock bell: Seth Thomas clock, 1862–65, Internet Archive, Public Domain Mark",
];

// Room "Every app": one released post as it looks on each platform Ask a Neuroscientist posts to, with the real
// account names (data/social-links.json). Newest released post that has both a Reel and a slideshow Reel.
type ReelRow = { id: string; lane: string; date: string; title: string; src: string; music: string };
export function everyAppPost(now = new Date()) {
  const rows = reelData.reels as ReelRow[];
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(now);
  const ok = (r?: ReelRow) => !!r && (isPreviewDeploy || r.date <= today);
  const ids = [...new Set(rows.map((r) => r.id))];
  const posts = ids.map((id) => ({ id, reel: rows.find((r) => r.id === id && r.lane === "reel"), show: rows.find((r) => r.id === id && r.lane === "slideshow") }))
    .filter((p) => ok(p.reel) && ok(p.show));
  // Not "Faces in things", which the lobby and the TIL room already show; the newest other post instead.
  const pick = [...posts].reverse().find((p) => p.id !== "PDFT01") ?? posts[posts.length - 1];
  return pick ? { id: pick.id, title: pick.reel!.title, reel: pick.reel!.src, show: pick.show!.src, music: pick.reel!.music, date: pick.show!.date } : null;
}
export const accounts = { instagram: "ask_a_neuroscientist", tiktok: "askaneuro", youtube: "@ask_a_neuroscientist", pinterest: "ask_a_neuroscientist", bluesky: "askaneuro.bsky.social" };

// Room "Samples": what RN would hand a museum and an AI company, written for this site from one released post
// (MJBYB12, smell adaptation, Nov 30). Clearly marked as samples, not client work (RN, Nov 27). Shown from the
// post's release day.
export const samples = {
  date: "2026-11-30",
  post: "Smell adaptation: why a steady smell fades, and what brings it back",
  sources: "/sources/mjbyb12",
  wallLabel: {
    title: "Why the room stops smelling",
    line: "Ask a Neuroscientist, 2026 · sample wall label, 74 words",
    body: "Walk into a room that smells of roses and within minutes you barely notice it. In a 2021 lab study, half of 68 adults stopped noticing a steady smell within about 6 to 7 minutes. Much of that fading seems to happen in the brain, not the nose: when another team recorded inside the nose, the signal held steady while people rated some smells as weaker.",
    credit: "Sources: Xiao et al. 2021; Mignot et al. 2022",
  },
  aiCheck: {
    question: "Why do I stop smelling my own perfume?",
    answer: "Your smell receptors get tired and stop sending signals, so your nose simply switches the smell off.",
    verdict: "Overstated",
    note: "In a 2022 study the signal inside the nose did not drop significantly over ten puffs, while people rated two of four smells as weaker. That points to the brain doing much of the fading. A few people did show a shrinking nose signal, so it isn’t settled.",
    fixed: "Much of it happens in your brain, not just your nose. Your brain turns down a smell that doesn’t change, and some studies suggest the nose plays a smaller part than people assume.",
    credit: "Source: Mignot et al. 2022",
  },
};
