import type { Metadata } from "next";
import Link from "next/link";
import { CanonicalPage } from "../../components/canonical-page";
import { Plaque, RecFrame, Tape } from "../../components/brand/brand-parts";
import { pieceCount } from "../../lib/gallery";
import { GITHUB_PROFILE, githubPublicRepos } from "../../lib/builds";

// For organizations, rewritten in RN's voice and rebuilt on the brand layer (RN, Dec 10, 2026: "i hate the for
// organizations page ... needs complete review of copy as well creative design"). Offers and prices are lines of the
// Dec 1, 2026 media kit (/media-kit), the current rate card. The Culturalyst example and the limits (no legal advice,
// clinical judgment or compliance opinions) carry over from the page this replaces. Audit and desk sign-off:
// docs/SITE-BRAND-AUDIT-2026-12-10.md.
const description =
  "Strategy, content and operations for institutions, brands and founders, from a neuroscientist, builder, producer and knowledge content creator who sources every fact. Single pieces from $250, projects from $3,000.";

const OG = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "RN Collins: TIL, but every fact has a source. Storytelling strategy, content production, operations and AI integration." };

export const metadata: Metadata = {
  title: "For organizations",
  description,
  alternates: { canonical: "/for-organizations" },
  // A page-level openGraph replaces the root one, so the site card is named here or the link preview goes blank.
  openGraph: { title: "For organizations · RN Collins", description, url: "/for-organizations", images: [OG] },
  twitter: { card: "summary_large_image", title: "For organizations · RN Collins", description, images: [OG] },
};

const OFFERS = [
  {
    name: "Strategy",
    what: "A 90-minute working session with written next steps. Want me in your corner every month? Two sessions a month plus written feedback, up to 12 hours a month. Need more? Up to 7 hours a week is $4,600 a month, and up to 15 hours a week is $9,900.",
    price: "$450 a session · from $2,000 a month",
  },
  {
    name: "Content",
    what: "Reels, carousels, articles, newsletters, animation, archive videos and short documentaries, researched and sourced. Campaigns and monthly plans too. The launch bundle is one video for every platform, a carousel, a Story set and a post on my personal page.",
    price: "Launch bundle $3,500",
  },
  {
    name: "AI integration and operations",
    what: "I work as your COO and help you use AI. I pick the tools, set up the steps and the team around them, and check what the AI writes against the sources before anything goes out. Three sizes: up to 12 hours a month for $2,000, up to 7 hours a week for $4,600, or up to 15 hours a week for $9,900.",
    price: "$3,500 setup · from $2,000 a month",
  },
  {
    name: "Sites and interactive work",
    what: "A resource page, an event field kit people use on site, or a full resource hub. Each one ships with its sources, accessibility checks and a handover.",
    price: "From $3,000",
  },
  {
    name: "Licensing",
    what: "Every piece made for you includes 2 years on your own channels. Already-made explainers, carousels or episodes of mine can be licensed for your channels too.",
    price: "$600 a year",
  },
  {
    name: "Sponsoring my media",
    what: "Sponsor a short video on my channels, a slot in The Polymath, or a founding partnership. It's in my voice and labeled Ad.",
    price: "From $250",
  },
];

const STEPS: [string, string][] = [
  ["You send the goal, the timing and a budget range.", "No brief needed. Tell me what you want people to know, do or feel."],
  ["We talk for 20 minutes.", "We find the story worth telling, and whether I'm the one to tell it."],
  ["You get a written proposal.", "Deliverables, dates and the price, before any paid work starts."],
  ["We sign, you pay the deposit, I get to work.", "Research first, then production."],
  ["You check every fact about yourself.", "Nothing about you goes out until you've read it."],
  ["It goes out, and you see how it did.", "Every platform carries a disclosure, and a results report lands within 14 days."],
];

