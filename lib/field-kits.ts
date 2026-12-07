// Field kits (RN, Nov 30, 2026): portfolio galleries of events RN shot, modeled on her Hawaiʻi Tech Week field kit.
// Each kit is one JSON file in data/field-kits/. Images live in public/field-kits/<kit>/ (full), .../t/ (grid) and
// .../v/ (clips and their posters).
import mjbizcon from "../data/field-kits/mjbizcon-2026.json";
import ddw from "../data/field-kits/ddw-2026.json";

export type KitPhoto = { id: string; cap: string; tag: "space" | "work" | "people"; w: number; h: number; credit?: string };
export type KitVideo = { id: string; cap: string; len: number; w: number; h: number; sound?: boolean };
export type KitLook = { name: string; bg: string; ink: string; accent: string };
export type KitSection = {
  key: string;
  tab: string;
  title: string;
  when: string;
  dek: string;
  look: KitLook;
  lead: string;
  photos: KitPhoto[];
  videos?: KitVideo[];
};
export type KitStat = { n: string; label: string };
export type Kit = {
  slug: string;
  no: string;
  event: string;
  title: string;
  dates: string;
  place: string;
  heroA: string;
  heroB: string;
  intro: string;
  credit: string;
  stats: KitStat[];
  sections: KitSection[];
  lens?: { title: string; dek: string; photos: KitPhoto[] };
  note?: string;
  heroPos?: string;
};

export const KITS: Kit[] = [mjbizcon as Kit, ddw as Kit];

export function getKit(slug: string): Kit | undefined {
  return KITS.find((k) => k.slug === slug);
}

export function src(kit: string, id: string, small = false) {
  return `/field-kits/${kit}/${small ? "t/" : ""}${id}.webp`;
}
