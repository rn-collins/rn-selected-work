import type { Metadata } from "next";
import Link from "next/link";
import { CanonicalPage } from "../../../components/canonical-page";
import { Tape } from "../../../components/brand/brand-parts";
import { publicPosts, longDate as postDate } from "../../../lib/post-pages";
import { sourcePosts, longDate } from "../../../lib/aan-sources";
import { releasedDdwEssays } from "../../../lib/ddw-essays";
import { hawaiiToday } from "../../../lib/releases";
import aanSite from "../../../data/aan-site.json";

// Dutch Design Week 2026 case study, redone (RN, Dec 10, 2026: "im not impressed with the ddw site at all"; she ticked
// not visual enough, reads like a report, doesn't sell, off-brand). She picked "all 3 in order of A REC Rolling, B contact
// sheet and then C 3 days in eindhoven photo essay" (directions in the studio: reports/for_rn/ddw-case-study-2026-12-10/
// DIRECTIONS.html). So the page runs A (film first, REC viewfinder), then B (contact sheet and maker stamps), then C (a
// photo essay by day), and ends on one ask with a receipt of the numbers.
//
// Section A shows still frames from the body camera for now. Each REC frame names the clip and timecode its loop will be
// cut from once the SSD originals are plugged in (RN's rule 10: real clips from full-quality originals, never stills dressed
// as video). Every number has a source in the studio audit (DDW-CASE-STUDY-AUDIT-2026-12-10.md, section 1). Only RN's own
// photos are used, each cleared in its package's SELECTS.md (edited copies where the select asks for a blur or crop).
export const revalidate = 3600;

const description =
  "I filmed three days of Dutch Design Week 2026 and turned the footage into posts for two brands and maker interviews, with films planned. Every claim sourced.";
// Placeholder card in the site's brand until the final thumbnail from brand/link-previews/FINAL-2026-12-10/ is swapped in.
const OG = { url: "/og/ddw-2026.png", width: 1200, height: 630, alt: "RN Collins case study: I filmed three days of Dutch Design Week. It became months of posts." };

export const metadata: Metadata = {
  title: "Dutch Design Week 2026 case study",
  description,
  alternates: { canonical: "/work/ddw-2026" },
  openGraph: { title: "Dutch Design Week 2026 case study · RN Collins", description, url: "/work/ddw-2026", images: [OG] },
  twitter: { card: "summary_large_image", title: "Dutch Design Week 2026 case study · RN Collins", description, images: [OG] },
};

const IMG = "/work/ddw-2026";
type Pic = { src: string; w: number; h: number; alt: string; pos?: string };

// Titles and slugs are the published posts' own (data/post-pages.json); a post links only once it is public.
// A. Frames from the body camera (DJI Osmo Nano). Card and timecode are the clip each loop will come from.
const HERO: Pic & { card: string; tc: string } = {
  src: `${IMG}/rec-ketelhuisplein.jpg`, w: 1920, h: 1080, card: "Card 01 · clip 0007", tc: "00:17:10",
  alt: "A wide body-camera view of Ketelhuisplein in Eindhoven: a long pale green sculpture with porthole windows and red crosses on the paving, glass pavilions at the left, a crane and red and white towers against a grey sky.",
};

type Cut = Pic & { card: string; tc: string; postId: string; slug: string; title: string; who: string };
const CUTS: Cut[] = [
  {
    src: `${IMG}/cut-eline-laauwen.jpg`, w: 1280, h: 720, card: "Card 01", tc: "00:08:51",
    alt: "Glass artist Eline Laauwen, in black with a red belt, talks with open hands beside a clear glass back brace with branching red lines on a metal stand. A white board of small glass pieces under her name stands behind her.",
    postId: "001", slug: "glass-spine-cost-of-standing-still", title: "Reading a glass spine", who: "Eline Laauwen, Universal rhythms",
  },
  {
    src: `${IMG}/cut-hamza-guitar.jpg`, w: 1280, h: 720, card: "Card 02", tc: "00:52:30",
    alt: "Caro Repr, with long locs and a checkered vest, sits in a garden holding the red HAMZA guitar with its gold star inlay, a picnic table and trees behind.",
    postId: "011", slug: "hamza-guitar-frets-between-the-notes", title: "Frets for the notes between the notes", who: "Caro Repr, The HAMZA Guitar, at The Purple Show",
  },
  {
    src: `${IMG}/cut-ex-situ.jpg`, w: 1280, h: 720, card: "Card 02", tc: "00:34:40",
    alt: "On a press tour, an archaeological adviser in glasses and a lanyard explains a find at a low vitrine while visitors with notebooks listen around him.",
    postId: "404", slug: "shoes-with-archaeological-heels", title: "Shoes with archaeological heels", who: "EX SITU, TERRA FIRMA, Judith Sanders",
  },
];

