"use client";
// DDW 26: The Archive, take three (RN, Dec 8, 2026: "i dont think the ddw gallery makes sense... im confused"; she chose
// "Scroll story"). Just scroll: one full screen per room in the order I walked them, my own words first, then a strip of
// big photos with captions. A route bar shows where you are. Stickers fill in as you pass each room; two games at the end.
// Dec 11, 2026 cleanup (RN shared an 11-point website checklist and said "Proceed"): no eyebrow labels, less clutter,
// two typefaces (Unbounded, Instrument Sans) in four sizes, my photos full-bleed behind the hero and every room (the site's
// own plain header stays on top), a hero photo you can tap to switch, and mobile first. No preloader: most people arrive from a link on a phone.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import s from "../../app/field-kits/ddw-2026/ddw.module.css";
import { DDW_PUBLIC_PATHWAYS } from "../../lib/ddw-public-pathways";

export type Asset = {
  id: string; cap: string; tag: "space" | "work" | "people"; star: boolean; mat: string; room: string; day: "D1" | "D2";
  tm: string; src: string; w: number; h: number; hue: number; avg: string; file?: string; cropped?: boolean; workCredit?: string;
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
const DAY = { D1: "Saturday, Oct 17", D2: "Sunday, Oct 18" } as const;
const SHORT: Record<string, string> = { hotel: "Hotel", burgers: "Burgers", area51: "Area51", klokgebouw: "Klok", mu: "MU", pieteek: "Eek", cowboys: "Cowboys",
  centre: "Centre", hallenweg: "Fig", plugin: "Plug In", press: "Press", wwij: "WWij", powerhouse: "Powerhouse", tac: "TAC" };
const pic = (asset: Asset, size: "t" | "f") => `${BASE}/${size === "t" ? "t/" : ""}${asset.file ?? (asset.id + ".webp")}`;

/* ---------- small hooks ---------- */
function useSeen<T extends Element>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el); return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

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

function Sticker({ room, n, on }: { room: Room; n: number; on: boolean }) {
  return (
    <span className={`${s.sticker} ${on ? s.stickerOn : ""}`} style={{ "--acc": room.look.accent } as React.CSSProperties}>
      <b>{String(n).padStart(2, "0")}</b>
      <i>{SHORT[room.key] ?? room.title}</i>
    </span>
  );
}

/* ---------- full-screen viewer ---------- */
function Viewer({ list, index, setIndex }: { list: Asset[]; index: number | null; setIndex: (i: number | null) => void }) {
  const go = useCallback((d: number) => setIndex(index === null ? null : (index + d + list.length) % list.length), [index, list.length, setIndex]);
  const x0 = useRef<number | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const prior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => { document.body.style.overflow = overflow; if (prior?.isConnected) prior.focus(); };
  }, [open]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); setIndex(null); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      if (e.key === "Tab") {
        const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        if (!buttons?.length) return;
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (e.shiftKey && (document.activeElement === first || !dialog.current?.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !dialog.current?.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [index, go, setIndex]);
  if (index === null || !list[index]) return null;
  const a = list[index];
  return (
    <div ref={dialog} className={s.viewer} role="dialog" aria-modal="true" aria-label="Photo viewer" style={{ background: a.avg }}
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { if (x0.current === null) return; const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0.current = null; }}>
      <figure key={a.id}>
        <img src={pic(a, "f")} alt={a.cap} width={a.w} height={a.h} />
        <figcaption>{a.cap}{a.workCredit ? <span>{a.workCredit}</span> : null}<span>{a.tm} · {index + 1} / {list.length} · Photo: RN Collins{a.cropped ? " (cropped)" : ""}</span></figcaption>
      </figure>
      <button type="button" className={`${s.vBtn} ${s.vPrev}`} onClick={() => go(-1)} aria-label="Previous photo">←</button>
      <button type="button" className={`${s.vBtn} ${s.vNext}`} onClick={() => go(1)} aria-label="Next photo">→</button>
      <button ref={closeButton} type="button" className={s.vClose} onClick={() => setIndex(null)}>Close</button>
    </div>
  );
}

