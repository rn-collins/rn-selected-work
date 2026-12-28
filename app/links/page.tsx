import type { Metadata, Viewport } from "next";
import { hasVcard } from "../../lib/vcard";
import hub from "../../data/links-hub.json";
import social from "../../data/social-links.json";
import aanSite from "../../data/aan-site.json";
import { postedSoFar, longDate } from "../../lib/aan-sources";
import { hawaiiToday } from "../../lib/releases";
import { SAY_IT_OUT_LOUD_OPENS, zineOpen } from "../../lib/zine-dates";
import { publicPosts } from "../../lib/post-pages";
import { sites, carousels, siteHref, siteAddr } from "../../lib/gallery";
import { IgPhone } from "./ig-phone";
import { sourcesGrid } from "../../lib/sources-grid";
import s from "./links.module.css";

// The link hub on RN's business card (QR code and NFC; printed as /l). Redesigned Dec 1, 2026 in the Gallery look of
// the home page (RN: "doesn't even align with our updated RN Selected Work site"). Server-rendered (the carousel arrows are the one client script),
// no trackers, works with JavaScript off. Every link is in data/links-hub.json or data/social-links.json.
// - Dec 4: each brand's newest post is a swipeable Instagram carousel (ig-phone.tsx, the home page's lobby phone), then
//   five more as cover rows, like the Ask a Neuroscientist links page.
// - RN Collins: her newest public posts (from /p/<slug>), and four sites she built with their
//   own screenshots (lib/gallery.ts, RN's order).
// - Ask a Neuroscientist: the three newest posts live on the AaN site, as their slide 1 covers.
// - The dated block (MJBizCon) shows only on its Hawaii dates AND when links-hub.json "showDated" is true. RN turned it
//   off on Dec 1, 2026 while she decides whether she is posting live.
// - Dec 28: the top grid, the newest posts as their first slides, each opening its sources page (lib/sources-grid.ts).
// Re-rendered every 10 minutes, so a tile appears within 10 minutes of its post time.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "RN Collins: links",
  description: `RN Collins, ${hub.title}. Ask a Neuroscientist, RN Selected Work, The Polymath and how to get in touch.`,
  alternates: { canonical: "/links" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#d9ff4f" };

// The Ask a Neuroscientist question form (Google Form); Reader Q&A opens Nov 30, 2026.
const ASK_FORM = "https://docs.google.com/forms/d/e/1FAIpQLScr1P62fLjNwwfOmENkb5iOFpctIYqf8PVbWcDr3Jmw72ZvTw/viewform";

type Account = { id: string; label: string; url: string };
type Entry = { label: string; url: string; note?: string; confirm?: boolean };
type Dated = { releasedAt: string; hold: boolean; path: string };
const accounts = social as Record<"rn" | "aan", { name: string; accounts: Account[] }>;
const leaveOut = hub.leaveOut as Record<"rn" | "aan", string[]>;
const aan = aanSite as unknown as { base: string; posts: Record<string, Dated> };

function handle(url: string) {
  const m = url.match(/\/(@?[\w.-]+)\/?$/);
  return m ? (m[1].startsWith("@") ? m[1] : `@${m[1]}`) : "";
}

// Every character as an HTML entity: the address works for people and mail apps, with or without JavaScript,
// and is not plain text for simple scrapers.

function Row({ e, primary = false }: { e: Entry; primary?: boolean }) {
  if (e.confirm) return null;
  const external = /^https?:/.test(e.url);
  return (
    <li>
      <a className={`${s.row} ${primary ? s.primary : ""}`} href={e.url} {...(external ? { rel: "noopener" } : {})}>
        <span className={s.rowL}>{e.label}</span>
        {e.note ? <span className={s.rowN}>{e.note}</span> : null}
        <span className={s.arr} aria-hidden="true">→</span>
      </a>
    </li>
  );
}

function Platforms({ set }: { set: "rn" | "aan" }) {
  const list = accounts[set].accounts.filter((a) => !leaveOut[set].includes(a.id));
  return (
    <ul className={s.chips} aria-label={`${accounts[set].name} on social platforms`}>
      {list.map((a) => (
        <li key={a.id}>
          <a href={a.url} rel="noopener"><b>{a.label}</b>{handle(a.url)}</a>
        </li>
      ))}
    </ul>
  );
}

const Star = () => (
  <svg className={s.star} viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4 L36 24 L56 26 L40 38 L46 57 L30 46 L13 57 L19 38 L4 26 L24 24 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" /></svg>
);

const shortDate = (d: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));

