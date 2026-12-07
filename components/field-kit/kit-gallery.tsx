"use client";
// One section's gallery: filter chips, a mixed grid (the lead photo spans two columns), short clips and a lightbox
// with arrows, swipe and keyboard. Client-side only for the chips and the lightbox; the photos are plain <img>.
import { useCallback, useEffect, useMemo, useState } from "react";
import type { KitPhoto, KitVideo } from "../../lib/field-kits";
import s from "../../app/field-kits/field-kit.module.css";

const LABEL: Record<string, string> = { all: "All", space: "The space", work: "The work", people: "The people" };

export function KitGallery({ kit, photos, videos, lead }: { kit: string; photos: KitPhoto[]; videos?: KitVideo[]; lead: string }) {
  const [tag, setTag] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: photos.length };
    for (const p of photos) c[p.tag] = (c[p.tag] ?? 0) + 1;
    return c;
  }, [photos]);
  const shown = useMemo(() => (tag === "all" ? photos : photos.filter((p) => p.tag === tag)), [photos, tag]);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const [x0, setX0] = useState<number | null>(null);
  const cur = open === null ? null : shown[open];

  return (
    <>
      <div className={s.chips} role="group" aria-label="Filter photos">
        {(["all", "space", "work", "people"] as const)
          .filter((t) => counts[t])
          .map((t) => (
            <button key={t} type="button" className={s.chip} aria-pressed={tag === t} onClick={() => setTag(t)}>
              {LABEL[t]} <b>{counts[t]}</b>
            </button>
          ))}
      </div>
      <ul className={s.grid}>
        {shown.map((p, i) => (
          <li key={p.id} className={tag === "all" && p.id === lead ? s.big : p.h > p.w ? s.tall : undefined}>
            <button type="button" className={s.ph} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.cap}`}>
              <img src={`/field-kits/${kit}/t/${p.id}.webp`} alt={p.cap} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      {videos && videos.length > 0 && (
        <>
          <p className={s.vidHead}>Video ({videos.length})</p>
          <ul className={s.vids}>
            {videos.map((v) => (
              <li key={v.id}>
                <video
                  src={`/field-kits/${kit}/v/${v.id}.mp4`}
                  poster={`/field-kits/${kit}/v/${v.id}.webp`}
                  controls
                  playsInline
                  muted={!v.sound}
                  preload="none"
                  width={v.w}
                  height={v.h}
                />
                <p>
                  <span className={s.mono}>{Math.round(v.len)}s{v.sound ? " · sound" : ""}</span> {v.cap}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
      {cur && (
        <div
          className={s.lb}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          onTouchStart={(e) => setX0(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            setX0(null);
          }}
        >
          <figure>
            <img src={`/field-kits/${kit}/${cur.id}.webp`} alt={cur.cap} width={cur.w} height={cur.h} />
            <figcaption>
              {cur.cap}
              <span className={s.mono}>
                {open! + 1} / {shown.length} · {cur.credit ?? "Photo: RN Collins"}
              </span>
            </figcaption>
          </figure>
          <button type="button" className={`${s.lbBtn} ${s.lbPrev}`} onClick={() => go(-1)} aria-label="Previous photo">←</button>
          <button type="button" className={`${s.lbBtn} ${s.lbNext}`} onClick={() => go(1)} aria-label="Next photo">→</button>
          <button type="button" className={s.lbClose} onClick={() => setOpen(null)} aria-label="Close">Close</button>
        </div>
      )}
    </>
  );
}
