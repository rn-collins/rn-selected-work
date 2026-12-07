"use client";
// DDW 26: The Archive (RN, Dec 7, 2026: "my portfolio... every quality non duplicate asset... interactive and animated").
// Three modes over one set of assets, so no image shows twice on screen:
//   Story: the route map, then one room per stop along my real route, in time order.
//   Camera roll: a scrubber and a flipbook through both days, frame by frame.
//   Archive: every asset on one board, with filters, a color sort and a shareable moodboard.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import s from "../../app/field-kits/ddw-2026/ddw.module.css";

export type Asset = {
  id: string; cap: string; tag: "space" | "work" | "people"; star: boolean; mat: string; room: string; day: "D1" | "D2";
  tm: string; src: string; w: number; h: number; hue: number; avg: string;
};
export type Room = {
  key: string; day: "D1" | "D2"; title: string; place: string; ll: [number, number]; lead: string; count: number;
  start: string; end: string; look: { name: string; bg: string; ink: string; accent: string };
};
export type RoomPost = { slug: string; title: string; date: string; cover?: string };
export type Archive = {
  stats: { items: number; photos: number; moments: number; soundbites: number; videos: number; places: number; shown: number };
  rooms: Room[];
  assets: Asset[];
};

const BASE = "/field-kits/ddw-2026";
const DAY = { D1: "Sat Oct 17", D2: "Sun Oct 18" } as const;
const TAG = { space: "The space", work: "The work", people: "The people" } as const;
const t480 = (id: string) => `${BASE}/t/${id}.webp`;
const full = (id: string) => `${BASE}/${id}.webp`;

/* ---------- small hooks ---------- */
function useInView<T extends Element>(once = true) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } else if (!once) setSeen(false);
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen] as const;
}

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => { setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return r;
}

function Count({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return;
    if (reduced) { setN(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, reduced]);
  return <>{n.toLocaleString("en-US")}</>;
}

/* ---------- lightbox (shared) ---------- */
function Lightbox({ list, index, setIndex, rooms }: { list: Asset[]; index: number | null; setIndex: (i: number | null) => void; rooms: Record<string, Room> }) {
  const go = useCallback((d: number) => setIndex(index === null ? null : (index + d + list.length) % list.length), [index, list.length, setIndex]);
  const [x0, setX0] = useState<number | null>(null);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setIndex(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [index, go, setIndex]);
  if (index === null || !list[index]) return null;
  const a = list[index];
  return (
    <div className={s.lb} role="dialog" aria-modal="true" aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onTouchStart={(e) => setX0(e.touches[0].clientX)}
      onTouchEnd={(e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); setX0(null); }}>
      <figure key={a.id} className={s.lbFig}>
        <img src={full(a.id)} alt={a.cap} width={a.w} height={a.h} />
        <figcaption>
          {a.cap}
          <span className={s.mono}>{DAY[a.day]} · {a.tm} · {rooms[a.room]?.title} · {index + 1} / {list.length} · Photo: RN Collins</span>
        </figcaption>
      </figure>
      <button type="button" className={`${s.lbBtn} ${s.lbPrev}`} onClick={() => go(-1)} aria-label="Previous photo">←</button>
      <button type="button" className={`${s.lbBtn} ${s.lbNext}`} onClick={() => go(1)} aria-label="Next photo">→</button>
      <button type="button" className={s.lbClose} onClick={() => setIndex(null)}>Close</button>
    </div>
  );
}

/* ---------- intro ---------- */
function Intro({ data }: { data: Archive }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <header className={s.intro} ref={ref}>
      <p className={s.kicker}><span>Field kit No. 02</span><span>RN Collins · Polymath</span></p>
      <h1 className={`${s.title} ${seen ? s.on : ""}`}>
        <span className={s.tape}>Dutch Design Week 2026</span>
        <span className={s.big}>The<br />Archive</span>
      </h1>
      <p className={s.lede}>
        Two days in Eindhoven, Oct 17 and 18, on my iPhone and a DJI camera. I logged every file by time, place and what it
        shows, then kept every sharp, non-repeating frame that clears my house rules. Walk my route, scrub through both
        days, or open the whole archive and build your own board.
      </p>
      <ul className={s.counts}>
        <li><b><Count to={data.stats.items} run={seen} /></b><span>files logged</span></li>
        <li><b><Count to={data.stats.photos} run={seen} /></b><span>iPhone photos</span></li>
        <li><b><Count to={data.stats.moments} run={seen} /></b><span>camera moments</span></li>
        <li><b><Count to={data.stats.places} run={seen} /></b><span>places</span></li>
        <li className={s.hot}><b><Count to={data.stats.shown} run={seen} /></b><span>frames you can open here</span></li>
      </ul>
      {/* The two days as a color barcode: one stripe per frame, in time order. */}
      <div className={`${s.barcode} ${seen ? s.on : ""}`} aria-hidden="true">
        {data.assets.map((a, i) => <i key={a.id} style={{ background: a.avg, animationDelay: `${Math.min(i, 600) * 2}ms` }} />)}
      </div>
      <p className={s.barLabel}><span>Sat 07:33</span><span>Every frame in this archive as one stripe of its color</span><span>Sun 18:06</span></p>
    </header>
  );
}

