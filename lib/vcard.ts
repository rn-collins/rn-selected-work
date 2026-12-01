import hub from "../data/links-hub.json";
import social from "../data/social-links.json";
import { showable } from "./private-name";
import { VCARD_PHOTO } from "./vcard-photo";

// "Save contact" vCard for RN's card (/links, /connect, /work-with-me). Coordinator spec, Nov 22 (RN: "all"):
// name "RN Collins" only (never her legal name), no phone, every card email with its label, and the links for both
// brands. The emails live ONLY in the Vercel env var VCARD_EMAILS, as JSON [{"label":"...","email":"..."}], never
// in git. With no valid value the card is not offered: the routes 404 and the buttons are hidden.
type Mail = { label: string; email: string };

export function vcardEmails(): Mail[] {
  try {
    const v = JSON.parse(process.env.VCARD_EMAILS ?? "[]");
    const list: Mail[] = Array.isArray(v) ? v.filter((m) => m && typeof m.email === "string" && m.email.includes("@") && showable(m.email)) : [];
    return withGeneral(relabel(list));
  } catch {
    return withGeneral([]);
  }
}

// RN (Dec 1): the general address covers everything the other three don't.
export const GENERAL_LABEL = "Brands, institutions & AI business integration";

// The card uses the same labels as /links (data/links-hub.json) for any address listed there, so a label is
// changed in one place (RN, Dec 1: the env var's labels had drifted from the page).
const hubLabel = new Map(hub.email.map((m) => [m.address.trim().toLowerCase(), m.label]));
const relabel = (list: Mail[]) => list.map((m) => ({ ...m, label: hubLabel.get(m.email.trim().toLowerCase()) ?? m.label }));

// RN (Nov 28): all four addresses on the card. The general address on /work-with-me (RN_GENERAL_EMAIL) goes first,
// under the same label the page gives it, unless VCARD_EMAILS already holds it.
function withGeneral(list: Mail[]): Mail[] {
  const g = process.env.RN_GENERAL_EMAIL?.trim() ?? "";
  if (!g.includes("@") || !showable(g) || list.some((m) => m.email.trim().toLowerCase() === g.toLowerCase())) return list;
  return [{ label: GENERAL_LABEL, email: g }, ...list];
}

export const hasVcard = () => vcardEmails().length > 0;

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

// Every link on the card carries a label (RN, Dec 1: without one, phones show each link as "homepage").
// Apple Contacts and most Android apps read an itemN.X-ABLabel next to itemN.URL.
const NAMES = { rn: "RN Collins", aan: "Ask a Neuroscientist" } as const;
const SOCIAL = ["instagram", "linkedin", "tiktok", "youtube", "bluesky", "pinterest"];

export function vcard() {
  const mails = vcardEmails();
  if (!mails.length) return null;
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
    ...mails.flatMap((m) => item("EMAIL;TYPE=INTERNET,WORK", m.email, m.label)),
    ...links.flatMap((l) => item("URL", l.url, l.label)),
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}

export function vcardResponse() {
  const body = vcard();
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="RN-Collins.vcf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