// B. The contact sheet: iPhone photos from the media ledger, each one used in a post.
const SHEET: (Pic & { id: string; day: string })[] = [
  { id: "ip0711", day: "Sat 17", src: `${IMG}/sheet-ip0711.jpg`, w: 450, h: 600, alt: "A black leather pump whose heel is a block of weathered old wood, on a white plinth." },
  { id: "ip1607", day: "Sun 18", src: `${IMG}/sheet-ip1607.jpg`, w: 450, h: 600, alt: "An intact grey paper hornet nest hanging in a glass vitrine above a white panel." },
  { id: "ip1746", day: "Sun 18", src: `${IMG}/sheet-ip1746.jpg`, w: 450, h: 600, alt: "The words Stool Society in green tape on a concrete wall." },
  { id: "ip0497", day: "Sat 17", src: `${IMG}/sheet-ip0497.jpg`, w: 450, h: 600, alt: "Close-up of a red flame-top guitar body with a gold star-shaped inlay and black pickups." },
  { id: "ip1572", day: "Sun 18", src: `${IMG}/sheet-ip1572.jpg`, w: 450, h: 600, alt: "A glossy green chair coated in resin, drips running down its legs, on a wooden floor before pale blue fabric." },
  { id: "ip0804", day: "Sat 17", src: `${IMG}/sheet-ip0804.jpg`, w: 450, h: 600, alt: "An elongated hanging form covered in clustered tan nodules against a dark wall." },
  { id: "ip1670", day: "Sun 18", src: `${IMG}/sheet-ip1670.jpg`, w: 450, h: 600, alt: "Glossy glazed vases in blue, green, black, orange and red along a white shelf by a window." },
  { id: "ip1622", day: "Sun 18", src: `${IMG}/sheet-ip1622.jpg`, w: 450, h: 600, alt: "Prototype parts on a white table: funnels, mesh, 3D-printed housings and sketch cards." },
  { id: "ip0784", day: "Sat 17", src: `${IMG}/sheet-ip0784.jpg`, w: 450, h: 600, alt: "A dark wall with the title Maison the Faux, Everything Moist Seems Alive, in white serif letters." },
  { id: "ip2088", day: "Mon 19", src: `${IMG}/sheet-ip2088.jpg`, w: 450, h: 600, alt: "A white Cities of Things flag with a three-cube logo pinned to a brown curtain." },
];

// B. Makers as stamps. The number is the post that features them.
const STAMPS: (Pic & { n: string; maker: string; work: string })[] = [
  { n: "308", maker: "Hironori Yoshida and Maria Larsson", work: "When Tree Types Matter", src: `${IMG}/stamp-tree-types.jpg`, w: 600, h: 800,
    alt: "Three wooden stools, each braced differently: one on a white plinth with blue braces, two on the wall above with green and yellow braces." },
  { n: "007", maker: "Novya Biotech", work: "Color made by engineered yeast", src: `${IMG}/stamp-novya.jpg`, w: 600, h: 800,
    alt: "A large lab flask of purple liquid and two spools of lilac-dyed yarn on a white table, under clear domes." },
  { n: "405", maker: "Planq", work: "Bakkie", src: `${IMG}/stamp-planq.jpg`, w: 600, h: 800,
    alt: "A dark shell chair lettered Planq on the seat, on a grey floor by a window rail." },
  { n: "803", maker: "Medical Delta", work: "Your Own Health?", src: `${IMG}/stamp-your-own-health.jpg`, w: 600, h: 800,
    alt: "A pink house-shaped cube with a window opening and a neon sign at its base, in a white hall." },
];