/* ---------- route map ---------- */
function RouteMap({ rooms, onPick }: { rooms: Room[]; onPick: (k: string) => void }) {
  const [day, setDay] = useState<"all" | "D1" | "D2">("all");
  const [ref, seen] = useInView<HTMLDivElement>();
  const W = 640, H = 520, pad = 46;
  const lat = rooms.map((r) => r.ll[0]), lon = rooms.map((r) => r.ll[1]);
  const [la0, la1, lo0, lo1] = [Math.min(...lat), Math.max(...lat), Math.min(...lon), Math.max(...lon)];
  const k = Math.min((W - 2 * pad) / ((lo1 - lo0) * 0.623), (H - 2 * pad) / (la1 - la0));
  const xy = (ll: [number, number]) => [pad + (ll[1] - lo0) * 0.623 * k, H - pad - (ll[0] - la0) * k] as const;
  // Stops in Strijp-S sit a few hundred meters apart, so pins are nudged apart until none overlap (the map is a diagram).
  const pos = useMemo(() => {
    const p = rooms.map((r) => [...xy(r.ll)] as [number, number]);
    for (let it = 0; it < 80; it++) {
      for (let a = 0; a < p.length; a++) for (let b = a + 1; b < p.length; b++) {
        const dx = p[b][0] - p[a][0], dy = p[b][1] - p[a][1], dist = Math.hypot(dx, dy) || 0.01;
        if (dist < 34) { const m = (34 - dist) / 2, ux = dx / dist, uy = dy / dist; p[a][0] -= ux * m; p[a][1] -= uy * m; p[b][0] += ux * m; p[b][1] += uy * m; }
      }
    }
    return Object.fromEntries(rooms.map((r, i) => [r.key, p[i]]));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rooms]);
  const path = (d: string) => rooms.filter((r) => r.day === d).map((r, i) => `${i ? "L" : "M"}${pos[r.key].join(" ")}`).join(" ");
  const districts: [string, [number, number]][] = [["STRIJP-S", [51.4505, 5.4585]], ["STRIJP T+R", [51.4512, 5.4475]], ["CENTRUM", [51.4385, 5.4815]], ["HALLENWEG", [51.4282, 5.4655]], ["WOENSEL-WEST", [51.4565, 5.4565]]];
  return (
    <section className={s.map} aria-labelledby="route-h" ref={ref}>
      <p className={s.partNo}>01 · The route</p>
      <h2 id="route-h" className={s.h2}>Two days, <em>{rooms.length} rooms.</em></h2>
      <p className={s.dek}>My real route through Eindhoven, drawn in the order I walked it. Tap a stop to enter that room.</p>
      <div className={s.dayChips} role="group" aria-label="Show a day">
        {(["all", "D1", "D2"] as const).map((d) => (
          <button key={d} type="button" aria-pressed={day === d} onClick={() => setDay(d)}>{d === "all" ? "Both days" : DAY[d]}</button>
        ))}
      </div>
      <div className={s.mapBox}>
        <svg viewBox={`0 0 ${W} ${H}`} className={`${s.svg} ${seen ? s.on : ""}`} role="img" aria-label="Map of my route through Eindhoven">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".08" /></pattern>
          </defs>
          <rect width={W} height={H} fill="url(#grid)" />
          {districts.map(([n, ll]) => { const [x, y] = xy(ll); return <text key={n} x={x} y={y} className={s.district}>{n}</text>; })}
          {(["D1", "D2"] as const).map((d) => (
            <path key={d} d={path(d)} className={`${s.route} ${d === "D1" ? s.r1 : s.r2} ${day !== "all" && day !== d ? s.dim : ""}`} pathLength={1} />
          ))}
          {rooms.map((r, i) => {
            const [x, y] = pos[r.key];
            const off = day !== "all" && day !== r.day;
            return (
              <g key={r.key} className={`${s.pin} ${off ? s.dim : ""}`} transform={`translate(${x} ${y})`} style={{ animationDelay: `${0.4 + i * 0.12}s` }}
                onClick={() => onPick(r.key)} role="button" tabIndex={off ? -1 : 0} aria-label={`${i + 1}. ${r.title}, ${DAY[r.day]} ${r.start}`}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(r.key)}>
                <circle r="13" fill={r.look.accent} stroke="#111" strokeWidth="2.5" />
                <text y="4.5" textAnchor="middle" className={s.pinN}>{i + 1}</text>
              </g>
            );
          })}
        </svg>
        <ol className={s.legend}>
          {rooms.map((r, i) => (
            <li key={r.key} className={day !== "all" && day !== r.day ? s.dim : ""}>
              <button type="button" onClick={() => onPick(r.key)}>
                <i style={{ background: r.look.accent }}>{i + 1}</i>
                <span><b>{r.title}</b><small>{DAY[r.day].slice(0, 3)} {r.start} · {r.count} frames</small></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className={s.mono} style={{ marginTop: 10 }}>Map: RN Collins. Places located with OpenStreetMap data (© OpenStreetMap contributors, ODbL).</p>
    </section>
  );
}

/* ---------- one room ---------- */
function RoomSection({ room, n, assets, open, posts }: { room: Room; n: number; assets: Asset[]; open: (list: Asset[], i: number) => void; posts?: RoomPost[] }) {
  const [tag, setTag] = useState<string>("all");
  const [ref, seen] = useInView<HTMLElement>();
  const counts = useMemo(() => { const c: Record<string, number> = { all: assets.length }; assets.forEach((a) => (c[a.tag] = (c[a.tag] ?? 0) + 1)); return c; }, [assets]);
  const list = useMemo(() => {
    const l = tag === "all" ? assets : assets.filter((a) => a.tag === tag);
    const lead = l.find((a) => a.id === room.lead);
    return lead ? [lead, ...l.filter((a) => a !== lead)] : l;
  }, [assets, tag, room.lead]);
  return (
    <section id={`room-${room.key}`} ref={ref} className={`${s.room} ${seen ? s.on : ""}`}
      style={{ "--bg": room.look.bg, "--ink": room.look.ink, "--acc": room.look.accent } as React.CSSProperties} aria-labelledby={`h-${room.key}`}>
      <div className={s.roomIn}>
        <p className={s.when}>Room {String(n).padStart(2, "0")} · {DAY[room.day]} · {room.start} to {room.end} · {room.look.name} look</p>
        <h2 id={`h-${room.key}`} className={s.roomH}><span>{String(n).padStart(2, "0")}</span> {room.title}</h2>
        <p className={s.place}>{room.place}</p>
        <div className={s.chips} role="group" aria-label="Filter this room">
          {(["all", "space", "work", "people"] as const).filter((t) => counts[t]).map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}>{t === "all" ? "All" : TAG[t]} <b>{counts[t]}</b></button>
          ))}
        </div>
        <ul className={s.grid}>
          {list.map((a, i) => (
            <li key={a.id} className={i === 0 && tag === "all" ? s.lead : a.h > a.w * 1.15 ? s.tall : undefined} style={{ "--i": i } as React.CSSProperties}>
              <button type="button" onClick={() => open(list, i)} aria-label={`Open: ${a.cap}`} style={{ background: a.avg }}>
                <img src={i === 0 && tag === "all" ? full(a.id) : t480(a.id)} alt={a.cap} width={a.w} height={a.h} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
        {posts && posts.length > 0 && (
          <div className={s.science}>
            <p className={s.when}>The science behind it · Ask a Neuroscientist</p>
            <ul>
              {posts.map((p) => (
                <li key={p.slug}>
                  <a href={`/sources/${p.slug}`}>
                    {p.cover ? <img src={p.cover} alt={`Cover of my post: ${p.title}`} loading="lazy" decoding="async" /> : null}
                    <b>{p.title}</b>
                    <span className={s.mono}>Read the post →</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- camera roll ---------- */
function CameraRoll({ assets, rooms }: { assets: Asset[]; rooms: Record<string, Room> }) {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const a = assets[i];
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setI((x) => (x + 1) % assets.length), 140);
    return () => clearInterval(t);
  }, [play, assets.length]);
  // preload the next few frames so the flipbook doesn't flash
  useEffect(() => { for (let k = 1; k <= 6; k++) { const n = assets[(i + k) % assets.length]; if (n) { const im = new Image(); im.src = t480(n.id); } } }, [i, assets]);
  const room = rooms[a.room];
  return (
    <section className={s.roll} aria-labelledby="roll-h" style={{ "--acc": room?.look.accent } as React.CSSProperties}>
      <p className={s.partNo}>Camera roll</p>
      <h2 id="roll-h" className={s.h2}>Scrub through <em>both days.</em></h2>
      <p className={s.dek}>Drag the slider, or press play to flip through all {assets.length} frames in the order I took them.</p>
      <div className={s.rollStage}>
        <img src={t480(a.id)} alt={a.cap} width={a.w} height={a.h} />
        <div className={s.rollMeta}>
          <b className={s.clock}>{a.tm}</b>
          <span className={s.mono}>{DAY[a.day]} · Room {Object.keys(rooms).indexOf(a.room) + 1} · {room?.title}</span>
          <p>{a.cap}</p>
        </div>
      </div>
      <div className={s.rollBar}>
        <button type="button" className={s.play} onClick={() => setPlay((p) => !p)} aria-pressed={play}>{play ? "Pause" : "Play"}</button>
        <input type="range" min={0} max={assets.length - 1} value={i} onChange={(e) => { setPlay(false); setI(+e.target.value); }}
          aria-label="Scrub through the frames" aria-valuetext={`${DAY[a.day]} ${a.tm}, ${a.cap}`} />
      </div>
      <div className={s.rollStrip} aria-hidden="true">
        {assets.map((x, k) => <i key={x.id} style={{ background: x.avg, opacity: Math.abs(k - i) < 3 ? 1 : 0.55 }} className={k === i ? s.here : undefined} />)}
      </div>
    </section>
  );
}

/* ---------- archive board ---------- */
function Board({ assets, rooms, open }: { assets: Asset[]; rooms: Room[]; open: (list: Asset[], i: number) => void }) {
  const [day, setDay] = useState("all");
  const [room, setRoom] = useState("all");
  const [tag, setTag] = useState("all");
  const [mat, setMat] = useState("all");
  const [sort, setSort] = useState<"time" | "color">("time");
  const [pick, setPick] = useState<string[]>([]);
  const [picking, setPicking] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const m = location.hash.match(/board=([\w,-]+)/);
    if (m) { setPick(m[1].split(",").filter((id) => assets.some((a) => a.id === id)).slice(0, 9)); }
  }, [assets]);
  const mats = useMemo(() => { const c: Record<string, number> = {}; assets.forEach((a) => a.mat && (c[a.mat] = (c[a.mat] ?? 0) + 1)); return Object.entries(c).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([m]) => m); }, [assets]);
  const list = useMemo(() => {
    let l = assets.filter((a) => (day === "all" || a.day === day) && (room === "all" || a.room === room) && (tag === "all" || a.tag === tag) && (mat === "all" || a.mat === mat));
    if (sort === "color") l = [...l].sort((a, b) => (a.hue < 0 ? 999 : a.hue) - (b.hue < 0 ? 999 : b.hue));
    return l;
  }, [assets, day, room, tag, mat, sort]);
  const toggle = (id: string) => setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 9 ? p : [...p, id]));
  const share = async () => {
    const url = `${location.origin}${location.pathname}#board=${pick.join(",")}`;
    history.replaceState(null, "", `#board=${pick.join(",")}`);
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* the address bar has it */ }
  };
  const picked = pick.map((id) => assets.find((a) => a.id === id)!).filter(Boolean);
  return (
    <section className={s.board} aria-labelledby="board-h">
      <p className={s.partNo}>Archive</p>
      <h2 id="board-h" className={s.h2}>All {assets.length} frames. <em>Your board.</em></h2>
      <p className={s.dek}>Filter by day, room, what&apos;s in the frame or the material. Sort by color to turn the two days into a spectrum. Switch on board mode, pick up to nine frames, and share your board.</p>
      <div className={s.filters}>
        <label>Day<select value={day} onChange={(e) => setDay(e.target.value)}><option value="all">Both days</option><option value="D1">{DAY.D1}</option><option value="D2">{DAY.D2}</option></select></label>
        <label>Room<select value={room} onChange={(e) => setRoom(e.target.value)}><option value="all">All rooms</option>{rooms.map((r, i) => <option key={r.key} value={r.key}>{i + 1}. {r.title}</option>)}</select></label>
        <label>In the frame<select value={tag} onChange={(e) => setTag(e.target.value)}><option value="all">Everything</option>{(["space", "work", "people"] as const).map((t) => <option key={t} value={t}>{TAG[t]}</option>)}</select></label>
        <label>Material<select value={mat} onChange={(e) => setMat(e.target.value)}><option value="all">Any</option>{mats.map((m) => <option key={m} value={m}>{m}</option>)}</select></label>
        <div className={s.toggles}>
          <button type="button" aria-pressed={sort === "color"} onClick={() => setSort(sort === "color" ? "time" : "color")}>{sort === "color" ? "Sorted by color" : "Sort by color"}</button>
          <button type="button" aria-pressed={picking} onClick={() => setPicking((p) => !p)}>{picking ? "Board mode on" : "Make a board"}</button>
        </div>
      </div>
      <p className={s.mono}>{list.length} frames</p>
      <ul className={`${s.wall} ${sort === "color" ? s.colorWall : ""}`}>
        {list.map((a, i) => (
          <li key={a.id}>
            <button type="button" style={{ background: a.avg }} className={pick.includes(a.id) ? s.picked : undefined}
              onClick={() => (picking ? toggle(a.id) : open(list, i))} aria-pressed={picking ? pick.includes(a.id) : undefined}
              aria-label={`${picking ? "Add to board" : "Open"}: ${a.cap}`}>
              <img src={t480(a.id)} alt={a.cap} loading="lazy" decoding="async" width={a.w} height={a.h} />
              {pick.includes(a.id) && <b className={s.pickN}>{pick.indexOf(a.id) + 1}</b>}
            </button>
          </li>
        ))}
      </ul>
      {picked.length > 0 && (
        <aside className={s.myBoard} aria-label="Your board">
          <div className={s.myGrid}>{picked.map((a) => <img key={a.id} src={t480(a.id)} alt={a.cap} />)}</div>
          <div>
            <b>Your board · {picked.length} of 9</b>
            <p className={s.mono}>Frames by RN Collins, DDW 2026</p>
            <button type="button" onClick={share}>{copied ? "Link copied" : "Copy board link"}</button>
            <button type="button" onClick={() => { setPick([]); history.replaceState(null, "", location.pathname); }}>Clear</button>
          </div>
        </aside>
      )}
    </section>
  );
}

