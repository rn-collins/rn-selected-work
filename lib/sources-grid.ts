import { publicPosts, type PostPage } from "./post-pages";
import { isReleased } from "./releases";

// The links page's top grid (RN, Dec 28, 2026: "we should be able to click to the link when we press on the link in
// the carousel"). Instagram gives a carousel and its comments no tappable link, so the link in bio does that work:
// the newest posts, each as its first slide, and one tap opens that post's sources page.
// A tile shows only when all three are true: the post page is public (lib/post-pages), its sources piece is released
// and not held (data/releases.json), and the post's own time ("10:30 HST") has passed in Hawaii today.
const HAWAII_CLOCK = new Intl.DateTimeFormat("en-GB", { timeZone: "Pacific/Honolulu", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export type GridTile = { slug: string; title: string; date: string; href: string; src: string; w: number; h: number };

const pieceOf = (sourcesPage: string) => sourcesPage.replace(/^\/sources\//, "").replace(/\/$/, "");
const minutes = (hhmm: string) => { const m = /^(\d{1,2}):(\d{2})/.exec(hhmm); return m ? +m[1] * 60 + +m[2] : 0; };

export function isOut(p: PostPage, now = new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(now);
  if (p.date < today) return true;
  if (p.date > today) return false;
  return minutes(HAWAII_CLOCK.format(now)) >= minutes(p.time || "00:00");
}

export function sourcesGrid(count = 9, now = new Date()): GridTile[] {
  return publicPosts()
    .filter((p) => p.slides.length && /^\/sources\/[^/]+\/[^/]+/.test(p.sourcesPage) && isReleased(pieceOf(p.sourcesPage), now) && isOut(p, now))
    .sort((a, b) => (b.date + minutes(b.time).toString().padStart(4, "0")).localeCompare(a.date + minutes(a.time).toString().padStart(4, "0")))
    .slice(0, count)
    .map((p) => ({ slug: p.slug, title: p.title, date: p.date, href: p.sourcesPage, src: `/p/${p.slug}/slides/${p.slides[0].file}`, w: p.slides[0].w, h: p.slides[0].h }));
}