// C. The photo essay, by day (days from the media ledger).
type Shot = Pic & { cap: string };
const DAYS: { n: string; day: string; title: string; second: string; bleed: Shot; pair?: [Shot, Shot] }[] = [
  {
    n: "01", day: "Saturday, October 17", title: "Day one,", second: "from the warehouse to an interview after hours.",
    bleed: { src: `${IMG}/essay-biodesign-warehouse.jpg`, w: 1200, h: 1600, cap: "The Biodesign Warehouse, curated by Emma van der Leest and designed by Hilde Koenders.",
      alt: "A crowd of visitors in a dark hall under scaffolding and ducts. Signs read Welcome to the Biodesign Warehouse and Microbial Service Desk, above shelves of glass jars." },
    pair: [
      { src: `${IMG}/essay-shipwreck-dress.jpg`, w: 750, h: 1000, cap: "Shipwreck Dress at art-ai-fact, Aalto University.",
        alt: "A beige knitted dress on a mannequin above a white plinth with wood and yarn samples, a red art-ai-fact banner at the right." },
      { src: `${IMG}/essay-electric-grand.jpg`, w: 750, h: 1000, cap: "Bamboo frames hung with speakers at Electric Grand.",
        alt: "Bamboo tensegrity frames hung with small terracotta speaker cones and black pots against a blue sky, visitors in the distance." },
    ],
  },
  {
    n: "02", day: "Sunday, October 18", title: "Day two,", second: "breakfast, materials and a museum with two Ws.",
    bleed: { src: `${IMG}/essay-fig-tartlets.jpg`, w: 1200, h: 1600, cap: "Tartlets on a cut grid at Atelier Fig.’s breakfast inside Fringe.",
      alt: "Small tartlets topped with violet petals and curls of green on a glossy brown tray cut into a lattice." },
    pair: [
      { src: `${IMG}/essay-fig-plate.jpg`, w: 750, h: 1000, cap: "A fig plate from the same breakfast.",
        alt: "Overhead of a white plate: a piped white curve, a yellow sauce, fig quarters and small leaves." },
      { src: `${IMG}/essay-wwij.jpg`, w: 750, h: 1000, cap: "Museum van de WWij, an exhibition space for the neighborhood.",
        alt: "A yellow fascia reading Museum van de WWij with the number 123 over glass doors with red dots and opening hours." },
    ],
  },
  {
    n: "03", day: "Monday, October 19", title: "Day three,", second: "a workshop with Cities of Things at Stadslab.",
    bleed: { src: `${IMG}/essay-cardboard-robot.jpg`, w: 1200, h: 1600, pos: "50% 22%", cap: "A participant drives a robot built from taped cardboard boxes on a wooden base at the Cities of Things workshop.",
      alt: "Hands hold a white remote control above a robot made of taped cardboard boxes on a wooden wheeled base, on a carpet of colored squares." },
  },
];

type Dated = { releasedAt: string; hold: boolean; path: string };
const aan = aanSite as unknown as { base: string; posts: Record<string, Dated> };

function Img({ p, className, sizes, eager }: { p: Pic; className?: string; sizes?: string; eager?: boolean }) {
  return (
    <img className={className} src={p.src} width={p.w} height={p.h} alt={p.alt} sizes={sizes}
      loading={eager ? "eager" : "lazy"} decoding="async" style={p.pos ? { objectPosition: p.pos } : undefined} {...(eager ? { fetchPriority: "high" as const } : {})} />
  );
}