/* ---------- the whole thing ---------- */
export function DdwArchive({ data, roomPosts = {} }: { data: Archive; roomPosts?: Record<string, RoomPost[]> }) {
  const [mode, setMode] = useState<"story" | "roll" | "archive">("story");
  const [lb, setLb] = useState<{ list: Asset[]; i: number | null }>({ list: [], i: null });
  const open = useCallback((list: Asset[], i: number) => setLb({ list, i }), []);
  const byRoom = useMemo(() => { const m: Record<string, Asset[]> = {}; data.assets.forEach((a) => (m[a.room] ??= []).push(a)); return m; }, [data.assets]);
  const roomMap = useMemo(() => Object.fromEntries(data.rooms.map((r) => [r.key, r])), [data.rooms]);
  useEffect(() => { if (location.hash.startsWith("#board=")) setMode("archive"); }, []);
  const pickRoom = (k: string) => { setMode("story"); requestAnimationFrame(() => document.getElementById(`room-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const switchTo = (m: typeof mode) => { setMode(m); requestAnimationFrame(() => document.getElementById("modes")?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  return (
    <>
      <Intro data={data} />
      <nav id="modes" className={s.modes} aria-label="Ways to see the archive">
        {([["story", "Story", "Walk the route"], ["roll", "Camera roll", "Scrub both days"], ["archive", "Archive", "Every frame, your board"]] as const).map(([m, t, d]) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => switchTo(m)}><b>{t}</b><span>{d}</span></button>
        ))}
      </nav>
      {mode === "story" && (
        <>
          <RouteMap rooms={data.rooms} onPick={pickRoom} />
          {data.rooms.map((r, i) => (
            <div key={r.key}>
              {(i === 0 || data.rooms[i - 1].day !== r.day) && (
                <div className={s.dayCard}><span>Day {r.day === "D1" ? "one" : "two"}</span><b>{DAY[r.day]}</b></div>
              )}
              <RoomSection room={r} n={i + 1} assets={byRoom[r.key] ?? []} open={open} posts={roomPosts[r.key]} />
            </div>
          ))}
        </>
      )}
      {mode === "roll" && <CameraRoll assets={data.assets} rooms={roomMap} />}
      {mode === "archive" && <Board assets={data.assets} rooms={data.rooms} open={open} />}
      <Lightbox list={lb.list} index={lb.i} setIndex={(i) => setLb((x) => ({ ...x, i }))} rooms={roomMap} />
    </>
  );
}
