"use client";
// DDW 26: The Archive, take two (RN, Dec 7, 2026: "did you take relevant roles to reimagine it bc it seems exactly like
// the htw field kit one"). Creative direction: a city made of photos. Every frame sits at its real place on the map of
// Eindhoven, clustered by room, with my route glowing between them. Drag and zoom like a moodboard; tap a cluster and the
// room plays as Stories; finish a room to earn its sticker; play "Which room?" and "What's it made of?".
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import s from "../../app/field-kits/ddw-2026/ddw.module.css";

export type Asset = {
  id: string; cap: string; tag: "space" | "work" | "people"; star: boolean; mat: string; room: string; day: "D1" | "D2";
  tm: string; src: string; w: number; h: number; hue: number; avg: string;
};
export type Room = {
  key: string; day: "D1" | "D2"; title: string; place: string; ll: [number, number]; lead: string; count: number;
  start: string; end: string; look: { name: string; bg: string; ink: string; accent: string };
  words?: string[]; // my own confirmed lines, recorded in this room (DDW-RN-WORDS-DRAFT-2026-12-07.md)
};
export type RoomPost = { slug: string; title: string; brand: string; href: string; cover?: string };
export type Archive = {
  stats: { items: number; photos: number; moments: number; soundbites: number; videos: number; places: number; shown: number };
  rooms: Room[];
  assets: Asset[];
};

const BASE = "/field-kits/ddw-2026";
const DAY = { D1: "Sat Oct 17", D2: "Sun Oct 18" } as const;
const pic = (id: string, size: "m" | "t" | "f") => (size === "f" ? `${BASE}/${id}.webp` : `${BASE}/${size}/${id}.webp`);
const WW = 5200, WH = 4400; // the world, in px
const SHORT: Record<string, string> = { hotel: "Hotel", burgers: "Burgers", area51: "Area51", klokgebouw: "Klok", mu: "MU", pieteek: "Eek", cowboys: "Cowboys",
  centre: "Centre", hallenweg: "Fig", plugin: "Plug In", press: "Press", wwij: "WWij", powerhouse: "Powerhouse", tac: "TAC" };

/* ---------- layout: rooms at their map positions, photos in a spiral around each ---------- */
type Placed = Asset & { x: number; y: number; pw: number; ph: number; rot: number };
function layout(rooms: Room[], assets: Asset[]) {
  const lat = rooms.map((r) => r.ll[0]), lon = rooms.map((r) => r.ll[1]);
  const [la0, la1, lo0, lo1] = [Math.min(...lat), Math.max(...lat), Math.min(...lon), Math.max(...lon)];
  const pad = 700;
  const k = Math.min((WW - 2 * pad) / ((lo1 - lo0) * 0.623), (WH - 2 * pad) / (la1 - la0));
  const c = rooms.map((r) => [pad + (r.ll[1] - lo0) * 0.623 * k, WH - pad - (r.ll[0] - la0) * k]);
  // push clusters apart so none overlap (sized by how many frames each holds)
  const rad = rooms.map((r) => Math.round(120 + Math.sqrt(r.count) * 62));
  for (let it = 0; it < 300; it++) for (let a = 0; a < c.length; a++) for (let b = a + 1; b < c.length; b++) {
    const dx = c[b][0] - c[a][0], dy = c[b][1] - c[a][1], d = Math.hypot(dx, dy) || 1, need = rad[a] + rad[b] + 90;
    if (d < need) { const m = (need - d) / 2, ux = dx / d, uy = dy / d; c[a][0] -= ux * m; c[a][1] -= uy * m; c[b][0] += ux * m; c[b][1] += uy * m; }
  }
  for (const p of c) { p[0] = Math.round(Math.max(360, Math.min(WW - 360, p[0]))); p[1] = Math.round(Math.max(420, Math.min(WH - 360, p[1]))); }
  const center: Record<string, [number, number]> = {};
  rooms.forEach((r, i) => (center[r.key] = [c[i][0], c[i][1]]));
  const placed: Placed[] = [];
  const by: Record<string, Asset[]> = {};
  assets.forEach((a) => (by[a.room] ??= []).push(a));
  for (const r of rooms) {
    const list = [...(by[r.key] ?? [])].sort((a, b) => Number(b.id === r.lead) - Number(a.id === r.lead) || Number(b.star) - Number(a.star));
    list.forEach((a, i) => {
      const ang = i * 2.39996, dist = i === 0 ? 0 : 58 * Math.sqrt(i) + 40;
      const base = i === 0 ? 300 : a.star ? 190 : 140;
      const sc = base / Math.max(a.w, a.h);
      // deterministic tilt from the id
      let hsh = 0; for (const ch of a.id) hsh = (hsh * 31 + ch.charCodeAt(0)) | 0;
      placed.push({ ...a, x: Math.round(center[r.key][0] + Math.cos(ang) * dist), y: Math.round(center[r.key][1] + Math.sin(ang) * dist), pw: Math.round(a.w * sc), ph: Math.round(a.h * sc), rot: i === 0 ? 0 : Math.round(((hsh % 9) - 4) * 9) / 10 });
    });
  }
  return { center, placed, rad: Object.fromEntries(rooms.map((r, i) => [r.key, rad[i]])) };
}

