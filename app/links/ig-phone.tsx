"use client";
import { useRef, useState } from "react";
import s from "./links.module.css";

// One Instagram carousel in a phone frame, as on the home page (RN, Dec 1: "AaN's links page shows carousel pictures,
// why doesn't RN Collins?"). Slides scroll-snap, so swiping works with JavaScript off; the arrows and dots need it.
export type Slide = { src: string; alt: string; w: number; h: number };

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinejoin: "round" as const };
const Heart = () => <svg viewBox="0 0 24 24"><path {...P} d="M12 20s-7-4.4-9.2-8.6C1.2 8 3.2 4.5 6.6 4.5c2 0 3.4 1.1 4.4 2.5 1-1.4 2.4-2.5 4.4-2.5 3.4 0 5.4 3.5 3.8 6.9C19 15.6 12 20 12 20z" /></svg>;
const Bubble = () => <svg viewBox="0 0 24 24"><path {...P} d="M20.5 12a8.5 8.5 0 1 1-3.2-6.6A8.4 8.4 0 0 1 20.5 12c0 1.6-.4 3-1.2 4.3l1.2 4.2-4.3-1.2" /></svg>;
const Plane = () => <svg viewBox="0 0 24 24"><path {...P} d="M21.5 3 10 14.5M21.5 3l-7 18-4.5-6.5L3 10z" /></svg>;
const Bookmark = () => <svg viewBox="0 0 24 24"><path {...P} d="M6 3h12v18l-6-5-6 5z" /></svg>;

export function IgPhone({ handle, title, href, slides, external = false }: {
  handle: string; title: string; href: string; slides: Slide[]; external?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (d: number) => {
    const t = track.current; if (!t) return;
    const n = Math.max(0, Math.min(slides.length - 1, at + d));
    t.scrollTo({ left: n * t.clientWidth, behavior: "smooth" });
    setAt(n);
  };
  return (
    <figure className={s.phone}>
      <div className={s.igHd}><span className={s.ring}><span /></span><b>{handle}</b><em aria-hidden="true">•••</em></div>
      <div className={s.igWrap}>
        <div className={s.igTrack} ref={track} tabIndex={0} aria-label={`${title}: ${slides.length} slides. Swipe to see each one.`}
          onScrollEnd={(e) => { const t = e.currentTarget; setAt(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))); }}
          onTouchEnd={(e) => { const t = e.currentTarget; setTimeout(() => setAt(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))), 400); }}>
          {slides.map((sl, n) => (
            <img key={sl.src} src={sl.src} alt={sl.alt || `Slide ${n + 1} of ${slides.length}`} width={sl.w} height={sl.h}
              loading={n ? "lazy" : "eager"} decoding="async" draggable={false} />
          ))}
        </div>
        {slides.length > 1 && (
          <>
            <button type="button" className={`${s.igNav} ${s.igPrev}`} aria-label="Previous slide" onClick={() => go(-1)} hidden={at === 0}>‹</button>
            <button type="button" className={`${s.igNav} ${s.igNext}`} aria-label="Next slide" onClick={() => go(1)} hidden={at >= slides.length - 1}>›</button>
          </>
        )}
      </div>
      <div className={s.igActs} aria-hidden="true">
        <span><Heart /><Bubble /><Plane /></span>
        <span className={s.igDots}>{slides.map((_, n) => <i key={n} className={n === at ? s.on : undefined} />)}</span>
        <Bookmark />
      </div>
      <figcaption className={s.igCap}>
        <a href={href} {...(external ? { rel: "noopener" } : {})}><b>{handle}</b> {title}</a>
      </figcaption>
    </figure>
  );
}
