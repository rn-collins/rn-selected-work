import type { Metadata } from "next";
import { GENERAL_LABEL, hasVcard } from "../../lib/vcard";
import { showable } from "../../lib/private-name";
import { GITHUB_PROFILE, publicCodeCount } from "../../lib/builds";
import aanSite from "../../data/aan-site.json";
import hub from "../../data/links-hub.json";
import { postedSoFar, longDate, sourcePosts } from "../../lib/aan-sources";
import { hawaiiToday } from "../../lib/releases";
import s from "../../components/specimen.module.css";
import { GalleryBar } from "../../components/gallery/gallery-bar";
import { outlets, pieceCount, sites } from "../../lib/gallery";
import { journalArticles, journalName } from "../../lib/journal-articles";
import w from "./wwm.module.css";
import "../gallery-skin.css";

// Work with me, in the specimen design system (RN approved the brief Nov 18, 2026). Every pitch links this page.
// Service lines come from the proposal menu (names and descriptions only: prices stay in private proposals). The DDW
// 2026 posts show only once live, as their own slide 1 covers. RN approved the page, its wording included, on Nov 20, 2026.
// Audit (RN, Dec 1, 2026: "audit work with me page creative direction and copy each word"): the offer leads, proof
// (real counts and site screenshots) comes before the services, the Hawaiʻi Tech Week field kit is the live case study
// while the DDW posts are still scheduled, and every section ends with a way to get in touch.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Work with me",
  description: `RN Collins, ${hub.title}. Science content and AI integration for brands, institutions and founders: brand direction, content strategy, production, operations, management and AI as your COO.`,
  alternates: { canonical: "/work-with-me" },
};

// A general address for museums, brands, science institutions and AI work (RN, Nov 27). It lives only in
// the Vercel env var RN_GENERAL_EMAIL, never in git; with no value set, the row is left out.
const RAW_GENERAL = process.env.RN_GENERAL_EMAIL?.trim() ?? "";
// An address that contains RN's legal name is left out (lib/private-name.ts).
const GENERAL = showable(RAW_GENERAL) ? RAW_GENERAL : "";

const SERVICES = [
  { name: "Brand direction", what: "A workshop, voice and visual direction, and a one-page brand guide for science content." },
  { name: "Content strategy", what: "Content pillars, a 3- or 12-month calendar, a platform plan, a map of what you already have, and the measures that show it's working." },
  { name: "Content production", what: "Carousels, single-image posts, Reels, articles and newsletters. Every one is fact-checked, and every image's license is recorded. Includes on-site capture days: photo and video at your event." },
  { name: "Content operations", what: "Ready-to-post kits for each platform, scheduling set-up, license audits, workflow design, a brand kit and templates, and training for your team." },
  { name: "Content management", what: "I run your accounts each week: replies to your community on business days, scheduling and a basic monthly report." },
  { name: "AI integration, as your COO", what: "I help businesses and creators integrate AI as COO: choosing the tools, setting up the steps and the team around them, and checking what it writes against the sources before anything goes out." },
];

const PROCESS = [
  { step: "Brief", what: "We agree what the work is for, who it's for and what counts as done." },
  { step: "Capture with consent", what: "Photo, video and interviews on site. Makers are credited by name, and no visitor is shown as a subject without their consent." },
  { step: "Science check", what: "Every claim is checked against its primary source, and each post carries a public sources page." },
  { step: "Approval", what: "You see every piece before it goes out. Nothing is posted without sign-off." },
  { step: "Publish", what: "Ready-to-post kits for each platform, scheduled to the plan." },
  { step: "Report", what: "What went out, where, and how it did, with the date of every figure." },
];

type Dated = { releasedAt: string; hold: boolean; path: string };
const aan = aanSite as unknown as { base: string; posts: Record<string, Dated> };
const entities = (t: string) => Array.from(t, (c) => `&#${c.codePointAt(0)};`).join("");