/* ---------- stickers (a per-viewer convenience, so browser storage) ---------- */
function useStickers() {
  const [got, setGot] = useState<string[]>([]);
  useEffect(() => { try { setGot(JSON.parse(localStorage.getItem("ddw26-stickers") || "[]")); } catch { /* private mode */ } }, []);
  const add = useCallback((k: string) => setGot((g) => {
    if (g.includes(k)) return g;
    const n = [...g, k];
    try { localStorage.setItem("ddw26-stickers", JSON.stringify(n)); } catch { /* ignore */ }
    return n;
  }), []);
  return [got, add] as const;
}

function Sticker({ room, n, on, big }: { room: Room; n: number; on: boolean; big?: boolean }) {
  return (
    <span className={`${s.sticker} ${on ? s.stickerOn : ""} ${big ? s.stickerBig : ""}`} style={{ "--acc": room.look.accent, "--sbg": room.look.bg, "--sink": room.look.ink } as React.CSSProperties}>
      <b>{String(n).padStart(2, "0")}</b>
      <i>{SHORT[room.key] ?? room.title}</i>
    </span>
  );
}

/* ---------- stories ---------- */
function Stories({ rooms, byRoom, start, onClose, onDone, posts, got }: {
  rooms: Room[]; byRoom: Record<string, Asset[]>; start: { room: string; i: number }; onClose: () => void; onDone: (k: string) => void;
  posts: Record<string, RoomPost[]>; got: string[];
}) {
  const [room, setRoom] = useState(start.room);
  const hasWords = (r: string) => (rooms.find((x) => x.key === r)?.words?.length ?? 0) > 0;
  const [i, setI] = useState(start.i === 0 && hasWords(start.room) ? -1 : start.i);
  const [paused, setPaused] = useState(false);
  const [t, setT] = useState(0);
  const list = byRoom[room] ?? [];
  const ri = rooms.findIndex((r) => r.key === room);
  const R = rooms[ri];
  const end = i >= list.length;
  const DUR = i === -1 ? 7000 : 3800;
  const next = useCallback(() => { setT(0); setI((x) => x + 1); }, []);
  const prev = useCallback(() => { setT(0); setI((x) => Math.max(hasWords(room) ? -1 : 0, x - 1)); }, [room]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (end) onDone(room); }, [end, room, onDone]);
  useEffect(() => {
    if (paused || end) return;
    let raf = 0, last = performance.now();
    const tick = (now: number) => { setT((v) => { const nv = v + (now - last); last = now; if (nv >= DUR) { next(); return 0; } return nv; }); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, end, i, room, next]);
  useEffect(() => { const n = list[i + 1]; if (n) { const im = new Image(); im.src = pic(n.id, "f"); } }, [i, list]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); if (e.key === " ") { e.preventDefault(); setPaused((p) => !p); } };
    document.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose, next, prev]);
  const goRoom = (d: number) => { const nr = rooms[(ri + d + rooms.length) % rooms.length]; setRoom(nr.key); setI(nr.words?.length ? -1 : 0); setT(0); };
  const a = list[Math.max(0, Math.min(i, list.length - 1))];
  const y0 = useRef<number | null>(null);
  return (
    <div className={s.stories} role="dialog" aria-modal="true" aria-label={`Stories: ${R.title}`}
      style={{ "--acc": R.look.accent, background: end ? R.look.bg : a?.avg } as React.CSSProperties}
      onTouchStart={(e) => (y0.current = e.touches[0].clientY)}
      onTouchEnd={(e) => { if (y0.current !== null && e.changedTouches[0].clientY - y0.current > 90) onClose(); y0.current = null; }}>
      <div className={s.stTop}>
        <div className={s.stBar} aria-hidden="true"><i style={{ width: `${end ? 100 : i < 0 ? 0 : ((i + t / DUR) / list.length) * 100}%` }} /></div>
        <div className={s.stHead}>
          <span className={s.stNo}>{String(ri + 1).padStart(2, "0")}</span>
          <span><b>{R.title}</b><small>{DAY[R.day]} · {end || i < 0 ? `${R.start} to ${R.end}` : a?.tm} · {i < 0 ? `${list.length} photos` : `${end ? list.length : i + 1} / ${list.length}`}</small></span>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"} className={s.stIcon}>{paused ? "▶" : "❚❚"}</button>
          <button type="button" onClick={onClose} aria-label="Close stories" className={s.stIcon}>✕</button>
        </div>
      </div>
      {i === -1 && (
        <div className={s.stIntro} style={{ color: R.look.ink, background: R.look.bg }}>
          <p className={s.kick}>Room {String(ri + 1).padStart(2, "0")} · {R.place}</p>
          <h3>{R.title}</h3>
          {/* My own words from my recordings in this room, confirmed by me; no quote marks (rule 6). */}
          <div className={s.words}>{R.words!.map((w) => <p key={w}>{w}</p>)}</div>
          <button type="button" className={s.stNext} onClick={next} aria-label="Start the photos" />
        </div>
      )}
      {!end && i >= 0 && a && (
        <>
          <figure className={s.stFig} key={a.id}>
            <img src={pic(a.id, "f")} alt={a.cap} width={a.w} height={a.h} />
          </figure>
          <p className={s.stCap}>{a.cap}</p>
          <button type="button" className={s.stPrev} onClick={prev} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} aria-label="Previous frame" />
          <button type="button" className={s.stNext} onClick={next} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} aria-label="Next frame" />
        </>
      )}
      {end && (
        <div className={s.stEnd} style={{ color: R.look.ink }}>
          <p className={s.kick}>{got.includes(room) ? "Sticker collected" : "New sticker"}</p>
          <Sticker room={R} n={ri + 1} on big />
          <h3>{R.title}, done.</h3>
          <p>{list.length} photos, {R.place}.</p>
          {posts[room]?.length ? (
            <div className={s.stPosts}>
              <p className={s.kick}>My posts from this room</p>
              <ul>
                {posts[room].map((p) => (
                  <li key={p.href}><a href={p.href}>{p.cover ? <img src={p.cover} alt="" /> : null}<span><small>{p.brand}</small>{p.title}</span></a></li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className={s.stBtns}>
            <button type="button" onClick={() => goRoom(1)}>Next room →</button>
            <button type="button" onClick={() => { setI(R.words?.length ? -1 : 0); setT(0); }}>Replay</button>
            <button type="button" onClick={onClose}>Back to the city</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- games ---------- */
function shuffle<T>(a: T[]) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function Play({ rooms, assets, onClose }: { rooms: Room[]; assets: Asset[]; onClose: () => void }) {
  const [game, setGame] = useState<"room" | "mat" | null>(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [pickd, setPickd] = useState<string | null>(null);
  // "What's it made of?" uses only frames whose caption names the material, so every answer is checkable.
  const matPool = useMemo(() => assets.filter((a) => a.mat && new RegExp(`\\b${a.mat}`, "i").test(a.cap)), [assets]);
  const mats = useMemo(() => [...new Set(matPool.map((a) => a.mat))], [matPool]);
  const qs = useMemo(() => {
    if (!game) return [];
    const pool = game === "room" ? shuffle(assets.filter((a) => a.tag !== "people")).slice(0, 10) : shuffle(matPool).slice(0, 10);
    return pool.map((a) => {
      const right = game === "room" ? a.room : a.mat;
      const others = shuffle((game === "room" ? rooms.map((r) => r.key) : mats).filter((x) => x !== right)).slice(0, 2);
      return { a, right, opts: shuffle([right, ...others]) };
    });
  }, [game, assets, matPool, mats, rooms]);
  useEffect(() => { document.body.style.overflow = "hidden"; const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); document.addEventListener("keydown", k); return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", k); }; }, [onClose]);
  const label = (x: string) => (game === "room" ? `${rooms.findIndex((r) => r.key === x) + 1}. ${rooms.find((r) => r.key === x)?.title}` : x);
  const q = qs[round];
  const answer = (x: string) => { if (pickd) return; setPickd(x); if (x === q.right) setScore((v) => v + 1); };
  const nextQ = () => { setPickd(null); setRound((r) => r + 1); };
  const reset = (g: "room" | "mat" | null) => { setGame(g); setRound(0); setScore(0); setPickd(null); };
  return (
    <div className={s.play} role="dialog" aria-modal="true" aria-label="Games">
      <button type="button" className={s.playClose} onClick={onClose}>✕ Close</button>
      {!game && (
        <div className={s.playPick}>
          <p className={s.kick}>Play the archive</p>
          <h3>Two games, ten photos each.</h3>
          <button type="button" onClick={() => reset("room")}><b>Which room?</b><span>See a frame, name the stop on my route.</span></button>
          <button type="button" onClick={() => reset("mat")} disabled={matPool.length < 10}><b>What&apos;s it made of?</b><span>Mycelium, glass, wool, wood: guess the material.</span></button>
        </div>
      )}
      {game && q && (
        <div className={s.quiz} key={round}>
          <p className={s.kick}>{game === "room" ? "Which room?" : "What's it made of?"} · {round + 1} / {qs.length} · score {score}</p>
          <img src={pic(q.a.id, "t")} alt={pickd ? q.a.cap : "Guess from this photo"} width={q.a.w} height={q.a.h} />
          <div className={s.opts}>
            {q.opts.map((o) => (
              <button key={o} type="button" onClick={() => answer(o)}
                className={pickd ? (o === q.right ? s.right : o === pickd ? s.wrong : s.faded) : undefined}>{label(o)}</button>
            ))}
          </div>
          {pickd && (
            <div className={s.reveal}>
              <b>{pickd === q.right ? "Yes!" : `It's ${label(q.right)}.`}</b>
              <span>{q.a.cap}</span>
              <button type="button" onClick={nextQ}>{round + 1 < qs.length ? "Next →" : "See my score"}</button>
            </div>
          )}
        </div>
      )}
      {game && !q && (
        <div className={s.playPick}>
          <p className={s.kick}>Final score</p>
          <h3 className={s.score}>{score} / {qs.length}</h3>
          <p>{score >= 8 ? "You basically walked it with me." : score >= 5 ? "Solid. Go back into the city and look again." : "Open the Stories, then try again."}</p>
          <button type="button" onClick={() => reset(game)}><b>Play again</b></button>
          <button type="button" onClick={() => reset(null)}><b>Other game</b></button>
        </div>
      )}
    </div>
  );
}

/* ---------- the city ---------- */
export function DdwArchive({ data, roomPosts = {} }: { data: Archive; roomPosts?: Record<string, RoomPost[]> }) {
  const { rooms, assets } = data;
  const { center, placed, rad } = useMemo(() => layout(rooms, assets), [rooms, assets]);
  const byRoom = useMemo(() => { const m: Record<string, Asset[]> = {}; assets.forEach((a) => (m[a.room] ??= []).push(a)); return m; }, [assets]);
  const box = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 0.2 });
  const [fly, setFly] = useState(false);
  const [ready, setReady] = useState(false);
  const [story, setStory] = useState<{ room: string; i: number } | null>(null);
  const [play, setPlay] = useState(false);
  const [book, setBook] = useState(false);
  const [got, addSticker] = useStickers();
  const drag = useRef<{ id: number; x: number; y: number; vx: number; vy: number; moved: number } | null>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; k: number } | null>(null);

  const fit = useCallback(() => {
    const el = box.current; if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const k = Math.min(width / WW, height / WH) * 1.08;
    setView({ k, x: (width - WW * k) / 2, y: (height - WH * k) / 2 });
  }, []);
  useEffect(() => { fit(); const t = setTimeout(() => setReady(true), 120); window.addEventListener("resize", fit); return () => { clearTimeout(t); window.removeEventListener("resize", fit); }; }, [fit]);

  const flyTo = useCallback((key: string) => {
    const el = box.current; if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const [cx, cy] = center[key];
    const k = Math.min(1.1, Math.min(width, height) / (rad[key] * 2.6));
    setFly(true); setView({ k, x: width / 2 - cx * k, y: height / 2 - cy * k });
    setTimeout(() => setFly(false), 900);
  }, [center, rad]);

  const zoomAt = (cx: number, cy: number, f: number) => setView((v) => {
    const k = Math.max(0.12, Math.min(2.4, v.k * f));
    return { k, x: cx - ((cx - v.x) * k) / v.k, y: cy - ((cy - v.y) * k) / v.k };
  });
  useEffect(() => {
    const el = box.current; if (!el) return;
    const w = (e: WheelEvent) => { e.preventDefault(); const r = el.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0015)); };
    el.addEventListener("wheel", w, { passive: false });
    return () => el.removeEventListener("wheel", w);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) { const [a, b] = [...pts.current.values()]; pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), k: view.k }; drag.current = null; return; }
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: 0 };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pts.current.size === 2) {
      const [a, b] = [...pts.current.values()]; const r = box.current!.getBoundingClientRect();
      const d = Math.hypot(a.x - b.x, a.y - b.y); zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, (pinch.current.k * (d / pinch.current.d)) / view.k);
      return;
    }
    const g = drag.current; if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y; g.moved = Math.max(g.moved, Math.hypot(dx, dy));
    if (g.moved > 4) { (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); setView((v) => ({ ...v, x: g.vx + dx, y: g.vy + dy })); }
  };
  const onUp = (e: React.PointerEvent) => {
    pts.current.delete(e.pointerId); if (pts.current.size < 2) pinch.current = null;
    const g = drag.current; drag.current = null;
    if (g && g.moved <= 4) {
      const t = (e.target as HTMLElement).closest("[data-id],[data-room]") as HTMLElement | null;
      if (t?.dataset.id) { const a = assets.find((x) => x.id === t.dataset.id)!; setStory({ room: a.room, i: (byRoom[a.room] ?? []).indexOf(a) }); }
      else if (t?.dataset.room) flyTo(t.dataset.room);
    }
  };
  const size = view.k > 0.55 ? "t" : "m";
  const path = (d: string) => rooms.filter((r) => r.day === d).map((r, i) => `${i ? "L" : "M"}${center[r.key][0]} ${center[r.key][1]}`).join(" ");
  const onDone = useCallback((k: string) => addSticker(k), [addSticker]);

  return (
    <>
      <section className={s.app} aria-label="The archive as a map of Eindhoven">
        <header className={s.bar}>
          <span className={s.mark}>DDW<b>26</b><i>The Archive · RN Collins</i></span>
          <nav className={s.barNav}>
            <button type="button" onClick={() => setStory({ room: rooms[0].key, i: 0 })}>▶ Stories</button>
            <button type="button" onClick={() => setPlay(true)}>Play</button>
            <button type="button" onClick={() => setBook(true)} aria-label={`Stickers: ${got.length} of ${rooms.length}`}>★ {got.length}/{rooms.length}</button>
            <a href="#hire">Hire me</a>
          </nav>
        </header>
        <div className={`${s.stage} ${ready ? s.ready : ""}`} ref={box} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <div className={`${s.world} ${fly ? s.fly : ""}`} style={{ width: WW, height: WH, transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}>
            <svg className={s.routes} width={WW} height={WH} aria-hidden="true">
              <defs>
                <linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#ff6a3d" /><stop offset="1" stopColor="#ff2e88" /></linearGradient>
                <linearGradient id="g2" x1="0" x2="1"><stop offset="0" stopColor="#8a5cff" /><stop offset="1" stopColor="#29d3ff" /></linearGradient>
              </defs>
              <path d={path("D1")} className={s.r1} pathLength={1} />
              <path d={path("D2")} className={s.r2} pathLength={1} />
            </svg>
            {rooms.map((r, i) => (
              <button key={r.key} type="button" data-room={r.key} className={`${s.label} ${view.k > 0.34 ? s.labelFull : ""}`}
                style={{ left: center[r.key][0], top: center[r.key][1] - rad[r.key] - 20, "--acc": r.look.accent, "--ik": Math.max(1, Math.min(7, 1 / view.k)) } as React.CSSProperties}
                aria-label={`Go to room ${i + 1}, ${r.title}`}>
                <b>{i + 1}</b><span>{r.title}<small>{DAY[r.day].slice(0, 3)} {r.start} · {r.count} photos</small></span>
              </button>
            ))}
            {placed.map((p, i) => (
              <button key={p.id} type="button" data-id={p.id} className={s.ph} aria-label={`Open: ${p.cap}`}
                style={{ left: p.x - p.pw / 2, top: p.y - p.ph / 2, width: p.pw, height: p.ph, background: p.avg, "--r": `${p.rot}deg`, transitionDelay: ready ? `${Math.min(i, 465) * 3}ms` : "0ms" } as React.CSSProperties}>
                <img src={pic(p.id, size)} alt="" draggable={false} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <div className={`${s.intro} ${ready ? s.introOut : ""}`} aria-hidden="true">
            <b>{data.stats.shown} photos.</b><b>2 days.</b><b>1 city.</b>
          </div>
          <div className={s.zoom}>
            <button type="button" onClick={() => { const r = box.current!.getBoundingClientRect(); zoomAt(r.width / 2, r.height / 2, 1.4); }} aria-label="Zoom in">+</button>
            <button type="button" onClick={() => { const r = box.current!.getBoundingClientRect(); zoomAt(r.width / 2, r.height / 2, 1 / 1.4); }} aria-label="Zoom out">−</button>
            <button type="button" onClick={fit} aria-label="Show the whole city">⤢</button>
          </div>
          <p className={s.hint}>Drag to walk · scroll or pinch to zoom · tap a photo for Stories</p>
        </div>
        <ol className={s.chips} aria-label="Rooms on my route">
          {rooms.map((r, i) => (
            <li key={r.key}>
              <button type="button" onClick={() => { flyTo(r.key); }} onDoubleClick={() => setStory({ room: r.key, i: 0 })} style={{ "--acc": r.look.accent } as React.CSSProperties}>
                <b>{i + 1}</b>{r.title}{got.includes(r.key) ? " ★" : ""}
              </button>
              <button type="button" className={s.chipPlay} onClick={() => setStory({ room: r.key, i: 0 })} aria-label={`Play ${r.title} as Stories`}>▶</button>
            </li>
          ))}
        </ol>
      </section>

      {story && <Stories rooms={rooms} byRoom={byRoom} start={story} onClose={() => setStory(null)} onDone={onDone} posts={roomPosts} got={got} />}
      {play && <Play rooms={rooms} assets={assets} onClose={() => setPlay(false)} />}
      {book && (
        <div className={s.book} role="dialog" aria-modal="true" aria-label="Sticker book" onClick={(e) => e.target === e.currentTarget && setBook(false)}>
          <div className={s.bookIn}>
            <p className={s.kick}>Sticker book · {got.length} of {rooms.length}</p>
            <h3>{got.length === rooms.length ? "Every room. You walked the whole route." : "Finish a room's Stories to collect its sticker."}</h3>
            <div className={s.bookGrid}>
              {rooms.map((r, i) => (
                <button key={r.key} type="button" onClick={() => { setBook(false); setStory({ room: r.key, i: 0 }); }} aria-label={`${r.title}${got.includes(r.key) ? ", collected" : ""}`}>
                  <Sticker room={r} n={i + 1} on={got.includes(r.key)} />
                </button>
              ))}
            </div>
            <button type="button" className={s.bookClose} onClick={() => setBook(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
