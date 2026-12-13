// Every live site RN built (RN, Dec 13, 2026: "Count every live build"): the gallery's hand-picked sites plus every
// public build with a live address, counted once each. It grows by itself as builds go live.
import { publicBuilds } from "./public-builds";
import { siteHref, sites } from "./gallery";

const key = (u: string) => u.replace(/^https?:\/\//, "").replace(/^rn-selected-work\.vercel\.app/, "").replace(/\/$/, "");

export const liveSiteCount = new Set([
  ...sites.map((x) => key(siteHref(x))),
  ...publicBuilds.map((b) => (b as { live?: string }).live).filter((u): u is string => !!u).map(key),
]).size;
