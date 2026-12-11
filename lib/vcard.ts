import hub from "../data/links-hub.json";
import social from "../data/social-links.json";
import { VCARD_PHOTO } from "./vcard-photo";

// "Save contact" vCard for RN's card (/contact, /links, /work-with-me). Name "RN Collins" only, never her legal
// name, no phone and no email (RN, Dec 10, 2026: contact details come off; the route is Instagram DMs, then
// LinkedIn). The card carries the site URL and the account links.
export const hasVcard = () => true;

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

// Every link on the card carries a label (RN, Dec 1: without one, phones show each link as "homepage").
// Apple Contacts and most Android apps read an itemN.X-ABLabel next to itemN.URL.
const NAMES = { rn: "RN Collins", aan: "Ask a Neuroscientist" } as const;
const SOCIAL = ["instagram", "linkedin", "tiktok", "youtube", "bluesky", "pinterest"];

export function vcard() {
  const s = social as Record<"rn" | "aan", { accounts: { id: string; label: string; url: string }[] }>;
  const links: { label: string; url: string }[] = [
    { label: "RN Collins: all links", url: "https://rn-selected-work.vercel.app/links" },
    { label: "RN Selected Work", url: "https://rn-selected-work.vercel.app" },
    { label: "Ask a Neuroscientist", url: "https://askaneuroscientist.vercel.app" },
    { label: "The Polymath newsletter", url: "https://polymath-rn-collins.beehiiv.com" },
    ...(["rn", "aan"] as const).flatMap((b) =>
      s[b].accounts.filter((a) => SOCIAL.includes(a.id)).map((a) => ({ label: `${a.label}: ${NAMES[b]}`, url: a.url }))),
  ];
  let n = 0;
  const item = (field: string, value: string, label: string) => { n += 1; return [`item${n}.${field}:${value}`, `item${n}.X-ABLabel:${esc(label)}`]; };
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0", "N:Collins;RN;;;", "FN:RN Collins",
    `TITLE:${esc(hub.title)}`,
    // vCard 3.0 folds long lines at 75 characters; each continuation line starts with a space.
    `PHOTO;ENCODING=b;TYPE=JPEG:${VCARD_PHOTO}`.match(/.{1,74}/g)!.join("\r\n "),
    ...links.flatMap((l) => item("URL", l.url, l.label)),
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}

export function vcardResponse() {
  const body = vcard();
  return new Response(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="RN-Collins.vcf"',
      "Cache-Control": "no-store",
    },
  });
}