/* ---------- one room ---------- */
function RoomSection({ room, n, assets, posts, onOpen, onDone }: {
  room: Room; n: number; assets: Asset[]; posts?: RoomPost[]; onOpen: (list: Asset[], i: number) => void; onDone: (k: string) => void;
}) {
  const [ref, seen] = useSeen<HTMLElement>();
  const strip = useRef<HTMLUListElement | null>(null);
  const [at, setAt] = useState(0);
  const end = useRef<HTMLDivElement | null>(null);
  const list = useMemo(() => {
    const lead = assets.find((a) => a.id === room.lead);
    return lead ? [lead, ...assets.filter((a) => a !== lead)] : assets;
  }, [assets, room.lead]);
  useEffect(() => {
    const el = end.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { onDone(room.key); io.disconnect(); } });
    io.observe(el); return () => io.disconnect();
  }, [onDone, room.key]);
  const onScroll = () => {
    const el = strip.current; if (!el) return;
    const kids = [...el.children] as HTMLElement[];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, bd = Infinity;
    kids.forEach((k, i) => { const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    setAt(best);
  };
  const rest = list.slice(1);
  const nudge = (d: number) => { const el = strip.current; if (!el) return; const k = el.children[Math.max(0, Math.min(rest.length - 1, at + d))] as HTMLElement; el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.offsetWidth) / 2, behavior: "smooth" }); };
  return (
    <section id={`room-${room.key}`} ref={ref} className={`${s.room} ${seen ? s.on : ""}`} data-room={room.key}
      style={{ "--bg": room.look.bg, "--ink": room.look.ink, "--acc": room.look.accent } as React.CSSProperties} aria-labelledby={`h-${room.key}`}>
      <div className={s.roomHead}>
        {list[0] ? (
          <button type="button" className={s.roomBg} onClick={() => onOpen(list, 0)} aria-label={`Open full screen: ${list[0].cap}`} style={{ background: list[0].avg }}>
            <img src={pic(list[0], "f")} alt={list[0].cap} width={list[0].w} height={list[0].h} loading="lazy" decoding="async" />
          </button>
        ) : null}
        <div className={s.roomText}>
          <h2 id={`h-${room.key}`} className={s.roomH}><b>{String(n).padStart(2, "0")}</b> {room.title}</h2>
          <p className={s.when}>{DAY[room.day].split(",")[0]} {room.start} to {room.end} · {room.place}</p>
          {room.words?.length ? (
            // My own words, recorded in this room and confirmed by me. No quote marks (rule 6).
            <div className={s.words}>{room.words.map((w) => <p key={w}>{w}</p>)}</div>
          ) : null}
        </div>
      </div>
      <div className={s.stripWrap}>
        <ul className={s.strip} ref={strip} onScroll={onScroll} aria-label={`${room.title}: ${rest.length} more photos, swipe sideways`}>
          {rest.map((a, j) => (
            <li key={a.id}>
              <button type="button" onClick={() => onOpen(list, j + 1)} aria-label={`Open full screen: ${a.cap}`} style={{ background: a.avg }}>
                <img src={pic(a, "f")} alt={a.cap} width={a.w} height={a.h} loading="lazy" decoding="async" />
              </button>
              <p>{a.cap}{a.workCredit ? <> · {a.workCredit}</> : null}</p>
            </li>
          ))}
        </ul>
        {rest.length > 1 ? (
          <div className={s.stripBar}>
            <span>{at + 1} / {rest.length}</span>
            <button type="button" onClick={() => nudge(-1)} aria-label="Previous photo" disabled={at === 0}>←</button>
            <button type="button" onClick={() => nudge(1)} aria-label="Next photo" disabled={at === rest.length - 1}>→</button>
          </div>
        ) : null}
      </div>
      {posts?.length ? (
        <div className={s.posts}>
          <h3 className={s.sub}>My posts from this room</h3>
          <ul>
            {posts.map((p) => (
              <li key={p.href}><a href={p.href}>{p.cover ? <img src={p.cover} alt="" loading="lazy" /> : null}<span><small>{p.brand}</small>{p.title}</span></a></li>
            ))}
          </ul>
        </div>
      ) : null}
      <div ref={end} aria-hidden="true" />
    </section>
  );
}