export default function WorkWithMePage() {
  const today = hawaiiToday();
  const live = (p?: Dated) => !!p && !p.hold && p.releasedAt !== "" && p.releasedAt <= today;
  const ddw = postedSoFar().filter((p) => p.series === "Dutch Design Week").reverse();
  // The schedule comes from the sources data, so the dates here move when the posting calendar moves.
  const ddwAll = sourcePosts.filter((p) => p.series === "Dutch Design Week");
  const htw = sites.find((x) => x.host === "htw-field-kit");
  const shown = sites.filter((x) => x.host !== "htw-field-kit" && !x.path).slice(0, 3);
  const mjKit = sites.find((x) => x.host === "fk-mjbizcon-2026");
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
          <p className={s.lede}>I turn knowledge into content across social media platforms and sites I’ve built for institutions, brands and founders. I also help small businesses and creatives integrate AI as their COO.</p>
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
              <li><b>{sites.length}</b><span>live sites I built, from law libraries to field kits</span></li>
              <li><b>{pieceCount}</b><span><a href="/writing">published pieces</a> across magazines and journals</span></li>
              <li><b>{publicCodeCount}</b><span><a href={GITHUB_PROFILE} rel="noopener">public code projects</a> on GitHub</span></li>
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
                  <a className={w.win} href={`https://${x.host}.vercel.app`} rel="noopener">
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
            <p className={s.headline}>Six services. Hire me for one, or all six.</p>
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
            <p className={s.evidence}>Most projects start at $3,000, and a 90-minute strategy session is $450. Each project gets a written proposal with its price. <a href="/media-kit">See every price in my media kit</a>, or <a href="#contact">tell me about yours</a>.</p>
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
            {mjKit?.path && (
              <>
                <p className={s.headline} style={{ marginTop: "var(--s4)" }}>{mjKit.title}</p>
                <p>{mjKit.note}</p>
                <a className={`${w.win} ${w.case}`} href={mjKit.path}>
                  <span className={w.chrome} aria-hidden="true"><i /><i /><i /><span>rn-selected-work.vercel.app{mjKit.path}</span></span>
                  <img src={`/previews/${mjKit.host}.jpg`} alt={`${mjKit.title}, top of the page`} loading="lazy" decoding="async" />
                  <span className={w.winT}>Open the field kit</span>
                </a>
              </>
            )}
            <p className={s.headline} style={{ marginTop: "var(--s4)" }}>Dutch Design Week 2026, Eindhoven</p>
            <p>Dutch Design Week ran from October 17 to 25, 2026. I covered it for Ask a Neuroscientist: the design, science and health work on show, explained through what it does to the brain and body, with each claim linked to its source.</p>
            <p>What I captured: photo and video on my cameras and iPhone, recorded interviews with makers, and stills chosen for each exhibit, across the venues of the festival.</p>
            <p>How: one shot list per venue, makers credited by name, visitors kept out of frame unless they agreed, and interviews transcribed so every quote is checked against the recording.</p>
            {ddwKit?.path && (
              <a className={`${w.win} ${w.case}`} href={ddwKit.path}>
                <span className={w.chrome} aria-hidden="true"><i /><i /><i /><span>rn-selected-work.vercel.app{ddwKit.path}</span></span>
                <img src={`/previews/${ddwKit.host}.jpg`} alt={`${ddwKit.title}, top of the page`} loading="lazy" decoding="async" />
                <span className={w.winT}>Open the Dutch Design Week field kit</span>
              </a>
            )}
            <p className={s.evidence}>
              {ddwAll.length} posts, each with a public sources page, start on {longDate(ddwAll[0].date)}. They appear here as they go live.
            </p>
            {ddw.length ? (
              <ul className={s.tiles}>
                {ddw.map((p) => {
                  const page = aan.posts[p.slug];
                  const onAan = live(page);
                  const href = onAan ? `${aan.base}${page.path}` : `/sources/${p.slug}`;
                  return (
                    <li key={p.slug} className={s.tile}>
                      <a href={href} {...(onAan ? { rel: "noopener" } : {})}>
                        {onAan ? (
                          <img src={`${aan.base}${page.path}slide-01.webp`} alt={`Cover of the post: ${p.title}`} width={720} height={900} loading="lazy" decoding="async" />
                        ) : null}
                        <span className={s.tileTitle}>{p.title}</span>
                        <span className={s.credit}>{longDate(p.date)}{onAan ? " · slide 1, Ask a Neuroscientist" : " · sources"}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </section>

        <section className={`${s.section} ${s.split}`} aria-labelledby="contact">
          <h2 id="contact" className={s.label}>Get in touch</h2>
          <div>
            <p className={s.headline}>Tell me about your project.</p>
            <p className={s.evidence} style={{ marginBottom: "var(--s2)" }}>Send what it’s for, who it’s for and when you need it.</p>
            <ul className={s.rows}>
              {[...(GENERAL ? [{ label: GENERAL_LABEL, address: GENERAL }] : []), ...hub.email].map((m) => (
                <li
                  key={m.label}
                  dangerouslySetInnerHTML={{
                    __html: `<a class="${s.row}" href="${entities(`mailto:${m.address}`)}"><span class="${s.rowLabel}">${m.label.replace(/&/g, "&amp;")}</span><span class="${s.rowNote}">${entities(m.address)}</span><span class="${s.arrow}" aria-hidden="true">→</span></a>`,
                  }}
                />
              ))}
              <li>
                <a className={s.row} href={hub.linkedin.url} rel="noopener">
                  <span className={s.rowLabel}>Me on LinkedIn</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className={s.row} href={GITHUB_PROFILE} rel="noopener">
                  <span className={s.rowLabel}>My code on GitHub</span>
                  <span className={s.rowNote}>I build in the open: {publicCodeCount} public projects</span>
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
