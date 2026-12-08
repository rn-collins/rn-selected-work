import type { Metadata } from "next";
import Link from "next/link";
import data from "../../../data/ddw-archive.json";
import roomPostData from "../../../data/ddw-room-posts.json";
import aanSite from "../../../data/aan-site.json";
import { DdwArchive, type Archive, type RoomPost } from "../../../components/ddw/ddw-archive";
import { isReleased, hawaiiToday } from "../../../lib/releases";
import s from "./ddw.module.css";

// DDW 26: The Archive. My Dutch Design Week 2026 portfolio (RN, Dec 7, 2026), reimagined as a city made of photos.
// Built from my DDW 2026 gallery (rn-collins/ddw-2026-gallery) and my Netherlands field kit. docs/FIELD-KITS.md has the
// asset rules and roles. Rebuilt hourly so each room's posts appear on their own release dates (no "coming soon").
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Dutch Design Week 2026: The Archive",
  description: "Two days at Dutch Design Week 2026 in Eindhoven as a city made of photos: walk my route, play each stop as Stories, collect the stickers. Photographed and built by RN Collins.",
  alternates: { canonical: "/field-kits/ddw-2026" },
  openGraph: { images: [{ url: "/field-kits/ddw-2026/D1-P-0212.webp", alt: "Close detail of the HAMZA guitar: crocheted checkerboard top, woven red strap, flamed body" }] },
};

type Entry = { kind: "aan" | "tfh" | "ddw26"; slug: string; title: string; brand: string };
const HOW = [
  { t: "Capture", d: "iPhone and a DJI camera, on foot, both days." },
  { t: "Log", d: "5,446 files, each with a time, a place, what it shows and a flag for anything that can't run." },
  { t: "Edit", d: `Repeats and soft frames out, by machine and then by eye: ${data.stats.shown} photos left. Video plays as video, never as stills.` },
  { t: "Clear", d: "No children, smoking, private details or strangers' close faces." },
  { t: "Build", d: "One record feeds the posts, the Stories and this city." },
];
const OFFER = [
  { t: "Event coverage", d: "Photo and video at your event, logged so any frame takes a minute to find." },
  { t: "An archive like this", d: "Your event as a site people play with: a map, Stories, stickers and games." },
  { t: "Posts from the floor", d: "Fact-checked carousels, Reels and newsletters for each platform, with every image licensed." },
  { t: "AI as your COO", d: "The logging, editing and publishing workflows behind this archive, set up for your team." },
];

export default function DdwArchivePage() {
  const today = hawaiiToday();
  const site = aanSite.posts as Record<string, { path: string; releasedAt: string; hold: boolean }>;
  const roomPosts: Record<string, RoomPost[]> = {};
  for (const [room, list] of Object.entries(roomPostData.rooms as Record<string, Entry[]>)) {
    const live: RoomPost[] = [];
    for (const p of list) {
      const id = p.kind === "aan" ? `aan/${p.slug}` : `${p.kind}/${p.slug}`;
      if (!isReleased(id)) continue;
      const href = p.kind === "aan" ? `/sources/${p.slug}` : `/sources/${p.kind}/${p.slug}`;
      const page = p.kind === "aan" ? site[p.slug] : undefined;
      live.push({ slug: p.slug, title: p.title, brand: p.brand, href, cover: page && !page.hold && page.releasedAt <= today ? `${aanSite.base}${page.path}slide-01.webp` : undefined });
    }
    if (live.length) roomPosts[room] = live;
  }
  return (
    <main className={s.page}>
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700;900&family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap" />
      <DdwArchive data={data as unknown as Archive} roomPosts={roomPosts} />
      <section id="hire" className={s.credits} aria-labelledby="credits-h">
        <div className={s.creditsIn}>
          <p className={s.kick}>End credits</p>
          <h2 id="credits-h">Shot, logged and built <em>by RN Collins.</em></h2>
          {/* My own words, confirmed by me on Dec 7, 2026 (aan-studio/ddw/DDW-RN-WORDS-DRAFT-2026-12-07.md, X00 master intro): verbatim, no quote marks. */}
          <p>A friend was coming to Holland, so I googled how to make the most of the trip, and that&apos;s how I found Dutch Design Week. It really was an entire weekend of awe and wonder, with the coolest, chillest, most creative people. This is everything I saw, day by day. Next year I&apos;m staying the full nine days.</p>
          <ol className={s.how}>
            {HOW.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
          </ol>
          <p className={s.kick}>What I can build for you · brands, institutions and AI business integration</p>
          <ul className={s.offer}>
            {OFFER.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}
          </ul>
          <p className={s.ctas}>
            <Link className={s.cta} href="/work-with-me">Work with me</Link>
            <Link className={`${s.cta} ${s.alt}`} href="/media-kit">Media kit and rates</Link>
          </p>
          <p className={s.foot}>
            All photos: RN Collins, Dutch Design Week 2026, Eindhoven. Makers and projects are named only where their own signs or words name them. Map positions from OpenStreetMap data (© OpenStreetMap contributors, ODbL), drawn as a diagram. This is not an official Dutch Design Week site. Also: <a href="https://htw-field-kit.vercel.app">my Hawaiʻi Tech Week field kit</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
