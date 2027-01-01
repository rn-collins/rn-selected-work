import type { ImageCredit, SourceLink, SourcePost, SourcesExtra } from "./aan-sources";

// A narrowly scoped editorial correction to the released source page. The two
// generated sources data files remain untouched; upstream studio adoption is
// tracked separately in its private handoff. Remove this overlay only after the
// canonical package export reproduces these corrections.
export const OFF_WORLD_ID = "ddw26-rnc-015";
export const OFF_WORLD_PUBLICATION_DATE = "2026-12-19";
export const OFF_WORLD_CHECK_DATE = "2027-01-01";
const DDW = "https://ddw.nl/en/programme/archive/2026/we-are-all-mad-here";
const DBNL = "https://www.dbnl.org/tekst/_lit004200301_01/_lit004200301_01_0018.php";
const MONDRIAAN = "https://www.mondriaanfonds.nl/en/current/news/mondriaan-fund-and-nga-launch-gallery-fair-practice-code/";
const CERAMICA = "https://ceramica-ch.ch/en/pottery-fabric/porcelain/";
const NPS = "https://home.nps.gov/subjects/museums/upload/MHI_AppP_CeramicGlassStoneObjects.pdf#page=6";
const PRESS = "https://ddw.nl/en/press/image-bank";
const OLD_PRESS_KIT = "https://ddw.nl/programme/2075/press-kit.zip";
const COMMONS = "https://commons.wikimedia.org/wiki/File:Alice_par_John_Tenniel_";
const EXTRA: NonNullable<SourcesExtra["annotations"]> = [
  { source: "Dutch Design Week, Press Image Bank", doi: PRESS, group: "official", note: "DDW asks press users to credit the photographer and DDW. The Off World archive identifies both photographs as Minjeong Park’s; no commercial reuse grant is inferred.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
  { source: "CERAMICA CH, Porcelain", doi: CERAMICA, group: "official", note: "Explains different porcelain bodies and firing temperatures, including traditional hard-paste porcelain.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
  { source: "National Park Service, Museum Handbook, Appendix P: Curatorial Care of Ceramic, Glass, and Stone Objects", doi: NPS, group: "official", note: "Pages P:3 to P:4 explain firing, vitrification and glaze coatings. Supports the general material distinctions, not the makers' recipes.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
];

function canonicalUrl(url: string): string {
  if (/^https:\/\/(?:www\.)?dbnl\.org\/tekst\/_lit004200301_01\/_lit004200301_01_0018\.php\/?$/.test(url)) return DBNL;
  if (/^https:\/\/(?:www\.)?mondriaanfonds\.nl\/en\/current\/news\/mondriaan-fund-and-nga-launch-gallery-fair-practice-code\/?$/.test(url)) return MONDRIAAN;
  if (url === "https://ddw.nl/en/programme/we-are-all-mad-here" || url === "https://ddw.nl/nl/programma/we-are-all-mad-here") return DDW;
  if (url === "https://ddw.nl/en/programme/cheongsanbyeolgok-the-utopian-blue-mountain") return "https://ddw.nl/en/programme/archive/2026/cheongsanbyeolgok-the-utopian-blue-mountain";
  return url;
}
const unverifiedCatalog = (url: string) => url.includes("bibliotheek.nl/catalogus/titel.428755178");
function links(items: SourceLink[]): SourceLink[] {
  const seen = new Set<string>();
  return items.filter((x) => !unverifiedCatalog(x.url) && x.url !== OLD_PRESS_KIT).map((x) => ({ ...x, url: canonicalUrl(x.url) })).filter((x) => {
    if (!x.url) return true;
    if (seen.has(x.url)) return false;
    seen.add(x.url);
    return true;
  });
}

function revisedExtra(x: SourcesExtra): SourcesExtra {
  const annotations = (x.annotations ?? []).filter((a) => !unverifiedCatalog(a.doi ?? a.open_access ?? "") && a.doi !== OLD_PRESS_KIT).map(a => {
    const next = { ...a, ...(a.doi ? { doi: canonicalUrl(a.doi) } : {}), ...(a.open_access ? { open_access: canonicalUrl(a.open_access) } : {}) };
    if (a.source.startsWith("Judith van den Berg")) return { ...next, note: "Pages 45 to 46 distinguish the anonymous publisher and translator of the original 1875 edition from the bibliography's attribution to Blomhert & Timmerman of Nijmegen. Supports the shortened text and eight lithographs." };
    if (a.source.startsWith("Mark Burstein")) return { ...next, note: "The society describes this as the first full-color Alice and reported plans in 2021 for a Dutch Lewis Carroll Genootschap facsimile in 300 numbered copies. The completed edition and its page count were not independently confirmed." };
    if (a.source.startsWith("NIOSH,")) return { ...next, note: "Supports the agency's account of the December 1, 1941 agreements in 26 states. Its proposed Hatter connection is an interpretation, not proof of Carroll's intent or a diagnosis of the character." };
    if (a.source.startsWith("USC Pacific Asia Museum")) return { ...next, note: "Supports broad ceramic types, illustrative firing ranges, the porcelain history and glaze. Porcelain is a type of ceramic; these ranges are not universal specifications or the exhibiting makers' recipes." };
    if (a.source.startsWith("Dutch Design Week, \"Off World: We Are All Mad Here,")) return { ...next, note: "Supports the hosts, the collective’s description, the Rabbit Hole text, the participant list and two press photographs attributed to Minjeong Park. Press kit 2075 was downloaded and read in the earlier documented review; the ZIP itself was not re-inspected in the latest review. The live archive is the reader-facing link." };
    if (a.source.startsWith("Minjeong Park, \"We are all mad here,\"")) return { ...next, note: "Maker's studio site supplied the favorite quote and cocktail glass idea in the earlier research record; current page access could not be independently reconfirmed." };
    if (a.source.startsWith("Mondriaan Fund,")) return { ...next, note: "Describes the code and its use from July 2023 for galleries applying to the fund, not general certification of every gallery." };
    return next;
  });
  const annotationUrls = new Set(annotations.map(a => a.doi ?? a.open_access).filter(Boolean));
  for (const a of EXTRA) if (!annotationUrls.has(a.doi)) annotations.push(a);
  const claims = (x.claims ?? []).map(c => {
    if (c.claim.startsWith("Porcelain is fired above 1,300")) return { ...c, claim: "Porcelain is a type of ceramic. High firing helps the clay body vitrify into a dense, glass-like structure; traditional hard-paste porcelain is often fired above 1,300 degrees Celsius, but formulations and temperatures vary.", source: "USC Pacific Asia Museum, Kinds of Ceramics; CERAMICA CH, Porcelain; NPS Museum Handbook, Appendix P", where: "porcelain section; Appendix P, pp. P:3 to P:4", study: "museum education guides and conservation handbook" };
    return c;
  });
  const caveats = (x.could_be_wrong ?? []).filter(c => !unverifiedCatalog(c.url ?? "")).map(c => {
    const next = { ...c, ...(c.url ? { url: canonicalUrl(c.url) } : {}) };
    if (c.point.startsWith("NIOSH says the Hatter")) return { ...next, point: "NIOSH connects the character's behavior to occupational mercury exposure. Wedeen questioned whether Carroll knew of the early medical report and emphasized popular perception. Neither establishes Carroll's intent or any diagnosis; only Wedeen's abstract was read." };
    if (c.point.startsWith("The photographed work list")) return { ...next, point: "The independent November 1 editorial check records inspection of the original photographed work list, which covers works 20 through 36, and the encounter record with on-record confirmation. These primary files were not re-inspected in the latest review. The photographed page does not cover works 1 through 19. Mold glaze is the maker's terminology; its ingredients and firing process remain unconfirmed, and the name alone does not establish living mold." };
    if (c.point.startsWith("The festival page lists Soojin Kim")) return { ...next, point: "The festival page lists four distinct participants; the gallery follow-up and the earlier checked field reporting identify work by Park and Putri at the gallery. The distinction does not establish the other participants' roles elsewhere." };
    return next;
  });
  if (!caveats.some(c => c.point.startsWith("Van den Berg distinguishes"))) caveats.push({ point: "Van den Berg distinguishes the anonymous imprint of the 1875 Dutch edition from the bibliography's attribution; the society's report of a planned 2021 facsimile is not proof of its eventual page count or completed publication.", source: "Judith van den Berg, Vertalers in Wonderland; Mark Burstein, The First Full-Color Alice", url: DBNL });
  if (!caveats.some(c => c.point.startsWith("The original carousel and article"))) caveats.push({ point: "The original carousel and article use different image selections. The wider hat frame from the carousel includes paintings from the concurrent Endless Summer show and needs separate reuse review; it is not included in the corrected article. Credits for the earlier carousel are provenance records, not blanket permission for reuse." });
  const glossary = (x.glossary ?? []).map(g => {
    switch (g.term) {
      case "Earthenware": return { ...g, plain: "Generally lower-fired ceramic, often porous unless appropriately treated. The museum's illustrative range is about 650 to 1,000 degrees Celsius." };
      case "Stoneware": return { ...g, plain: "Generally higher-fired ceramic, often harder and less porous than earthenware. The museum's illustrative range is about 1,150 to 1,300 degrees Celsius." };
      case "Porcelain": return { ...g, plain: "A type of ceramic often containing kaolin. High firing helps the body vitrify into a dense, glass-like structure. Its formulation and firing temperature vary." };
      case "Glaze": return { ...g, plain: "A glass-like coating bonded to the fired ceramic surface. It may add color or texture or reduce permeability." };
      default: return g;
    }
  });
  if (!glossary.some(g => g.term === "Vitrification")) glossary.push({ term: "Vitrification", plain: "During firing, minerals form a dense, glass-like structure in the ceramic body; the whole surface need not melt." });
  const go_deeper = x.go_deeper ? {
    ...x.go_deeper,
    expert: x.go_deeper.expert?.map(g => ({ ...g, url: canonicalUrl(g.url) })),
  } : undefined;
  const change = "Qualified the ceramic and mercury explanations, corrected Dutch translation references, added the canonical article and image source links, and separated the earlier carousel credits from the revised article's twelve figures and sharing thumbnail.";
  return {
    ...x, last_checked: OFF_WORLD_CHECK_DATE,
    start_here: { ...x.start_here,
      summary: x.start_here?.summary?.map(s => s.startsWith("The piece also follows mercury") ? "The piece also follows mercury in felt hat making and explains how porcelain is one type of ceramic, with firing ranges that vary by formulation." : s),
      how_sure_note: "Festival and gallery records, Carroll's books, and the earlier documented independent editorial check support the show and field reporting. The raw interview and work-list files were not re-inspected in this review. The historical mercury exposure is documented; Carroll's intent is not established.",
    }, claims, annotations, could_be_wrong: caveats, glossary, ...(go_deeper ? { go_deeper } : {}),
    corrections: [...(x.corrections ?? []).filter(c => c.change !== change), { date: OFF_WORLD_CHECK_DATE, change }],
  };
}

const own = (where: string, what: string, changes?: string): ImageCredit => ({ where, what, credit: "Photo: RN Collins. Editorial use only.", url: "", card: false, ...(changes ? { changes } : {}) });
const press = (where: string, what: string): ImageCredit => ({ where, what, credit: "Photo: Minjeong Park / Dutch Design Week press kit. Credited editorial press use only; no commercial reuse grant.", url: DDW, card: false });
const historic = (where: string, what: string, n: number): ImageCredit => ({ where, what, credit: "John Tenniel, 1865. Public domain, via Wikimedia Commons.", url: `${COMMONS}${n}.png`, card: false, licence_url: `${COMMONS}${n}.png`, licence_label: "Public domain record" });
export const ARTICLE_IMAGES: ImageCredit[] = [
  own("Article figure 1", "Galerie Nasty Alice storefront, venue X8, October 19, 2026."),
  own("Article figure 2", "Galerie Nasty Alice name in raised letters on a display panel."),
  own("Article figure 3", "Installation by Minjeong Park and Radina Putri in the back room; ceramics on white plinths in moss.", "Field footage still."),
  press("Article figure 4", "Table of ceramics by Minjeong Park."),
  press("Article figure 5", "Two views of a vessel by Radina Putri; the photographer is Minjeong Park."),
  own("Article figure 6", "Forbidden fruit juice pot by Minjeong Park, with three Tiny talking flowers by Radina Putri behind it.", "Cropped frame from field footage."),
  own("Article figure 7", "Portal by Radina Putri, with plinth label 34.", "Field footage still."),
  historic("Article figure 8", "Alice and the Cheshire Cat, drawn for Alice's Adventures in Wonderland.", 23),
  historic("Article figure 9", "A Mad Tea-Party, drawn for Alice's Adventures in Wonderland.", 25),
  own("Article figure 10", "Mad hatters hat by Minjeong Park, viewed from the side.", "Tightly cropped; the wider frame showing unrelated paintings is not included."),
  own("Article figure 11", "Gallery window lettering names Off World and Endless Summer.", "Cropped and unmirrored."),
  own("Article figure 12", "RN Collins outside Galerie Nasty Alice below the venue X8 flag."),
  own("Article sharing thumbnail", "Galerie Nasty Alice storefront; separate thumbnail matching figure 1."),
];

export function applyOffWorldSourceRevision(p: SourcePost): SourcePost {
  if (p.id !== OFF_WORLD_ID || (p.slug !== OFF_WORLD_ID && p.slug !== `tfh/${OFF_WORLD_ID}`)) return p;
  if (!p.extra) return p;
  const extra = revisedExtra(p.extra);
  const additional = (extra.annotations ?? []).flatMap(a => a.doi ? [{ label: a.source, url: a.doi }] : []);
  const research = links([...p.research, ...additional]);
  const seen = new Set(research.map(x => x.url).filter(Boolean));
  const other = links(p.other).filter(x => !x.url || !seen.has(x.url));
  const original = p.images.filter(im => !im.where.startsWith("Article figure ") && im.where !== "Article sharing thumbnail").map(im => {
    const where = im.where.startsWith("Carousel ") ? im.where : `Carousel ${im.where.toLowerCase()}`;
    const next = { ...im, where };
    // These are provenance records for separate earlier slides, not the current article.
    if (/^Carousel slide 4$/i.test(where)) return { ...next, changes: "Original wider carousel frame includes unrelated Endless Summer paintings. Not included in the revised article; separate reuse clearance or replacement is required." };
    if (/^Carousel slide 3$/i.test(where)) return { ...next, changes: "Earlier carousel frame log notes incidental paintings near the left edge; the carousel's own final crop requires separate visual and rights review." };
    return next;
  });
  return {
    ...p, origin: p.origin ? { ...p.origin, url: canonicalUrl(p.origin.url) } : p.origin,
    research, other, images: [...ARTICLE_IMAGES, ...original], extra,
  };
}
