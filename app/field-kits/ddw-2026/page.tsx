import type { Metadata } from "next";
import Link from "next/link";
import data from "../../../data/ddw-archive.json";
import { DdwArchive, type Archive, type RoomPost } from "../../../components/ddw/ddw-archive";
import roomPostData from "../../../data/ddw-room-posts.json";
import aanSite from "../../../data/aan-site.json";
import { hawaiiToday } from "../../../lib/releases";
import s from "./ddw.module.css";

// DDW 26: The Archive. My Dutch Design Week 2026 portfolio (RN, Dec 7, 2026). Built from my DDW 2026 gallery
// (rn-collins/ddw-2026-gallery) and my Netherlands field kit. docs/FIELD-KITS.md has the asset rules and roles.
// Rebuilt hourly so each room's Ask a Neuroscientist post appears on its own date (no "coming soon" notes, RN Nov 22).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Dutch Design Week 2026: The Archive",
  description: "Two days at Dutch Design Week 2026 in Eindhoven, photographed by RN Collins. Walk the route, scrub both days, or open every frame and build your own board.",
  alternates: { canonical: "/field-kits/ddw-2026" },
  openGraph: { images: [{ url: "/field-kits/ddw-2026/D1-V-0004-166.webp", alt: "Two designers assemble the white stand in long shafts of sunlight beside the E39 sign" }] },
};

const STEPS = [
  { t: "Capture", d: "iPhone and a DJI camera, on foot, both days. Originals stay untouched." },
  { t: "Log", d: "Every file gets a record: time, place, what it shows, a star rating, and a flag for anything that can't run." },
  { t: "Edit", d: "Repeats and soft frames come out, by machine and then by eye. What's left is every frame worth showing." },
  { t: "Clear", d: "Children, smoking, private details and strangers' close faces never make it in." },
  { t: "Build", d: "One record feeds the posts, the films and this archive." },
];
const BUILD = [
  { t: "Event coverage", d: "Photo and video at your event, logged so any frame takes a minute to find." },
  { t: "An archive like this", d: "Your event as a site people play with: a route, rooms, a camera roll and shareable boards." },
  { t: "Posts from the floor", d: "Fact-checked carousels, Reels and newsletters for each platform, with every image licensed." },
  { t: "AI as your COO", d: "The logging, editing and publishing workflows behind this archive, set up for your team." },
];

export default function DdwArchivePage() {
  const today = hawaiiToday();
  const site = aanSite.posts as Record<string, { path: string; releasedAt: string; hold: boolean }>;
  const roomPosts: Record<string, RoomPost[]> = {};
  for (const [room, list] of Object.entries(roomPostData.rooms as Record<string, RoomPost[]>)) {
    const live = list.filter((p) => p.date <= today).map((p) => {
      const page = site[p.slug];
      return page && !page.hold && page.releasedAt <= today ? { ...p, cover: `${aanSite.base}${page.path}slide-01.webp` } : p;
    });
    if (live.length) roomPosts[room] = live;
  }
  return (
    <main className={s.page}>
      <DdwArchive data={data as Archive} roomPosts={roomPosts} />
      <section className={s.part} aria-labelledby="how">
        <p className={s.partNo}>How I work</p>
        <h2 id="how" className={s.h2}>Every frame is logged <em>before it&apos;s used.</em></h2>
        <ol className={s.steps}>
          {STEPS.map((x, i) => (
            <li key={x.t}><span className={s.mono}>0{i + 1}</span><b>{x.t}</b><p>{x.d}</p></li>
          ))}
        </ol>
      </section>
      <section className={`${s.part} ${s.build}`} aria-labelledby="build">
        <p className={s.partNo}>Build</p>
        <h2 id="build" className={s.h2}>What I can build <em>for you</em></h2>
        <p className={s.dek}>For brands, institutions and AI business integration.</p>
        <ul className={s.cards}>
          {BUILD.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}
        </ul>
        <p className={s.ctas}>
          <Link className={s.cta} href="/work-with-me">Work with me</Link>
          <Link className={`${s.cta} ${s.alt}`} href="/media-kit">Media kit and rates</Link>
        </p>
      </section>
      <footer className={s.foot}>
        <p>All photos: RN Collins, Dutch Design Week 2026, Eindhoven. Makers and projects are named only where their own signs or words name them. This is not an official Dutch Design Week site.</p>
        <p>Also: <a href="https://htw-field-kit.vercel.app">Hawaiʻi Tech Week field kit</a></p>
      </footer>
    </main>
  );
}
