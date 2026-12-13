import type { Metadata } from "next";
import Link from "next/link";
import { CanonicalPage } from "../../../components/canonical-page";
import { Tape } from "../../../components/brand/brand-parts";
import { CaseFigures, CaseHero, CaseSection, CaseStats, CaseTiles, type CaseFigure } from "../../../components/case-study";
import { publicPosts, longDate as postDate } from "../../../lib/post-pages";
import { sourcePosts, longDate } from "../../../lib/aan-sources";
import { releasedDdwEssays } from "../../../lib/ddw-essays";
import { hawaiiToday } from "../../../lib/releases";
import aanSite from "../../../data/aan-site.json";

// Dutch Design Week 2026 case study (RN, Dec 10, 2026, multiple choice: "Give DDW its own page (Recommended)", then
// "what is the ddw case study?? make sure it gets fulll content desk audit + full site desks audit"). It covers RN's
// whole DDW body of work so a client can see what to hire her for. Every number has a source in the studio report
// reports/for_rn/DDW-CASE-STUDY-AUDIT-2026-12-10.md. Counts that change (AaN posts, live posts, essays) come from the
// site's own data, so they move with the schedule. Only RN's own photos are used; no DDW Flickr or press photos.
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
const PHOTO = "Photo: RN Collins";
const FIGURES: CaseFigure[] = [
  {
    src: `${IMG}/biodesign-warehouse.jpg`, w: 900, h: 1200, credit: PHOTO,
    alt: "A crowd of visitors in a dark hall under scaffolding and ducts. Signs read Welcome to the Biodesign Warehouse and Microbial Service Desk, above shelves of glass jars.",
    caption: "The Biodesign Warehouse, curated by Emma van der Leest and designed by Hilde Koenders.",
  },
  {
    src: `${IMG}/novya-flask.jpg`, w: 900, h: 1200, credit: PHOTO,
    alt: "A large lab flask of purple liquid and two spools of lilac-dyed yarn on a white table, under clear domes, with a printed card in front.",
    caption: "Novya Biotech’s purple-blue color, made by engineered yeast.",
  },
  {
    src: `${IMG}/atelier-fig-tartlets.jpg`, w: 900, h: 1200, credit: PHOTO,
    alt: "Small tartlets topped with violet petals and curls of green on a glossy brown tray cut into a lattice.",
    caption: "Tartlets on a cut grid at Atelier Fig.’s breakfast inside Fringe.",
  },
  {
    src: `${IMG}/when-tree-types-matter.jpg`, w: 900, h: 1200, credit: PHOTO,
    alt: "Three wooden stools, each braced differently: one on a white plinth with blue braces, two on the wall above with green and yellow braces. The plinth label reads When Tree Types Matter, Hironori Yoshida and Maria Larsson.",
    caption: "When Tree Types Matter, by Hironori Yoshida and Maria Larsson.",
  },
];

const ELINE: CaseFigure = {
  src: `${IMG}/eline-laauwen-glass-brace.jpg`, w: 1280, h: 720, credit: "Photo: RN Collins, a frame from my body camera",
  alt: "Glass artist Eline Laauwen, in black with a red belt, talks with open hands beside a clear glass back brace with branching red lines on a metal stand. A white board of small glass pieces under her name stands behind her.",
  caption: "Eline Laauwen beside her glass back brace at Piet Hein Eek.",
};

// RN Collins DDW lane posts shown as covers: ones the photo desk checked for this page (no children in frame). A cover
// shows only once its /p page is public.
const FEATURED = [
  "glass-spine-cost-of-standing-still", "two-days-on-one-jacket", "made-to-be-held",
  "a-spine-of-metals", "a-cut-grid-at-breakfast", "anatomy-class-microbes-made-of-clay", "kill-release-or-tag-hornet-trap",
];

const STEPS: [string, string][] = [
  ["I went as accredited press.", "Dutch Design Week gave me a press pass. There was no payment, and no one at the festival reviewed the posts."],
  ["Everyone I filmed agreed to it.", "Makers are credited by name."],
  ["Every file went into one ledger.", "Each photo and clip has its day and what it shows, so any post traces back to the file it came from."],
  ["Every claim has a source.", "Each one is checked against its primary source, and each post links a public sources page."],
  ["Design and science went to different brands.", "The makers and materials ran on RN Collins. The brain and body ran on Ask a Neuroscientist."],
];

type Dated = { releasedAt: string; hold: boolean; path: string };
const aan = aanSite as unknown as { base: string; posts: Record<string, Dated> };

