import type { ReactNode } from "react";

// Shared parts of the RN Collins brand layer (app/brand.css), taken from the home page (Dec 10, 2026).

/** The ink tape with lime mono words that crawls under the home's lobby. Still for reduced motion. */
export function Tape({ words }: { words: string[] }) {
  const line = words.join(" · ") + " · ";
  return (
    <div className="rb-tape">
      <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{words.join(", ")}</span>
      <div aria-hidden="true">{line.repeat(4)}{line.repeat(4)}</div>
    </div>
  );
}

/** The home's REC screen: ink, scanlines, a blinking REC dot and a lime timecode. */
export function RecFrame({ code, children }: { code: string; children: ReactNode }) {
  return (
    <div className="rb-frame">
      <span className="rb-rec" aria-hidden="true"><i />REC</span>
      <span className="rb-tc" aria-hidden="true">{code}</span>
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}

/** A room plaque, as on the home: "ROOM 4 · THE RABBIT HOLE", the name in lime. */
export function Plaque({ n, children, lime = false }: { n?: string; children: ReactNode; lime?: boolean }) {
  return <p className={`rb-plaque${lime ? " lime" : ""}`}>{n ? <>{n} · </> : null}<b>{children}</b></p>;
}
