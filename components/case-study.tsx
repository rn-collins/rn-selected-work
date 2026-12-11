import type { ReactNode } from "react";
import Link from "next/link";
import { Plaque, RecFrame } from "./brand/brand-parts";

// The case-study template on the brand layer (app/brand.css, section 7). First used by /work/ddw-2026 (RN, Dec 10, 2026:
// "Give DDW its own page"). A case study is a hero, a row of verified numbers, numbered sections and a closing ask.
// Every number a page passes in needs a source in its audit report (reports/for_rn in the studio).

export type CaseStat = { n: string; what: string };
export type CaseFigure = { src: string; w: number; h: number; alt: string; caption: string; credit: string };

export function CaseHero({ plaque, code, title, highlight, lede, disclosure, actions }: {
  plaque: string; code: string; title: string; highlight: string; lede: string; disclosure?: string; actions: ReactNode;
}) {
  return (
    <header className="rb-hero">
      <div className="rb-w">
        <RecFrame code={code}>
          <p className="rb-who">{plaque}</p>
          <h1>
            {title} <span className="rb-hl">{highlight}</span>
          </h1>
          <p className="rb-lede">{lede}</p>
          {disclosure && <p className="rb-case-disclosure">{disclosure}</p>}
          <div className="rb-actions">{actions}</div>
        </RecFrame>
      </div>
    </header>
  );
}

export function CaseSection({ id, n, plaque, title, second, tone, children }: {
  id: string; n: string; plaque: string; title: string; second: string; tone?: "lime" | "blue" | "ink"; children: ReactNode;
}) {
  return (
    <section className={`rb-sec${tone ? ` ${tone}` : ""}`} aria-labelledby={id}>
      <div className="rb-w">
        <Plaque n={n} lime={tone === "ink"}>{plaque}</Plaque>
        <h2 id={id}>
          {title} <i>{second}</i>
        </h2>
        {children}
      </div>
    </section>
  );
}

export function CaseStats({ stats }: { stats: CaseStat[] }) {
  return (
    <ul className="rb-proof rb-case-stats">
      {stats.map((s) => (
        <li key={s.what}>
          <b>{s.n}</b>
          <span>{s.what}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseFigures({ figures }: { figures: CaseFigure[] }) {
  return (
    <div className="rb-case-figs">
      {figures.map((f) => (
        <figure key={f.src} className={f.w > f.h ? "wide" : undefined}>
          <img src={f.src} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" />
          <figcaption>
            {f.caption} <span>{f.credit}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export type CaseTile = { href: string; img: string; w: number; h: number; alt: string; title: string; meta: string };
export function CaseTiles({ tiles }: { tiles: CaseTile[] }) {
  return (
    <ul className="rb-case-tiles">
      {tiles.map((t) => (
        <li key={t.href}>
          <Link href={t.href}>
            <img src={t.img} width={t.w} height={t.h} alt={t.alt} loading="lazy" decoding="async" />
            <b>{t.title}</b>
            <span>{t.meta}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