export default function Page() {
  const today = hawaiiToday();
  const lane = publicPosts().filter((p) => p.series === "Tech From Here: NL");
  const tiles = FEATURED.map((slug) => lane.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({
      href: `/p/${p.slug}`, img: `/p/${p.slug}/slides/${p.slides[0].file}`, w: p.slides[0].w, h: p.slides[0].h,
      alt: p.slides[0].alt, title: p.title, meta: postDate(p.date),
    }));
  const aanAll = sourcePosts.filter((p) => p.series === "Dutch Design Week");
  const aanLive = aanAll
    .map((p) => ({ p, page: aan.posts[p.slug] }))
    .filter(({ page }) => page && !page.hold && page.releasedAt !== "" && page.releasedAt <= today)
    .sort((a, b) => b.page.releasedAt.localeCompare(a.page.releasedAt));
  const essays = releasedDdwEssays();

  return (
    <CanonicalPage>
      <div className="rb-page">
        <CaseHero
          plaque="Case study · Dutch Design Week 2026"
          code="17.10.26"
          title="I filmed three days of Dutch Design Week."
          highlight="It became months of posts."
          lede="In October 2026 I covered Dutch Design Week in Eindhoven with a body camera and an iPhone. The footage became posts for two brands and maker interviews. Films come next."
          disclosure="Press pass provided by Dutch Design Week. No payment, no review of this page."
          actions={
            <>
              <Link className="rb-btn" href="/contact">Bring me to your event →</Link>
              <a className="rb-link" style={{ color: "var(--rb-lime)" }} href="/field-kits/ddw-2026">Walk my DDW photo archive →</a>
              <a className="rb-link" style={{ color: "var(--rb-lime)" }} href="/work-with-me">See every service →</a>
            </>
          }
        />

        <Tape words={["Field footage", "Posts for two brands", "Maker interviews", "Films", "Every claim sourced"]} />

        <CaseSection id="captured" n="01" plaque="What I captured" title="Three days," second="logged file by file." tone="lime">
          <div className="rb-case-prose">
            <p>
              The festival ran from October 17 to 25, 2026. I covered its first three days, from the Saturday to a Monday
              workshop with Cities of Things at Stadslab.
            </p>
          </div>
          <CaseStats
            stats={[
              { n: "3", what: "festival days I covered, October 17 to 19" },
              { n: "15.6", what: "hours of body-camera video" },
              { n: "1,893", what: "photos, each logged with its day and what it shows" },
              { n: "553", what: "sound bites, each logged with its speaker and timecode" },
            ]}
          />
          <CaseFigures figures={FIGURES} />
        </CaseSection>

        <CaseSection id="rn-collins" n="02" plaque="The RN Collins posts" title="70 posts," second="one a day.">
          <div className="rb-case-prose">
            <p>
              The design side runs on RN Collins: the makers, the materials and what I saw on the floor. The 70 posts go out
              one a day from November 30, 2026 to February 7, 2027. Each is a carousel and a Reel, with its own page on this
              site and a public sources page.
            </p>
          </div>
          {tiles.length > 0 && <CaseTiles tiles={tiles} />}
          <div className="rb-actions">
            <Link className="rb-btn alt" href="/p">See every post →</Link>
          </div>
        </CaseSection>

        <CaseSection id="aan" n="03" plaque="The science posts" title="The science ran on" second="Ask a Neuroscientist." tone="blue">
          <div className="rb-case-prose">
            <p>
              {aanAll.length} posts on Ask a Neuroscientist, my science brand, explain what work shown at the festival does to
              the brain, the senses, the body and living materials. They started on {longDate(aanAll[0].date)}, and each one has a public
              sources page.
            </p>
          </div>
          {aanLive.length > 0 && (
            <ul className="rb-rows">
              {aanLive.map(({ p, page }) => (
                <li key={p.slug}>
                  <a href={`${aan.base}${page.path}`} rel="noopener">
                    <b>{p.title}</b>
                    <span>{longDate(page.releasedAt)} · Ask a Neuroscientist</span>
                    <i aria-hidden="true">→</i>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </CaseSection>

        <CaseSection id="interviews" n="04" plaque="Maker interviews" title="Makers," second="in their own words.">
          <div className="rb-case-prose">
            <p>
              On my first evening I recorded an after-hours interview with glass artist Eline Laauwen at her Universal rhythms
              stand at Piet Hein Eek. Over the three days I also recorded makers, curators and guides at their stands and on
              press tours.
            </p>
            <p>Every quote is checked against the recording before it runs.</p>
          </div>
          <CaseFigures figures={[ELINE]} />
        </CaseSection>

        <CaseSection id="films" n="05" plaque="The films" title="One master film," second="three day films." tone="lime">
          <div className="rb-case-prose">
            <p>
              The footage is planned as films for my YouTube channel. A film for each day I was there is set for January 17,
              18 and 19, 2027, three months after each day. A 35 to 40 minute master film with everything I filmed is set for
              January 25, 2027.
            </p>
            <p>
              Each RN Collins post also has a long form written for The Polymath, my newsletter.
              {essays.length > 0 && (
                <>
                  {" "}My {essays.length === 1 ? "essay" : `${essays.length} essays`} on the festival’s makers, venues and
                  editions {essays.length === 1 ? "is" : "are"} on <a className="inline" href="/writing/dutch-design-week">this site</a>.
                </>
              )}
            </p>
          </div>
        </CaseSection>

        <CaseSection id="method" n="06" plaque="How I worked" title="Checked before" second="it went out.">
          <ol className="rb-steps">
            {STEPS.map(([step, detail]) => (
              <li key={step}>
                <span>
                  <b>{step}</b> {detail}
                </span>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id="hire" n="07" plaque="Work with me" title="Bring me to" second="your event." tone="ink">
          <p className="rb-lede">
            I do the same for clients: photo and video on site, posts for every platform, sources pages and films. Event
            coverage starts at $3,000 a day.
          </p>
          <div className="rb-actions">
            <Link className="rb-btn" href="/contact">Tell me about your event →</Link>
            <a className="rb-link" style={{ color: "var(--rb-lime)" }} href="/media-kit">See every price →</a>
          </div>
        </CaseSection>
      </div>
    </CanonicalPage>
  );
}
