import type { Metadata } from "next";
import { hasVcard } from "../../lib/vcard";
import { GITHUB_PROFILE, githubPublicRepos } from "../../lib/builds";
import hub from "../../data/links-hub.json";
import s from "../../components/specimen.module.css";
import { GalleryBar } from "../../components/gallery/gallery-bar";
import { outlets, pieceCount, siteAddr, siteHref, sites } from "../../lib/gallery";
import { journalArticles, journalName } from "../../lib/journal-articles";
import w from "./wwm.module.css";
import "../gallery-skin.css";

// Work with me, in the specimen design system (RN approved the brief Nov 18, 2026). Every pitch links this page.
// Service lines come from the proposal menu (names and descriptions only: prices stay in private proposals). The DDW
// 2026 case study now has its own page, /work/ddw-2026 (RN, Dec 10, 2026); the #ddw section is a short teaser that links it. RN approved the page, its wording included, on Nov 20, 2026.
// Audit (RN, Dec 1, 2026: "audit work with me page creative direction and copy each word"): the offer leads, proof
// (real counts and site screenshots) comes before the services, the Hawaiʻi Tech Week field kit is the live case study
// while the DDW posts are still scheduled, and every section ends with a way to get in touch.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Work with me",
  description: `RN Collins, ${hub.title}. Science content, COO work and help using AI for brands, institutions and founders: brand direction, content strategy, production, operations and management.`,
  alternates: { canonical: "/work-with-me" },
};

// Contact route (RN, Dec 10, 2026): Instagram DMs first, then LinkedIn, then /contact. No email on the page.
const INSTAGRAM = "https://www.instagram.com/rn_collins/";

const SERVICES = [
  { name: "Brand direction", what: "A workshop, voice and visual direction, and a one-page brand guide for science content." },
  { name: "Content strategy", what: "Content pillars, a 3-, 6- or 12-month calendar, a platform plan, a map of what you already have, and the measures that show it's working." },
  { name: "Content production", what: "Reels, carousels, single-image posts, articles, newsletters, animation, videos made from old documents or archives, photography and voiceover in my voice. Every one is fact-checked, and every image's license is recorded. You can post what you buy on your own channels for 2 years." },
  { name: "Content operations", what: "Ready-to-post kits for each platform, scheduling set-up, license audits, workflow design, a brand kit and templates, and training for your team." },
  { name: "Account management", what: "I run your accounts each week: replies to your community on business days, scheduling and a basic monthly report." },
  { name: "Research and verification", what: "Evidence briefs, literature scans, claims and source audits, research reports and white papers, and fact-checking of work you already have." },
  { name: "Sites and interactive work", what: "Resource pages and hubs, event microsites and field kits, interactive explainers, searchable directories, source monitors, and courses built from your product." },
  { name: "Talks, workshops and courses", what: "Keynotes and talks, workshops, panel moderation, curriculum modules and online courses." },
  { name: "Event coverage and film", what: "On-site coverage for one day or a whole event, launch videos, and short documentaries with cuts for every platform." },
  { name: "AI integration", what: "I choose the AI tools that fit your work, set up how your team uses them, and check what the AI writes against its sources before anything goes out." },
  { name: "COO for your business", what: "I work as a COO for small businesses and creatives, and set up the tools, steps and people that keep the work running." },
  { name: "Licensing", what: "You can license explainers, carousels and episodes I've already made, for use on your channels." },
  { name: "Sponsoring my media", what: "Sponsor a short video on my channels, a slot in The Polymath, or a founding partnership. It's in my voice and labeled Ad." },
];

