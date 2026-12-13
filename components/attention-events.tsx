"use client";
// Vercel Web Analytics custom events (RN, Dec 13, 2026, multiple choice): how far down a page a reader got (25, 50, 75,
// 100%) and a tap on a video. Cookieless; no personal data is sent.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";

export function AttentionEvents() {
  const path = usePathname();
  useEffect(() => {
    const hit = new Set<number>();
    const onScroll = () => {
      const h = document.documentElement, max = h.scrollHeight - innerHeight;
      const pct = max > 0 ? Math.round((scrollY / max) * 100) : 100;
      for (const m of [25, 50, 75, 100]) if (pct >= m && !hit.has(m)) { hit.add(m); track("Scroll depth", { depth: m }); }
    };
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement | null)?.closest?.("button[aria-label^='Play']");
      if (b) track("Video tap", { video: (b.getAttribute("aria-label") ?? "").replace(/^Play:\s*/, "").slice(0, 120) });
    };
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    onScroll();
    return () => { removeEventListener("scroll", onScroll); document.removeEventListener("click", onClick, true); };
  }, [path]);
  return null;
}