export default function LinksPage() {
  const today = hawaiiToday();
  const dated = hub.showDated ? hub.dated.filter((d) => d.from <= today && today <= d.to) : [];
  const live = (p?: Dated) => !!p && !p.hold && p.releasedAt !== "" && p.releasedAt <= today;
  const latest = postedSoFar().filter((p) => live(aan.posts[p.slug])).slice(-6).reverse();
  const mine = publicPosts().filter((p) => p.slides.length)
    .sort((a, b) => (b.date + (b.time || "")).localeCompare(a.date + (a.time || ""))).slice(0, 6);
  // AaN slides are on the AaN site; the home page keeps full slide sets for its lobby carousels (lib/gallery.ts).
  const aanSet = latest[0] ? carousels.find((c) => c.id === latest[0].slug) : undefined;
  const built = sites.slice(0, 4);
  const grid = sourcesGrid();
  return (
    <main className={s.page}>
      <header className={s.band}>
        <div className={s.wrap} style={{ paddingBottom: 0, position: "relative" }}>
          <Star />
          <h1 className={s.name}>RN Collins</h1>
          <p className={s.tag}>{hub.title}</p>
          <p className={s.bio}>{hub.bio}</p>
          <div className={s.btns}>
            {hasVcard() && <a className={s.btn} href="/rn-collins-card.vcf" download="RN-Collins.vcf">Save my contact</a>}
            <a className={s.btn} href="/links/qr">Show my QR code</a>
          </div>
        </div>
      </header>

      <div className={s.wrap}>
        {grid.length > 0 && (
          <section className={s.grid} aria-labelledby="grid">
            <h2 id="grid" className={s.label}>Sources for each post</h2>
            <p className={s.gridSub}>Tap a post to open its sources, with every link.</p>
            <ul className={s.tiles}>
              {grid.map((t, i) => (
                <li key={t.slug}>
                  <a className={s.tile} href={t.href}>
                    <img src={t.src} alt={`Sources for “${t.title}”, posted ${shortDate(t.date)}`} width={t.w} height={t.h} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {dated.map((d) => (
          <section key={d.from} className={s.live} aria-labelledby={`live-${d.from}`}>
            <h2 id={`live-${d.from}`} className={s.label}>{d.heading}</h2>
            <p className={s.sub}>{d.note}</p>
            <ul className={s.rows}>
              {d.links.map((l) => (
                <Row key={l.url} e={{ label: l.label, url: l.url, note: l.handle }} />
              ))}
            </ul>
          </section>
        ))}

        <section className={s.section} aria-labelledby="rn">
          <h2 id="rn" className={s.label}>RN Collins</h2>
          {/* Say it out loud (Jan 6, 2027): RN approved the zine, this card and /p/say-it-out-loud. Words are the zine's own cover line;
              picture: the screen version's cover. Newest zine first. Hidden until 8:00 HST on Jan 6 (lib/zine-dates.ts). */}
          {zineOpen(SAY_IT_OUT_LOUD_OPENS) && <section className={s.zine} aria-labelledby="zine-say">
            <a className={s.zineImg} href="/zines/say-it-out-loud-screen.pdf">
              <img src="/zines/say-it-out-loud-cover.webp" width={240} height={427} decoding="async"
                alt="Pink zine cover with the words “Psychedelics. You can say it out loud.” in big dark brown letters. Below it, lines that grow larger toward the bottom: to a reporter, to your lawyer, to your pastor, to your senator, to your doctor, and in huge red letters, to your mom. A line of small print runs along the bottom." />
            </a>
            <div className={s.zineTx}>
              <p className={s.mono} style={{ marginTop: 0 }}>Free zine</p>
              <h3 id="zine-say" className={s.zineT}>Say it out loud</h3>
              <p className={s.zineD}>Psychedelics. You can say it out loud.</p>
              <a className={s.zineBtn} href="/zines/say-it-out-loud-screen.pdf">Read the zine <span className={s.zineSz}>PDF, 4.6 MB</span></a>
              <a className={s.zineAlt} href="/p/say-it-out-loud">See the post</a>
            </div>
          </section>}
          {/* Pass the salt (Dec 24, 2026): the post says "link in bio", so the zine sits at the top of the bio link.
              Words from slide 11 and the placemat's cover; picture: the screen version's red cover panel. */}
          <section className={s.zine} aria-labelledby="zine">
            <a className={s.zineImg} href="/zines/pass-the-salt-screen.pdf">
              <img src="/zines/pass-the-salt-cover.webp" width={240} height={427} decoding="async"
                alt="The zine's cover: red paper with PASS THE SALT. in big cream letters, and the line What the psilocybin studies found, for the dinner where it comes up." />
            </a>
            <div className={s.zineTx}>
              <p className={s.mono} style={{ marginTop: 0 }}>Free zine</p>
              <h3 id="zine" className={s.zineT}>Pass the salt</h3>
              <p className={s.zineD}>A free digital zine with the placemat for your table and what the psilocybin studies found.</p>
              <a className={s.zineBtn} href="/zines/pass-the-salt-screen.pdf">Read the zine <span className={s.zineSz}>PDF, 3.6 MB</span></a>
              <a className={s.zineAlt} href="/zines/pass-the-salt-placemat.pdf">Printable placemat <span className={s.zineSz}>PDF, 1.1 MB</span></a>
            </div>
          </section>
          {mine.length ? (
            <>
              <p className={s.h}>New <em>posts</em></p>
              <IgPhone handle="rn_collins" title={mine[0].title} href={`/p/${mine[0].slug}`}
                slides={mine[0].slides.map((sl) => ({ src: `/p/${mine[0].slug}/slides/${sl.file}`, alt: sl.alt, w: sl.w, h: sl.h }))} />
              <ul className={s.drops}>
                {mine.slice(1).map((p) => (
                  <li key={p.slug}>
                    <a className={s.drop} href={`/p/${p.slug}`}>
                      <img src={`/p/${p.slug}/slides/${p.slides[0].file}`} alt="" width={p.slides[0].w} height={p.slides[0].h} loading="lazy" decoding="async" />
                      <span><span className={s.dropT}>{p.title}</span><span className={s.mono}>{shortDate(p.date)} · {p.series}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p className={s.h} style={{ marginTop: 30 }}>Sites <em>I built</em></p>
          <ul className={s.sites}>
            {built.map((w) => (
              <li key={w.host}>
                <a className={s.win} href={siteHref(w)} rel="noopener">
                  <span className={s.chrome} aria-hidden="true"><i /><i /><i /><span>{siteAddr(w)}</span></span>
                  <img src={`/previews/${w.host}.jpg`} alt={`${w.title}, home page`} loading="lazy" decoding="async" />
                  <span className={s.winT}>{w.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className={s.rows} style={{ borderTop: 0 }}>
            <Row e={hub.workWithMe as Entry} primary />
            <Row e={hub.ddwCase} />
            <Row e={{ label: "Media kit and rate card", url: "/media-kit", note: "Every service and price" }} />
            <Row e={{ ...hub.rn.site, note: `${sites.length} sites, research, builds and writing` }} />
            <Row e={hub.linkedin} />
            <Row e={hub.newsletter} />
          </ul>
          <Platforms set="rn" />
        </section>

        <section className={s.aan} aria-labelledby="aan">
          <h2 id="aan" className={s.label}>Ask a Neuroscientist</h2>
          <p className={s.h}>Your friendly neighborhood <em>neuroscientist</em></p>
          <p className={s.sub}>{hub.aan.tagline.replace(/^Your friendly neighborhood neuroscientist\.\s*/, "")}</p>
          {latest.length ? (
            <>
              <h3 className={s.visuallyHidden}>New posts</h3>
              <IgPhone handle="ask_a_neuroscientist" title={latest[0].title} href={`${aan.base}${aan.posts[latest[0].slug].path}`} external
                slides={aanSet
                  ? Array.from({ length: aanSet.slides }, (_, n) => ({ src: `/gallery-slides/${aanSet.id}/slide-${String(n + 1).padStart(2, "0")}.webp`, alt: n ? "" : `Cover of the post: ${latest[0].title}`, w: 720, h: 900 }))
                  : [{ src: `${aan.base}${aan.posts[latest[0].slug].path}slide-01.webp`, alt: `Cover of the post: ${latest[0].title}`, w: 720, h: 900 }]} />
              <ul className={s.drops}>
                {latest.slice(1).map((p) => (
                  <li key={p.slug}>
                    <a className={s.drop} href={`${aan.base}${aan.posts[p.slug].path}`} rel="noopener">
                      <img src={`${aan.base}${aan.posts[p.slug].path}slide-01.webp`} alt="" width={720} height={900} loading="lazy" decoding="async" />
                      <span><span className={s.dropT}>{p.title}</span><span className={s.mono}>{shortDate(p.date)}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <ul className={s.rows}>
            <Row e={hub.aan.site} />
            <Row e={{ label: "Ask a question", url: ASK_FORM, note: "I read every one" }} />
            {today >= "2026-11-30" && <Row e={{ label: "Reader Q&A", url: "https://askaneuroscientist.vercel.app/reader-qa/", note: "Questions readers asked, answered" }} />}
          </ul>
          <Platforms set="aan" />
        </section>

        <section className={s.section} aria-labelledby="sources">
          <h2 id="sources" className={s.label}>Sources</h2>
          <ul className={s.rows}>
            <Row e={hub.sources} />
          </ul>
        </section>

        <section className={s.section} aria-labelledby="reach">
          <h2 id="reach" className={s.label}>Reach me</h2>
          <ul className={s.rows}>
            <Row e={{ label: "Message me on Instagram", url: "https://www.instagram.com/rn_collins/", note: "@rn_collins, the quickest reply" }} />
            <Row e={{ label: "Message me on LinkedIn", url: hub.linkedin.url, note: "introductions and business" }} />
            <Row e={{ label: "All the ways to reach me", url: "/contact" }} />
          </ul>
        </section>

        <footer className={s.foot}>
          <p>Ask a Neuroscientist is education, not medical advice.</p>
        </footer>
      </div>
    </main>
  );
}
