// The bench: RN Selected Work's home (2.PORTFOLIO-DESK; RN, Dec 30, 2026: "Bench home, kit and drawer inside").
// Built from Art direction's mock c1 (aan-studio/departments/art-direction/portfolio-desk/c1_bench.html). Every object is
// drawn in code (no images, no AI art), each one is a link with a typed label, and the same links sit in a plain list
// beside the scene for keyboards, screen readers and anyone who'd rather read. Counts come from data (lib/desk.ts).
import Link from "next/link";
import s from "./bench.module.css";
import { TidyButton } from "./bench-tidy";
import { AAN, liveBuilds, newestWordOfTheWeek } from "../../lib/desk";

type Obj = { key: string; label: string; legend: [string, string]; href: string; x: number; y: number; w: number; h: number; rot: number; tag: [number, number]; svg: string };

const W = 930, H = 790; // the cutting mat, in the mock's pixels; everything below is placed in % of it
const F = 'font-family="IBM Plex Mono, monospace"';

function objects(today: string): Obj[] {
  const n = liveBuilds();
  return [
    { key: "notebook", label: "Field notes → Drops", legend: ["Field notebook", "Drops, from the field"], href: AAN + "/drops/", x: 50, y: 46, w: 330, h: 230, rot: -6, tag: [12, -6],
      svg: `<rect x="4" y="4" width="322" height="222" rx="6" fill="#3B4A3F"/><rect x="12" y="10" width="150" height="210" fill="#FBF8F0"/><rect x="168" y="10" width="150" height="210" fill="#F6F1E3"/><g stroke="#C9D4E6" stroke-width="1">${[40,58,76,94,112,130,148,166,184].map(y=>`<line x1="22" y1="${y}" x2="152" y2="${y}"/>`).join("")}</g><g stroke="#2B3A8C" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M26 36 q10-6 20 0 t20 0 t22-2"/><path d="M26 54 q14-5 30 0 t28 1"/><path d="M26 72 q8-4 18 0 t24-1 t20 1"/><path d="M26 90 q12-5 26 0"/></g><g stroke="#2B3A8C" stroke-width="1.8" fill="none" stroke-linecap="round"><circle cx="235" cy="100" r="16"/><path d="M219 96 L180 70 M220 108 L184 130 M249 92 L290 60 M251 106 L300 120 M235 116 L238 190"/><path d="M180 70 l-8-6 M180 70 l-4-9 M184 130 l-10 3 M290 60 l8-4 M300 120 l8 4 M238 190 l-6 8 M238 190 l6 8"/></g><text x="185" y="210" ${F} font-size="9" fill="#2B3A8C">neuron, sketched</text><rect x="300" y="4" width="8" height="222" fill="#F2735A"/>` },
    { key: "leaf", label: "Pressed leaf → Word of the Week", legend: ["Pressed leaf", "Word of the Week"], href: newestWordOfTheWeek(today), x: 430, y: 24, w: 210, h: 280, rot: 4, tag: [-24, 104],
      svg: `<rect width="210" height="280" fill="#FBF8F0"/><rect x="8" y="8" width="194" height="264" fill="none" stroke="#E2DCCB"/><g transform="translate(105 150)"><path d="M0 70 L0 -10" stroke="#7A8A3A" stroke-width="3"/><path d="M0 -10 C-70 -20 -80 -95 -40 -110 C-20 -116 -8 -100 0 -80 C8 -100 20 -116 40 -110 C80 -95 70 -20 0 -10Z" fill="#B7B33F"/><g stroke="#8E8A2C" stroke-width="1"><path d="M0 -12 L-52 -95 M0 -12 L-30 -105 M0 -12 L-12 -98 M0 -12 L12 -98 M0 -12 L30 -105 M0 -12 L52 -95 M0 -12 L-62 -60 M0 -12 L62 -60"/></g></g><rect x="110" y="232" width="86" height="34" fill="#fff" stroke="#C8C1AE"/><text x="116" y="246" ${F} font-size="7.5" fill="#333">GINKGO BILOBA</text><text x="116" y="258" ${F} font-size="7" fill="#777">PRESSED SPECIMEN</text><rect x="20" y="170" width="40" height="10" fill="#E9E2CB" transform="rotate(-20 40 175)"/><rect x="140" y="80" width="40" height="10" fill="#E9E2CB" transform="rotate(25 160 85)"/>` },
    { key: "brain", label: "Brain model → Ask a Neuroscientist", legend: ["Brain model", "Ask a Neuroscientist"], href: AAN + "/", x: 640, y: 216, w: 260, h: 200, rot: -4, tag: [4, -11],
      svg: `<ellipse cx="130" cy="185" rx="70" ry="10" fill="#1a1a1a" opacity=".15"/><rect x="100" y="150" width="60" height="30" rx="4" fill="#3E3A36"/><rect x="120" y="128" width="20" height="26" fill="#6B655E"/><path d="M40 100 C30 50 80 18 130 22 C190 18 236 50 226 98 C222 128 196 140 170 136 C150 146 120 148 100 138 C70 146 44 132 40 100Z" fill="#F2B8A8"/><path d="M130 22 C120 60 128 90 150 118" stroke="#D98C7A" stroke-width="3" fill="none"/><path d="M60 70 q20-14 36 0 M70 104 q18 10 34 -4 M160 52 q22-8 40 8 M180 96 q18 8 34-6 M100 50 q10 12 28 6 M150 84 q-10 14 10 26" stroke="#D98C7A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M150 118 C170 128 196 132 212 116 C200 140 168 144 150 132Z" fill="#E7A090"/>` },
    { key: "zine", label: "Zine → The weekly zine", legend: ["Zine", "The weekly zine"], href: AAN + "/zine/", x: 90, y: 336, w: 170, h: 220, rot: 8, tag: [18, 104],
      svg: `<rect width="170" height="220" fill="#F2735A"/><rect width="10" height="220" fill="#D9604A"/><rect x="16" y="70" width="3" height="10" fill="#bbb"/><rect x="16" y="150" width="3" height="10" fill="#bbb"/><text x="30" y="40" ${F} font-size="10" fill="#202D25">ZINE · WEEKLY</text><text x="30" y="100" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="34" fill="#FBF8F0">The</text><text x="30" y="136" font-family="Playfair Display, Georgia, serif" font-size="34" fill="#FBF8F0">Week</text><circle cx="120" cy="180" r="22" fill="#D9FF4F"/><text x="106" y="184" ${F} font-size="9" fill="#202D25">FREE</text>` },
    { key: "cassette", label: "Cassette → Films and sound", legend: ["Cassette", "Films and sound"], href: "/gallery", x: 320, y: 386, w: 230, h: 150, rot: -10, tag: [17, 113],
      svg: `<rect width="230" height="150" rx="10" fill="#2E2E2E"/><rect x="14" y="12" width="202" height="84" rx="4" fill="#FBF8F0"/><rect x="14" y="12" width="202" height="22" fill="#D9FF4F"/><text x="22" y="27" ${F} font-size="11" fill="#202D25">SONIC ID · FILMS</text><rect x="56" y="48" width="118" height="36" rx="18" fill="#2E2E2E"/><circle cx="80" cy="66" r="12" fill="#FBF8F0"/><circle cx="150" cy="66" r="12" fill="#FBF8F0"/><circle cx="80" cy="66" r="5" fill="#2E2E2E"/><circle cx="150" cy="66" r="5" fill="#2E2E2E"/><path d="M40 150 L56 112 L174 112 L190 150Z" fill="#3a3a3a"/><circle cx="90" cy="130" r="5" fill="#1e1e1e"/><circle cx="140" cy="130" r="5" fill="#1e1e1e"/>` },
    { key: "phone", label: "Phone → Reels, every app", legend: ["Phone", "Reels, every app"], href: "/links", x: 610, y: 456, w: 140, h: 270, rot: 12, tag: [29, 104],
      svg: `<rect width="140" height="270" rx="20" fill="#111"/><rect x="8" y="10" width="124" height="250" rx="14" fill="#F3EFE4"/><rect x="8" y="10" width="124" height="150" rx="14" fill="#7BA7C9"/><circle cx="70" cy="80" r="26" fill="#F2B8A8"/><rect x="18" y="172" width="104" height="10" fill="#202D25"/><rect x="18" y="188" width="80" height="10" fill="#202D25"/><rect x="18" y="210" width="50" height="14" rx="7" fill="#D9FF4F"/><rect x="50" y="18" width="40" height="8" rx="4" fill="#111"/>` },
    { key: "punch", label: "Punch card → Builds and sites", legend: ["Punch card", "Builds and sites"], href: "/builds", x: 50, y: 616, w: 260, h: 130, rot: -3, tag: [108, 69],
      svg: `<path d="M0 0 H240 L260 20 V130 H0Z" fill="#E9E2CB"/><text x="12" y="20" ${F} font-size="10" fill="#202D25">BUILDS · ${n} LIVE</text><g fill="#202D25">${[[16,34],[40,52],[64,34],[88,70],[112,52],[136,88],[160,34],[184,70],[208,52],[232,88]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="12"/>`).join("")}</g><g fill="#202D25" opacity=".18">${[[16,52],[40,70],[64,88],[88,34],[112,88],[160,70],[208,88]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="12"/>`).join("")}</g>` },
  ];
}

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