export default function Page() {
  return (
    <CanonicalPage>
      <div className="rb-page">
        <header className="rb-hero">
          <div className="rb-w">
            <RecFrame code="00:00:03:00">
              <p className="rb-who">RN Collins · Neuroscientist, builder, producer and knowledge content creator</p>
              <h1>
                Your team knows <span className="rb-hl">more than your feed shows.</span>
              </h1>
              <p className="rb-lede">
                I turn knowledge into content across social media platforms and sites I’ve built for institutions,
                brands and founders. I also work as a COO for small businesses and creatives, and help them use AI.
              </p>
              <div className="rb-actions">
                <Link className="rb-btn" href="/contact">Tell me about your project →</Link>
                <a className="rb-link" style={{ color: "var(--rb-lime)" }} href="/media-kit">See every price →</a>
              </div>
            </RecFrame>
          </div>
        </header>

        <Tape words={["Strategy", "Content", "AI integration", "Sites", "Every fact has a source", "Projects from $3,000"]} />

        <section className="rb-sec lime" aria-labelledby="offer">
          <div className="rb-w">
            <Plaque n="01">What I do</Plaque>
            <h2 id="offer">
              Strategy, content, <i>AI integration and sites.</i>
            </h2>
            <p className="rb-lede">Hire me for one part, or for the whole run from idea to report.</p>
            <ul className="rb-grid">
              {OFFERS.map((o) => (
                <li key={o.name} className="rb-card">
                  <h3>{o.name}</h3>
                  <p>{o.what}</p>
                  <span className="price">{o.price}</span>
                </li>
              ))}
            </ul>
            <div className="rb-actions">
              <a className="rb-btn alt" href="/media-kit">See the full rate card →</a>
            </div>
          </div>
        </section>

        <section className="rb-sec" aria-labelledby="how">
          <div className="rb-w">
            <Plaque n="02">How it runs</Plaque>
            <h2 id="how">
              You see every fact <i>before it goes out.</i>
            </h2>
            <ol className="rb-steps">
              {STEPS.map(([step, detail]) => (
                <li key={step}>
                  <span>
                    <b>{step}</b> {detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rb-sec blue" aria-labelledby="receipts">
          <div className="rb-w">
            <Plaque n="03">Receipts</Plaque>
            <h2 id="receipts">
              Open the work <i>before you hire me.</i>
            </h2>
            <ul className="rb-proof">
              <li>
                <b>48</b>
                live projects I built, plus 11 in progress (as of Dec 22, 2026), from a law library to a field kit. <Link className="inline" href="/work">See them</Link>
              </li>
              <li>
                <b>{pieceCount}</b>
                published pieces in magazines and journals. <Link className="inline" href="/writing">Read them</Link>
              </li>
              <li>
                <b>{githubPublicRepos}</b>
                public code projects. I build in the open. <a className="inline" href={GITHUB_PROFILE} rel="noopener">Open GitHub</a>
              </li>
            </ul>
            <div className="rb-grid two" style={{ marginTop: 44 }}>
              <div className="rb-label">
                <b>Made for one reader: Culturalyst</b>
                <span className="mono">RN Collins · 2026 · example</span>
                <p>
                  I researched Culturalyst, picked the work of mine that fit, mapped where I could help, and built a
                  four-part site for a better first conversation. I started it on my own. Culturalyst didn’t
                  commission it, and it wasn’t made on their behalf.
                </p>
                <p style={{ marginTop: 10 }}>
                  <Link className="inline" href="/for/culturalyst">Open the Culturalyst example →</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rb-sec" aria-labelledby="fit">
          <div className="rb-w">
            <Plaque n="04">Fit</Plaque>
            <h2 id="fit">
              Where I fit, <i>and where I don’t.</i>
            </h2>
            <div className="rb-grid two">
              <div className="rb-card">
                <h3>A good fit</h3>
                <p>
                  You have research, expertise or a product that people don’t get yet. You need it on social, on a
                  site or in a room, and it has to be right. Or you want AI in your work without it making things up.
                </p>
              </div>
              <div className="rb-card">
                <h3>Not a fit</h3>
                <p>
                  You already know exactly what to build and you have someone to build it. Tell me, and I’ll say so in
                  my first reply. If the work needs a licensed professional (legal advice, clinical judgment, a compliance
                  opinion), I’ll say that too instead of taking it on.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rb-sec ink" aria-labelledby="start">
          <div className="rb-w">
            <Plaque n="05" lime>Start</Plaque>
            <h2 id="start">
              Bring me the thing <i>nobody’s explained well yet.</i>
            </h2>
            <p className="rb-sub">
              Single pieces start at $250 and projects at $3,000, and a 90-minute strategy session is $450. Each project gets a written
              proposal with its price.
            </p>
            <p className="rb-note">Everything here is made by me. I do the same for clients: strategy, content, AI integration and operations. DMs are open.</p>
            <div className="rb-actions">
              <Link className="rb-btn" href="/contact">Tell me about your project →</Link>
              <Link className="rb-link" style={{ color: "var(--rb-lime)" }} href="/work-with-me">See services and case studies →</Link>
            </div>
          </div>
        </section>
      </div>
    </CanonicalPage>
  );
}
