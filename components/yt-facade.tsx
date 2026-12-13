"use client";
// Tap-to-play YouTube (RN, Dec 13, 2026: every video on the sites is a YouTube embed). A still shows first (our own
// poster, or the video's thumbnail from YouTube's image server, which sets no cookies); the youtube-nocookie player
// loads only after a tap.
import { useState } from "react";

export function YouTubeFacade({ id, title, poster, ratio = "16 / 9" }: { id: string; title: string; poster?: string; ratio?: string }) {
  const [on, setOn] = useState(false);
  const box = { position: "relative" as const, width: "100%", aspectRatio: ratio, background: "#111", borderRadius: 6, overflow: "hidden" };
  if (on)
    return (
      <div style={box}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
      </div>
    );
  return (
    <button type="button" onClick={() => setOn(true)} aria-label={`Play: ${title}`} style={{ ...box, display: "block", border: 0, padding: 0, cursor: "pointer" }}>
      <img src={poster ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 64, height: 64,
        borderRadius: "50%", background: "#E8674A", color: "#fff", display: "grid", placeItems: "center", fontSize: 26, paddingLeft: 4,
        border: "3px solid #123524", boxShadow: "4px 4px 0 #123524" }}>▶</span>
    </button>
  );
}