const PROCESS = [
  { step: "Brief", what: "We agree what the work is for, who it's for and what counts as done." },
  { step: "Capture with consent", what: "Photo, video and interviews on site. Makers are credited by name, and no visitor is shown as a subject without their consent." },
  { step: "Science check", what: "Every claim is checked against its primary source, and each post carries a public sources page." },
  { step: "Approval", what: "For work on your channels, you approve every piece, with two revision rounds. For work on my channels, you check the facts and any legal claims about your own product, and every sponsored post is labeled Ad." },
  { step: "Publish", what: "Ready-to-post kits for each platform, scheduled to the plan." },
  { step: "Report", what: "What went out, where, and how it did, with the date of every figure." },
];


export default function WorkWithMePage() {
  const htw = sites.find((x) => x.host === "htw-field-kit");
  const shown = sites.filter((x) => x.host !== "htw-field-kit" && !x.path).slice(0, 3);
  const ddwKit = sites.find((x) => x.host === "fk-ddw-2026");
  return (
    <>
    <GalleryBar room="Work with me · Commissions open" />
    <main className={`${s.page} glskin wwm`}>
      <div className={s.wide}>
        <header className={s.plate}>
          <p className={s.label}>Work with me · RN Collins</p>
          <h1 className={s.hero}>Science content and AI help, <em>checked to the source</em>.</h1>
          <p className={s.title}>{hub.title}</p>
          <p className={s.lede}>I make confusing rules, science and tools easier to understand and use.</p>
          <p className={s.lede}>I turn knowledge into content across social media platforms and sites I’ve built for institutions, brands and founders. I also work as a COO for small businesses and creatives, and help them use AI.</p>
          <div className={w.ctas}>
            <a className={w.cta} href="#contact">Tell me about your project</a>
            {hasVcard() && <a className={`${w.cta} ${w.alt}`} href="/rn-collins-card.vcf" download="RN-Collins.vcf">Save my contact</a>}
          </div>
        </header>

        <section className={`${s.section} ${s.split}`} aria-labelledby="proof">
          <h2 id="proof" className={s.label}>Proof</h2>
          <div>
            <p className={s.headline}>What I’ve made so far.</p>
            <ul className={w.proof}>
              <li><b>48</b><span>live projects I built, plus 11 in progress (as of Dec 22, 2026), from law libraries to field kits</span></li>
              <li><b>{pieceCount}</b><span><a href="/writing">published pieces</a> across magazines and journals</span></li>
              <li><b>{githubPublicRepos}</b><span><a href={GITHUB_PROFILE} rel="noopener">public code projects</a> on GitHub</span></li>
            </ul>
            <p className={w.pubs}>
              <span>Published in</span>
              {[...outlets.map(([o, n]) => ({ o, n })), { o: journalName, n: journalArticles.length }].map(({ o, n }) => (
                <b key={o}>{o} <i>{n}</i></b>
              ))}
            </p>
            <ul className={w.wins}>
              {shown.map((x) => (
                <li key={x.host}>
                  <a className={w.win} href={siteHref(x)} rel="noopener">
                    <span className={w.chrome} aria-hidden="true"><i /><i /><i /><span>{x.host}.vercel.app</span></span>
                    <img src={`/previews/${x.host}.jpg`} alt={`${x.title}, home page`} loading="lazy" decoding="async" />
                    <span className={w.winT}>{x.title}</span>
                    <span className={w.winN}>{x.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${s.section} ${s.split}`} aria-labelledby="services">
          <h2 id="services" className={s.label}>Services</h2>
          <div>
            <p className={s.headline}>Here is everything I do for clients. Hire me for one service, or several.</p>
            <ol className={s.entries}>
              {SERVICES.map((x) => (
                <li key={x.name} className={s.reveal}>
                  <div>
                    <h3 className={s.entryTitle}>{x.name}</h3>
                    <p className={s.entryText}>{x.what}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={s.evidence}>Single pieces start at $250 and projects at $3,000, and a 90-minute strategy session is $450. Each project gets a written proposal with its price. <a href="/media-kit">See every price in my media kit</a>, or <a href="#contact">tell me about yours</a>.</p>
          </div>
        </section>

        <section className={`${s.section} ${s.split}`} aria-labelledby="process">
          <h2 id="process" className={s.label}>How it works</h2>
          <div>
            <p className={s.headline}>Brief, capture, check, approve, publish, report.</p>
            <ol className={s.entries}>
              {PROCESS.map((x) => (
                <li key={x.step} className={s.reveal}>
                  <div>
                    <h3 className={s.entryTitle}>{x.step}</h3>
                    <p className={s.entryText}>{x.what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${s.section} ${s.split} ${s.aan}`} aria-labelledby="ddw">
          <h2 id="ddw" className={s.label}>Case studies</h2>
          <div className={s.prose}>
            {htw && (
              <>
                <p className={s.headline}>{htw.title}</p>
                <p>{htw.note}</p>
                <a className={`${w.win} ${w.case}`} href={`https://${htw.host}.vercel.app`} rel="noopener">
                  <span className={w.chrome} aria-hidden="true"><i /><i /><i /><span>{htw.host}.vercel.app</span></span>
                  <img src={`/previews/${htw.host}.jpg`} alt={`${htw.title}, home page`} loading="lazy" decoding="async" />
                  <span className={w.winT}>Open the field kit</span>
                </a>
              </>
            )}
            <p className={s.headline} style={{ marginTop: "var(--s4)" }}>Dutch Design Week 2026, Eindhoven</p>
            <p>I filmed three days of Dutch Design Week. It became months of posts for two brands and maker interviews, with films next and every claim sourced.</p>
            {ddwKit?.path && (
              // The DDW archive: my own photos as a scroll story (RN approved it to go live, Dec 11, 2026).
              <a className={`${w.win} ${w.case}`} href={ddwKit.path}>
                <span className={w.chrome} aria-hidden="true"><i /><i /><i /><span>{siteAddr(ddwKit)}</span></span>
                <img src={`/previews/${ddwKit.host}.jpg`} alt={`${ddwKit.title}, top of the page`} loading="lazy" decoding="async" />
                <span className={w.winT}>Open the Dutch Design Week archive</span>
              </a>
            )}
            <a className={`${w.cta} ${w.alt}`} href="/work/ddw-2026">Read the case study</a>
          </div>
        </section>

        <section className={`${s.section} ${s.split}`} aria-labelledby="contact">
          <h2 id="contact" className={s.label}>Get in touch</h2>
          <div>
            <p className={s.headline}>Tell me about your project.</p>
            <p className={s.evidence} style={{ marginBottom: "var(--s2)" }}>Send what it’s for, who it’s for and when you need it.</p>
            <ul className={s.rows}>
              <li>
                <a className={s.row} href={INSTAGRAM} rel="noopener">
                  <span className={s.rowLabel}>Message me on Instagram</span>
                  <span className={s.rowNote}>@rn_collins, the quickest reply</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className={s.row} href={hub.linkedin.url} rel="noopener">
                  <span className={s.rowLabel}>Message me on LinkedIn</span>
                  <span className={s.rowNote}>introductions and business</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className={s.row} href="/contact">
                  <span className={s.rowLabel}>All the ways to reach me</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className={s.row} href={GITHUB_PROFILE} rel="noopener">
                  <span className={s.rowLabel}>My code on GitHub</span>
                  <span className={s.rowNote}>I build in the open: {githubPublicRepos} public projects</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className={s.row} href="/links">
                  <span className={s.rowLabel}>All links</span>
                  <span className={s.rowNote}>Ask a Neuroscientist, RN Selected Work, The Polymath</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
            {hasVcard() && <a className={`${w.cta} ${w.alt}`} style={{ marginTop: 22 }} href="/rn-collins-card.vcf" download="RN-Collins.vcf">Save my contact</a>}
          </div>
        </section>

        <footer className={s.foot}>
          <p>RN Collins · <a href="/">RN Selected Work</a> · Ask a Neuroscientist is education, not medical advice.</p>
        </footer>
      </div>
    </main>
    </>
  );
}
