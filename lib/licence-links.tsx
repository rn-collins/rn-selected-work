import type { ReactNode } from "react";

// Creative Commons licences ask that a credit link to the licence itself (for 2.0 and 3.0, its address must be
// given). The studio's sources data names licences in plain text ("Photo: Gage Skidmore, CC BY-SA 3.0"), and that
// data is overwritten by every export, so the link is added where the credit is shown. Only exact licence names are
// linked: CC0, and CC BY with its SA/NC/ND parts and a version, plus a two-letter port for 2.x/3.0 ("CC BY-SA 3.0 NL").
const LICENCE = /\bCC0\b|\bCC BY((?:-NC)?(?:-SA|-ND)?) ([1-4]\.[05])(?:(?<=[1-3]\.[05]) ([A-Z]{2})\b)?/g;

function deed(match: string, parts: string | undefined, version: string | undefined, port: string | undefined) {
  if (match === "CC0") return "https://creativecommons.org/publicdomain/zero/1.0/";
  const kind = `by${(parts ?? "").toLowerCase()}`;
  const ported = port && version !== "4.0" ? `${port.toLowerCase()}/` : "";
  return `https://creativecommons.org/licenses/${kind}/${version}/${ported}`;
}

export function licenceUrl(text: string | undefined): string | undefined {
  if (!text) return undefined;
  // matchAll works on a copy, so the shared pattern never keeps a position from an earlier credit
  const m = text.matchAll(LICENCE).next().value;
  return m ? deed(m[0], m[1], m[2], m[3]) : undefined;
}

// The credit as shown, with each licence name a link to its deed. Use it only where the credit is not already
// inside another link.
export function withLicenceLinks(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LICENCE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(<a key={at} href={deed(m[0], m[1], m[2], m[3])} target="_blank" rel="license noreferrer">{m[0]}</a>);
    last = at + m[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}