/* ---------- games ---------- */
function shuffle<T>(a: T[]) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function Games({ rooms, assets }: { rooms: Room[]; assets: Asset[] }) {
  const [game, setGame] = useState<"room" | "mat" | null>(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [pickd, setPickd] = useState<string | null>(null);
  // "What's it made of?" uses only photos whose caption names the material, so every answer is checkable.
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
  const label = (x: string) => (game === "room" ? `${rooms.findIndex((r) => r.key === x) + 1}. ${rooms.find((r) => r.key === x)?.title}` : x);
  const q = qs[round];
  const answer = (x: string) => { if (pickd) return; setPickd(x); if (x === q.right) setScore((v) => v + 1); };
  const reset = (g: "room" | "mat" | null) => { setGame(g); setRound(0); setScore(0); setPickd(null); };
  return (
    <div className={s.games}>
      {!game && (
        <div className={s.gamePick}>
          <button type="button" onClick={() => reset("room")}><b>Which room?</b><span>See a photo, name the stop on my route.</span></button>
          <button type="button" onClick={() => reset("mat")} disabled={matPool.length < 10}><b>What&apos;s it made of?</b><span>Mycelium, glass, wool, wood: guess the material.</span></button>
        </div>
      )}
      {game && q && (
        <div className={s.quiz} key={round}>
          <p className={s.meta}>{round + 1} of {qs.length} · score {score}</p>
          <img src={pic(q.a, "t")} alt={pickd ? q.a.cap : "Guess from this photo"} width={q.a.w} height={q.a.h} />
          <div className={s.opts}>
            {q.opts.map((o) => (
              <button key={o} type="button" onClick={() => answer(o)} className={pickd ? (o === q.right ? s.right : o === pickd ? s.wrong : s.faded) : undefined}>{label(o)}</button>
            ))}
          </div>
          {pickd && (
            <div className={s.reveal}>
              <b>{pickd === q.right ? "Yes!" : `It's ${label(q.right)}.`}</b>
              <span>{q.a.cap}</span>
              <button type="button" onClick={() => { setPickd(null); setRound((r) => r + 1); }}>{round + 1 < qs.length ? "Next →" : "See my score"}</button>
            </div>
          )}
        </div>
      )}
      {game && !q && (
        <div className={s.gamePick}>
          <p className={s.score}>{score} / {qs.length}</p>
          <p>{score >= 8 ? "You basically walked it with me." : score >= 5 ? "Solid. Scroll back up and look again." : "Scroll back through the rooms, then try again."}</p>
          <button type="button" onClick={() => reset(game)}><b>Play again</b></button>
          <button type="button" onClick={() => reset(null)}><b>Other game</b></button>
        </div>
      )}
    </div>
  );
}

/* ---------- the page ---------- */
export function DdwArchive({ data, roomPosts = {} }: { data: Archive; roomPosts?: Record<string, RoomPost[]> }) {
  const { rooms, assets } = data;
  const byRoom = useMemo(() => { const m: Record<string, Asset[]> = {}; assets.forEach((a) => (m[a.room] ??= []).push(a)); return m; }, [assets]);
  const [got, addSticker] = useStickers();
  const [cur, setCur] = useState<string | null>(null);
  const [view, setView] = useState<{ list: Asset[]; i: number | null }>({ list: [], i: null });
  const setViewerIndex = useCallback((i: number | null) => setView((v) => ({ ...v, i })), []);
  const [heroRef, heroSeen] = useSeen<HTMLElement>("0px");
  // The hero photo: one lead photo per stop, in route order; tapping it switches to the next.
  const heroPics = useMemo(() => rooms.map((r) => assets.find((a) => a.id === r.lead)).filter((a): a is Asset => !!a), [rooms, assets]);
  const [hi, setHi] = useState(0);
  const hero = heroPics[hi];
  const onDone = useCallback((k: string) => addSticker(k), [addSticker]);
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("section[data-room]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(e.target.getAttribute("data-room"))), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e)); return () => io.disconnect();
  }, []);
  const ci = rooms.findIndex((r) => r.key === cur);
  const go = (k: string) => document.getElementById(`room-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <>
      <header ref={heroRef} className={`${s.hero} ${heroSeen ? s.on : ""}`}>
        {hero ? (
          <button type="button" className={s.heroBg} onClick={() => setHi((i) => (i + 1) % heroPics.length)}
            aria-label={`Show another photo (${hi + 1} of ${heroPics.length}). Now: ${hero.cap}`}>
            <img key={hero.id} src={pic(hero, "f")} alt="" width={hero.w} height={hero.h} fetchPriority="high" />
          </button>
        ) : null}
        <h1 className={s.h1}><span>DDW</span><b>26</b><em>The Archive</em></h1>
        {/* My own words, confirmed by me on Dec 7, 2026 (X00 master intro). No quote marks. */}
        <div className={s.heroWords}>
          <p>A friend was coming to Holland, so I googled how to make the most of the trip, and that&apos;s how I found Dutch Design Week.</p>
          <p>It really was an entire weekend of awe and wonder, with the coolest, chillest, most creative people.</p>
          <p>This is everything I saw, day by day.</p>
        </div>
        <p className={s.meta}>{data.stats.shown} photos · {rooms.length} stops · October 17–18, 2026 · tap the photo to switch it</p>
        <div className={s.heroActions}>
          <a className={s.down} href={`#room-${rooms[0].key}`}>Walk my route ↓</a>
          <a className={s.more} href="#ddw-public-work">Related published work ↓</a>
        </div>
      </header>

      <nav id="ddw-public-work" className={s.related} aria-labelledby="ddw-related-title">
        <h2 id="ddw-related-title">Beyond the photographs</h2>
        <ul>
          {DDW_PUBLIC_PATHWAYS.filter((item) => item.id !== "archive").map((item) => (
            <li key={item.id}><a href={item.href}><b>{item.title}</b><span>{item.detail}</span></a></li>
          ))}
        </ul>
      </nav>

      <nav className={`${s.route} ${cur ? s.routeOn : ""}`} aria-label="My route">
        <span className={s.routeNow}>{ci >= 0 ? <><b>{String(ci + 1).padStart(2, "0")}</b>{rooms[ci].title}</> : "My route"}</span>
        <ol>
          {rooms.map((r, i) => (
            <li key={r.key}>
              <button type="button" onClick={() => go(r.key)} aria-label={`${i + 1}. ${r.title}`} aria-current={cur === r.key ? "step" : undefined}
                className={got.includes(r.key) ? s.done : undefined} style={{ "--acc": r.look.accent } as React.CSSProperties} />
            </li>
          ))}
        </ol>
      </nav>

      {rooms.map((r, i) => (
        <div key={r.key}>
          {(i === 0 || rooms[i - 1].day !== r.day) && (
            <div className={s.dayCard}><b>Day {r.day === "D1" ? "one" : "two"}: {DAY[r.day]}</b></div>
          )}
          <RoomSection room={r} n={i + 1} assets={byRoom[r.key] ?? []} posts={roomPosts[r.key]} onOpen={(list, j) => setView({ list, i: j })} onDone={onDone} />
        </div>
      ))}

      <section className={s.finale} aria-labelledby="fin-h">
        <h2 id="fin-h" className={s.finH}>Your sticker book</h2>
        <p className={s.meta}>You walked {got.length} of {rooms.length} stops. Tap a sticker to go back to it.</p>
        <div className={s.book}>
          {rooms.map((r, i) => (
            <button key={r.key} type="button" onClick={() => go(r.key)} aria-label={`${r.title}${got.includes(r.key) ? ", collected" : ", not yet"}`}>
              <Sticker room={r} n={i + 1} on={got.includes(r.key)} />
            </button>
          ))}
        </div>
        <h2 className={s.finH}>Play the archive</h2>
        <Games rooms={rooms} assets={assets} />
      </section>

      <Viewer list={view.list} index={view.i} setIndex={setViewerIndex} />
    </>
  );
}
