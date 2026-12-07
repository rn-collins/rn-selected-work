import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { KITS, getKit, src } from "../../../lib/field-kits";
import { KitGallery } from "../../../components/field-kit/kit-gallery";
import s from "../field-kit.module.css";

// Field kits for MJBizCon 2026 and Dutch Design Week 2026 (RN, Nov 30, 2026), in the shape of the Hawaiʻi Tech Week
// kit: numbers first, then the work by day or venue, each in a concept look drawn from the place, then how I work and
// what I can build for you. All copy is first person and plain (docs/VOICE.md). RN's experiences appear only as she
// said them; captions say what each photo shows.
export const dynamicParams = false;

export function generateStaticParams() {
  return KITS.map((k) => ({ kit: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ kit: string }> }): Promise<Metadata> {
  const k = getKit((await params).kit);
  if (!k) return {};
  return {
    title: `${k.event} field kit`,
    description: k.intro,
    alternates: { canonical: `/field-kits/${k.slug}` },
    openGraph: { images: [{ url: src(k.slug, k.sections[0].lead) }] },
  };
}

const STEPS = [
  { t: "Capture", d: "Phone and camera, on foot, all day. Originals stay untouched." },
  { t: "Log", d: "Every file gets a record: time, place, what it shows, who is in it." },
  { t: "Clear", d: "Each frame gets a verdict before it's used: consent, children, private details, brands." },
  { t: "Check", d: "Every number and quote in a post is checked against its source." },
  { t: "Build", d: "Posts, films and a site like this one, made from the same record." },
];

const BUILD = [
  { t: "Event coverage", d: "Photo and video at your event, logged so any frame takes a minute to find." },
  { t: "A field kit like this", d: "One site for your event, in your look, live days after it ends." },
  { t: "Posts from the floor", d: "Fact-checked carousels, Reels and newsletters for each platform, with every image licensed." },
  { t: "AI as your COO", d: "The logging, checking and publishing workflows behind this kit, set up for your team." },
];

export default async function FieldKit({ params }: { params: Promise<{ kit: string }> }) {
  const k = getKit((await params).kit);
  if (!k) notFound();
  const first = k.sections[0];
  const photos = k.sections.reduce((n, x) => n + x.photos.length, 0) + (k.lens?.photos.length ?? 0);
  return (
    <main className={s.page}>
      <header className={s.hero}>
        <p className={s.kicker}>
          <span>Field kit No. {k.no}</span> <span>RN Collins · Polymath</span>
        </p>
        <h1 className={s.h1}>
          {k.heroA}
          <br />
          <em>{k.heroB}</em>
        </h1>
        <p className={s.intro}>{k.intro}</p>
        <ul className={s.stats}>
          {k.stats.map((x) => (
            <li key={x.label}>
              <b>{x.n}</b>
              <span>{x.label}</span>
            </li>
          ))}
        </ul>
        <figure className={s.heroImg}>
          <img
            style={{ objectPosition: k.heroPos ?? "50% 50%" }}
            src={src(k.slug, first.lead)}
            alt={first.photos.find((p) => p.id === first.lead)?.cap ?? ""}
          />
        </figure>
      </header>

      <section className={s.part} aria-labelledby="work">
        <p className={s.partNo}>Part one · The work</p>
        <h2 id="work" className={s.h2}>
          {k.title}
        </h2>
        <p className={s.dek}>
          {k.dates} · {k.place}. {photos} photos{k.sections.some((x) => x.videos?.length) ? " and short clips" : ""}, each with a caption. The looks are concept looks drawn from each place, not official pages.
        </p>
        <nav className={s.tabs} aria-label="Sections">
          {k.sections.map((x) => (
            <a key={x.key} href={`#${x.key}`} style={{ background: x.look.bg, color: x.look.ink, borderColor: x.look.ink }}>
              <b>{x.tab}</b>
              <span>{x.title}</span>
            </a>
          ))}
          {k.lens && (
            <a href="#lens">
              <b>Lens</b>
              <span>{k.lens.title}</span>
            </a>
          )}
        </nav>
      </section>

      {k.sections.map((x, i) => (
        <section
          key={x.key}
          id={x.key}
          className={s.day}
          style={{ "--bg": x.look.bg, "--ink": x.look.ink, "--acc": x.look.accent } as React.CSSProperties}
          aria-labelledby={`${x.key}-h`}
        >
          <div className={s.dayIn}>
            <p className={s.when}>
              {x.when} · {x.look.name} look · concept look
            </p>
            <h2 id={`${x.key}-h`} className={s.dayH}>
              <span>{x.tab}</span> {x.title}
            </h2>
            <p className={s.dayDek}>{x.dek}</p>
            {/* The hero shows section one's lead, so that photo is left out of its grid (no image repeats on a page). */}
            <KitGallery
              kit={k.slug}
              photos={i === 0 ? x.photos.filter((p) => p.id !== x.lead) : x.photos}
              videos={x.videos}
              lead={i === 0 ? "" : x.lead}
            />
          </div>
        </section>
      ))}

      {k.lens && (
        <section id="lens" className={s.day} aria-labelledby="lens-h">
          <div className={s.dayIn}>
            <p className={s.when}>Through the festival&apos;s own photographers</p>
            <h2 id="lens-h" className={s.dayH}>
              {k.lens.title}
            </h2>
            <p className={s.dayDek}>{k.lens.dek}</p>
            <KitGallery kit={k.slug} photos={k.lens.photos} lead="" />
          </div>
        </section>
      )}

      <section className={s.part} aria-labelledby="how">
        <p className={s.partNo}>Part two · How I work</p>
        <h2 id="how" className={s.h2}>
          Every frame is logged <em>before it&apos;s used.</em>
        </h2>
        <ol className={s.steps}>
          {STEPS.map((x, i) => (
            <li key={x.t}>
              <span className={s.mono}>0{i + 1}</span>
              <b>{x.t}</b>
              <p>{x.d}</p>
            </li>
          ))}
        </ol>
        {k.note && <p className={s.dek} style={{ marginTop: 18 }}>{k.note}</p>}
      </section>

      <section className={`${s.part} ${s.build}`} aria-labelledby="build">
        <p className={s.partNo}>Part three · Build</p>
        <h2 id="build" className={s.h2}>
          What I can build <em>for you</em>
        </h2>
        <p className={s.dek}>For brands, institutions and AI business integration.</p>
        <ul className={s.cards}>
          {BUILD.map((x) => (
            <li key={x.t}>
              <b>{x.t}</b>
              <p>{x.d}</p>
            </li>
          ))}
        </ul>
        <p className={s.ctas}>
          <Link className={s.cta} href="/work-with-me">
            Work with me
          </Link>
          <Link className={`${s.cta} ${s.alt}`} href="/media-kit">
            Media kit and rates
          </Link>
        </p>
      </section>

      <footer className={s.foot}>
        <p>{k.credit}</p>
        <p>
          Other field kits:{" "}
          {KITS.filter((o) => o.slug !== k.slug).map((o) => (
            <Link key={o.slug} href={`/field-kits/${o.slug}`}>
              {o.event}
            </Link>
          ))}{" "}
          · <a href="https://htw-field-kit.vercel.app">Hawaiʻi Tech Week</a>
        </p>
      </footer>
    </main>
  );
}