export function Bench() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(new Date());
  const objs = objects(today);
  return (
    <div className={s.page}>
      <header className={s.top}>
        <Link href="/" className={s.logo} aria-label="RN Collins, home"><b aria-hidden="true">✶</b>RN Collins</Link>
        <nav className={s.btns} aria-label="Main">
          <Link className={s.btn} href="/work">Work</Link>
          <Link className={s.btn} href="/about">About</Link>
          <TidyButton />
          <Link className={`${s.btn} ${s.solid}`} href="/work-with-me">Work with me</Link>
        </nav>
      </header>
      <div className={s.layout}>
        <section className={s.intro} aria-labelledby="bench-title">
          <p className={s.mono}>Neuroscientist, builder, producer and knowledge content creator</p>
          <h1 id="bench-title">Pick something up off my <i>bench.</i></h1>
          <p className={s.lede}>Every object here is something I actually use. Each one opens a build, a series or a film.</p>
        </section>
        <nav className={s.legend} aria-label="On the bench">
          <p className={s.legendHead}>On the bench</p>
          <ul>
            {objs.map((o) => (
              <li key={o.key}><Link href={o.href}><b>{o.legend[0]}</b> → {o.legend[1]}</Link></li>
            ))}
          </ul>
        </nav>
        <div id="bench-mat" className={s.mat}>
          {/* decorations, not links */}
          <svg className={`${s.deco} ${s.shadow}`} style={{ left: pct(780, W), top: pct(66, H), width: pct(120, W) }} viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="#D9FF4F" /><circle cx="60" cy="60" r="26" fill="#202D25" /></svg>
          <svg className={`${s.deco} ${s.shadow}`} style={{ left: pct(770, W), top: pct(386, H), width: pct(180, W), transform: "rotate(-75deg)" }} viewBox="0 0 180 22" aria-hidden="true"><rect width="150" height="22" rx="4" fill="#2B3A8C" /><path d="M150 0 L180 11 L150 22Z" fill="#E9E2CB" /><rect width="34" height="22" fill="#1E2A66" /></svg>
          <svg className={`${s.deco} ${s.shadow}`} style={{ left: pct(275, W), top: pct(316, H), width: pct(170, W), transform: "rotate(-12deg)" }} viewBox="0 0 170 18" aria-hidden="true"><rect width="140" height="18" rx="3" fill="#F2735A" /><path d="M140 0 L170 9 L140 18Z" fill="#E9E2CB" /></svg>
          {objs.map((o) => (
            <Link key={o.key} href={o.href} className={s.obj} aria-label={o.label}
              style={{ left: pct(o.x, W), top: pct(o.y, H), width: pct(o.w, W), aspectRatio: `${o.w} / ${o.h}`, ["--rot" as string]: `${o.rot}deg` }}>
              <svg viewBox={`0 0 ${o.w} ${o.h}`} className={s.art} aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: o.svg }} />
              <span className={s.tag} style={{ left: `${o.tag[0]}%`, top: `${o.tag[1]}%` }} aria-hidden="true">{o.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