export default function Page() {
  const today = hawaiiToday();
  const lane = publicPosts().filter((p) => p.series === "Tech From Here: NL");
  const live = (slug: string) => (slug ? lane.find((p) => p.slug === slug) : undefined);
  const aanAll = sourcePosts.filter((p) => p.series === "Dutch Design Week");
  const aanLive = aanAll
    .map((p) => ({ p, page: aan.posts[p.slug] }))
    .filter(({ page }) => page && !page.hold && page.releasedAt !== "" && page.releasedAt <= today)
    .sort((a, b) => b.page.releasedAt.localeCompare(a.page.releasedAt));
  const firstAan = aanLive[aanLive.length - 1];
  const essays = releasedDdwEssays();

  return (
    <CanonicalPage>
      <div className="rb-page ddw">
        {/* A. REC Rolling: the hook over footage. */}
        <header className="ddw-rec" aria-labelledby="ddw-h1">
          <Img p={HERO} className="ddw-rec-media" eager />
          <i className="ddw-corner tl" aria-hidden="true" /><i className="ddw-corner tr" aria-hidden="true" />
          <i className="ddw-corner bl" aria-hidden="true" /><i className="ddw-corner br" aria-hidden="true" />
          <span className="ddw-stamp rec" aria-hidden="true"><i />REC</span>
          <span className="ddw-stamp tc" aria-hidden="true">{HERO.tc}:00</span>
          <span className="ddw-stamp clip" aria-hidden="true">{HERO.card}</span>
          <div className="ddw-rec-in">
            <p className="rb-plaque lime">Case study · <b>Dutch Design Week 2026</b></p>
            <h1 id="ddw-h1">I filmed three days of Dutch Design Week. <span className="ddw-hl">It became months of posts.</span></h1>
            <p className="ddw-rec-lede">
              In October 2026 I covered Dutch Design Week in Eindhoven with a body camera and an iPhone. The footage became posts
              for two brands and maker interviews. Films come next.
            </p>
            <p className="ddw-disclosure">Press pass provided by Dutch Design Week. No payment, no review of this page.</p>
            <div className="rb-actions">
              <Link className="rb-btn" href="/contact">Bring me to your event →</Link>
              <a className="rb-link" href="/work-with-me">See every service →</a>
            </div>
          </div>
        </header>
        <p className="ddw-readout">
          October 17 to 19 · 15.6 h body-camera video · 1,893 photos · 553 sound bites
        </p>

        <section className="ddw-sec ddw-dark" aria-labelledby="ddw-cut">
          <div className="rb-w">
            <p className="rb-plaque lime">01 · <b>Cut to</b></p>
            <h2 id="ddw-cut">From the floor <span className="ddw-hl">to the feed.</span></h2>
            <p className="ddw-prose">
              The design side runs on RN Collins: 70 posts, one a day, from November 30, 2026 to February 7, 2027. Each is a
              carousel and a Reel, with its own page on this site and a public sources page.
            </p>
            <ol className="ddw-cuts">
              {CUTS.map((c) => {
                const post = live(c.slug);
                return (
                  <li key={c.postId}>
                    <figure className="ddw-frame">
                      <Img p={c} sizes="(max-width: 700px) 100vw, 60vw" />
                      <figcaption className="ddw-stamp-cap">{c.card} · {c.tc}</figcaption>
                    </figure>
                    <span className="ddw-cutto" aria-hidden="true">Cut to</span>
                    <div className="ddw-post">
                      <b>{c.title}</b>
                      <span>{c.who}</span>
                      {post ? (
                        <Link className="rb-link" href={`/p/${post.slug}`}>Read the post, {postDate(post.date)} →</Link>
                      ) : (
                        <span className="ddw-soon">On the schedule</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="rb-actions">
              <Link className="rb-btn alt" href="/p">See every post →</Link>
            </div>
          </div>
        </section>

        <section className="ddw-sec ddw-dark ddw-slate-sec" aria-labelledby="ddw-films">
          <div className="rb-w ddw-slate-wrap">
            <div>
              <p className="rb-plaque lime">02 · <b>Next on the schedule</b></p>
              <h2 id="ddw-films">One master film, <span className="ddw-hl">three day films.</span></h2>
              <p className="ddw-prose">
                The footage is planned as films for my YouTube channel, each three months after the day it shows.
                Each RN Collins post also has a long form written for The Polymath, my newsletter.
                {essays.length > 0 && (
                  <>
                    {" "}My {essays.length === 1 ? "essay" : `${essays.length} essays`} on the festival’s makers, venues and
                    editions {essays.length === 1 ? "is" : "are"} on <a className="inline" href="/writing/dutch-design-week">this site</a>.
                  </>
                )}
              </p>
            </div>
            <dl className="ddw-slate">
              <div><dt>Day film · October 17</dt><dd>Jan 17, 2027</dd></div>
              <div><dt>Day film · October 18</dt><dd>Jan 18, 2027</dd></div>
              <div><dt>Day film · October 19</dt><dd>Jan 19, 2027</dd></div>
              <div><dt>Master film · 35 to 40 min</dt><dd>Jan 25, 2027</dd></div>
            </dl>
          </div>
        </section>

        <Tape words={["Field footage", "Contact sheet", "Makers credited by name", "Posts for two brands", "Every claim sourced"]} />

        {/* B. The contact sheet and the makers. */}
        <section className="ddw-sec ddw-kraft" aria-labelledby="ddw-sheet">
          <div className="rb-w">
            <p className="rb-plaque">03 · <b>The contact sheet</b></p>
            <h2 id="ddw-sheet">Ten of 1,893 photos. <span className="ddw-hl">Each one went into a post.</span></h2>
            <p className="ddw-prose">
              Every photo is logged with its day and what it shows, so any post traces back to the file it came from.
            </p>
            <ul className="ddw-sheet">
              {SHEET.map((s) => (
                <li key={s.id}>
                  <a href={s.src} aria-label={`Open photo ${s.id} full size`}>
                    <Img p={s} sizes="(max-width: 700px) 50vw, 20vw" />
                  </a>
                  <span>{s.id} · {s.day}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ddw-sec ddw-kraft ddw-tight" aria-labelledby="ddw-makers">
          <div className="rb-w">
            <p className="rb-plaque">04 · <b>Makers</b></p>
            <h2 id="ddw-makers">The makers, <span className="ddw-hl">credited by name.</span></h2>
            <p className="ddw-prose">
              Everyone I filmed agreed to it. Every quote is checked against my footage before it runs.
            </p>
            <ul className="ddw-stamps">
              {STAMPS.map((s) => (
                <li key={s.n}>
                  <div className="ddw-stamp-card">
                    <Img p={s} sizes="(max-width: 700px) 50vw, 25vw" />
                    <span className="ddw-stamp-n" aria-hidden="true">{s.n}</span>
                    <b>{s.maker}</b>
                    <span>{s.work}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* C. Three days in Eindhoven: the photo essay. */}
        <section className="ddw-essay" aria-labelledby="ddw-days">
          <div className="rb-w">
            <p className="rb-plaque">05 · <b>Three days in Eindhoven</b></p>
            <h2 id="ddw-days">The festival ran October 17 to 25. <span className="ddw-hl">I covered the first three days.</span></h2>
          </div>
          {DAYS.map((d) => (
            <article key={d.n} className="ddw-day" aria-labelledby={`ddw-day-${d.n}`}>
              <div className="rb-w ddw-chap">
                <span className="ddw-chap-n" aria-hidden="true">{d.n}</span>
                <h3 id={`ddw-day-${d.n}`}><small>{d.day}</small>{d.title} <i>{d.second}</i></h3>
              </div>
              <figure className="ddw-bleed">
                <Img p={d.bleed} sizes="100vw" />
                <figcaption className="rb-w">{d.bleed.cap} <span>Photo: RN Collins</span></figcaption>
              </figure>
              {d.pair && (
                <div className="rb-w ddw-pair">
                  {d.pair.map((p) => (
                    <figure key={p.src}>
                      <Img p={p} sizes="(max-width: 700px) 100vw, 50vw" />
                      <figcaption>{p.cap} <span>Photo: RN Collins</span></figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </article>
          ))}
          <div className="rb-w ddw-aan">
            <p>
              The science ran on Ask a Neuroscientist, my science brand: {aanAll.length} posts on what work shown at the festival
              does to the brain, the senses, the body and living materials, from {longDate(aanAll[0].date)}. Each one has a public
              sources page.
              {firstAan && (
                <>
                  {" "}<a className="inline" href={`${aan.base}${firstAan.page.path}`} rel="noopener">Read the first one →</a>
                </>
              )}
            </p>
          </div>
        </section>

        {/* The ask, with B's receipt. */}
        <section className="ddw-sec ddw-dark ddw-hire" aria-labelledby="ddw-hire">
          <div className="rb-w ddw-hire-wrap">
            <div>
              <p className="rb-plaque lime">06 · <b>Work with me</b></p>
              <h2 id="ddw-hire">Bring me to <span className="ddw-hl">your event.</span></h2>
              <p className="ddw-prose big">
                I do the same for clients: photo and video on site, posts for every platform, sources pages and films. Most
                projects start at $3,000.
              </p>
              <div className="rb-actions">
                <Link className="rb-btn" href="/contact">Tell me about your event →</Link>
                <a className="rb-link" href="/media-kit">See every price →</a>
              </div>
            </div>
            <div className="ddw-receipt" role="group" aria-label="What three days at Dutch Design Week 2026 became">
              <p className="ddw-receipt-head">RN Collins · DDW 2026</p>
              <dl>
                <div><dt>Festival days covered</dt><dd>3</dd></div>
                <div><dt>Body-camera video</dt><dd>15.6 h</dd></div>
                <div><dt>Photos, each logged</dt><dd>1,893</dd></div>
                <div><dt>Sound bites, each logged</dt><dd>553</dd></div>
                <div><dt>RN Collins posts</dt><dd>70</dd></div>
                <div><dt>Ask a Neuroscientist posts</dt><dd>{aanAll.length}</dd></div>
                <div><dt>Day films and a master film</dt><dd>Jan 2027</dd></div>
                <div className="total"><dt>Most projects start at</dt><dd>$3,000</dd></div>
              </dl>
            </div>
          </div>
        </section>
      </div>
    </CanonicalPage>
  );
}
