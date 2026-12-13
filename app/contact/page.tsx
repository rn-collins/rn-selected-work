import type { Metadata } from "next";
import Link from "next/link";
import { SocialRow } from "../../components/social-row";
import { CanonicalPage } from "../../components/canonical-page";
import { Plaque, RecFrame, Tape } from "../../components/brand/brand-parts";
import { hasVcard } from "../../lib/vcard";
import hub from "../../data/links-hub.json";

// Start a conversation, rewritten in RN's voice and rebuilt on the brand layer (RN, Dec 10, 2026: "i hate ... the
// start a conversation pages that needs complete review of copy as well creative design"). The contact route is the one
// already decided: DMs on Instagram (@rn_collins) first, LinkedIn for introductions and business (RN, Nov 10: "i can
// absolutely be reached there"). No address or phone number is printed here. Reply time is the Dec 1 media kit's
// "Within 5 business days". Audit and desk sign-off: docs/SITE-BRAND-AUDIT-2026-12-10.md.
// Hero is RN's own pick, word for word (Dec 10, on the old "Send me what's stuck" hero: "that limits hat i can do"). The
// page welcomes every kind of ask: new projects and ideas, collaborations, paid content partnerships and pitches,
// speaking and teaching, and problems.
const description =
  "Bring me the idea, the project or the problem. A new project, a collaboration, a paid content partnership, a talk or a class. DMs are open on Instagram and LinkedIn, and I reply within 5 business days.";

const OG = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "RN Collins: TIL, but every fact has a source. Storytelling strategy, content production, operations and AI integration." };

export const metadata: Metadata = {
  title: "Start a conversation",
  description,
  alternates: { canonical: "/contact" },
  // A page-level openGraph replaces the root one, so the site card is named here or the link preview goes blank.
  openGraph: { title: "Start a conversation · RN Collins", description, url: "/contact", images: [OG] },
  twitter: { card: "summary_large_image", title: "Start a conversation · RN Collins", description, images: [OG] },
};

const ASK = [
  { q: "What is it?", a: "An idea, a project, a partnership, a talk, a class or a problem, in your own words." },
  { q: "Who’s it for?", a: "Your organization, your audience, a room of students or the people you want to reach." },
  { q: "Why now?", a: "A launch, an event, a date on the calendar, or something that changed." },
  { q: "What do you have so far?", a: "Notes, research, a budget range, a first try, or nothing yet. It tells me where to start." },
];

const NEXT: [string, string][] = [
  ["I read it and tell you if I’m the right fit.", "If I’m not, I say so, and I reply within 5 business days either way."],
  ["If I am, we talk for 20 minutes.", "We find the story worth telling and how I’d make it."],
  ["You get a written proposal.", "Deliverables, dates and the price. Scope is agreed before any paid work starts."],
  ["Some work needs a licensed professional.", "Legal advice, clinical judgment or a compliance opinion: I’ll tell you, instead of working around it."],
];

const INSTAGRAM = "https://www.instagram.com/rn_collins/";

export default function Page() {
  return (
    <CanonicalPage>
      <div className="rb-page">
        <header className="rb-hero">
          <div className="rb-w">
            <RecFrame code="00:00:00:01">
              <p className="rb-who">Start a conversation · RN Collins</p>
              <h1>
                Bring me the idea, the project or the problem. <span className="rb-hl">I’ll tell you how I’d make it.</span>
              </h1>
              <p className="rb-lede">
                A new project, a collaboration, a paid content partnership, a talk or a class, or something that won’t
                move. You don’t need a brief or a budget yet. Tell me what it is, who it’s for and why now.
              </p>
              <div className="rb-actions">
                <a className="rb-btn" href={INSTAGRAM} rel="noopener">Message me on Instagram →</a>
                <a className="rb-link" style={{ color: "var(--rb-lime)" }} href={hub.linkedin.url} rel="noopener">Or message me on LinkedIn →</a>
              </div>
            </RecFrame>
          </div>
        </header>

        <Tape words={["DMs are open", "Instagram @rn_collins", "LinkedIn", "A reply within 5 business days", "Fit or not, you’ll know"]} />

        <section className="rb-sec lime" aria-labelledby="send">
          <div className="rb-w">
            <Plaque n="01">What to send</Plaque>
            <h2 id="send">
              Four answers <i>and you’re done.</i>
            </h2>
            <p className="rb-lede">Have a brief, a deck or a pitch already? Send it too.</p>
            <ul className="rb-grid">
              {ASK.map((x) => (
                <li key={x.q} className="rb-card">
                  <h3>{x.q}</h3>
                  <p>{x.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rb-sec" aria-labelledby="next">
          <div className="rb-w">
            <Plaque n="02">What happens next</Plaque>
            <h2 id="next">
              First, I decide <i>if I’m the right fit.</i>
            </h2>
            <ol className="rb-steps">
              {NEXT.map(([step, detail]) => (
                <li key={step}>
                  <span>
                    <b>{step}</b> {detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rb-sec blue" aria-labelledby="reach">
          <div className="rb-w">
            <Plaque n="03">Where to reach me</Plaque>
            <h2 id="reach">
              DMs are <i>open.</i>
            </h2>
            <p className="rb-lede">Instagram is the quickest. LinkedIn works well for introductions and business.</p>
            <ul className="rb-rows">
              <li>
                <a href={INSTAGRAM} rel="noopener">
                  <b>Message me on Instagram</b>
                  <span>@rn_collins · the quickest reply</span>
                  <i aria-hidden="true">→</i>
                </a>
              </li>
              <li>
                <a href={hub.linkedin.url} rel="noopener">
                  <b>Message me on LinkedIn</b>
                  <span>introductions and business</span>
                  <i aria-hidden="true">→</i>
                </a>
              </li>
              {hasVcard() && (
                <li>
                  <a href="/rn-collins-card.vcf" download="RN-Collins.vcf">
                    <b>Save my contact</b>
                    <span>a contact card for your phone</span>
                    <i aria-hidden="true">↓</i>
                  </a>
                </li>
              )}
              <li>
                <Link href="/links">
                  <b>See all my links</b>
                  <span>Ask a Neuroscientist, The Polymath and every account</span>
                  <i aria-hidden="true">→</i>
                </Link>
              </li>
            </ul>
            <div style={{ marginTop: 26 }}>
              <SocialRow set="rn" />
            </div>
          </div>
        </section>

        <section className="rb-sec ink" aria-labelledby="first">
          <div className="rb-w">
            <Plaque n="04" lime>Look first</Plaque>
            <h2 id="first">
              See the work <i>before you write.</i>
            </h2>
            <p className="rb-sub">
              Services are on <Link className="inline" href="/work-with-me">Work with me</Link>, and every price is in{" "}
              <a className="inline" href="/media-kit">my media kit</a>. Everything
              I’ve built, with its status, is on <Link className="inline" href="/builds">the builds page</Link>, and{" "}
              <Link className="inline" href="/practice">How I work</Link> shows the method.
            </p>
            <div className="rb-actions">
              <Link className="rb-btn" href="/for-organizations">See what I do for organizations →</Link>
            </div>
          </div>
        </section>
      </div>
    </CanonicalPage>
  );
}
