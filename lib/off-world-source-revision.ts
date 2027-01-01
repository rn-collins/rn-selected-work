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
const PARK = "https://ddw.nl/en/programme/archive/2026/we-are-all-mad-here-1";
const PUTRI = "https://ddw.nl/en/programme/archive/2026/we-are-all-mad-here-2";
const ABOUT = "https://www.galerienastyalice.nl/about/";
const ALICE = "https://www.gutenberg.org/cache/epub/11/pg11.txt";
const NIOSH = "https://archive.cdc.gov/www_cdc_gov/niosh/updates/upd-03-04-10.html";
const WEDEEN = "https://pubmed.ncbi.nlm.nih.gov/2672802/";
const CERAMICS = "https://pacificasiamuseum.org/chineseceramics/teachers/fact_kinds.html";
const CURRENT = new Set([DDW, PARK, PUTRI, ABOUT, ALICE, NIOSH, WEDEEN, CERAMICS]);
const BACKGROUND = "Earlier research / related reading: ";
const EXTRA: NonNullable<SourcesExtra["annotations"]> = [
  { source: "Dutch Design Week, Press Image Bank", doi: PRESS, group: "official", note: "DDW asks press users to credit the photographer and DDW. The Off World archive identifies both photographs as Minjeong Park’s; no commercial reuse grant is inferred.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
  { source: "CERAMICA CH, Porcelain", doi: CERAMICA, group: "official", note: "Explains different porcelain bodies and firing temperatures, including traditional hard-paste porcelain.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
  { source: "National Park Service, Museum Handbook, Appendix P: Curatorial Care of Ceramic, Glass, and Stone Objects", doi: NPS, group: "official", note: "Pages P:3 to P:4 explain firing, vitrification and glaze coatings. Supports the general material distinctions, not the makers' recipes.", funding: "not stated in our notes", conflicts: "not stated in our notes" },
];

function canonicalUrl(url: string): string {
  if (/^https:\/\/(?:www\.)?dbnl\.org\/tekst\/_lit004200301_01\/_lit004200301_01_0018\.php\/?$/.test(url)) return DBNL;
  if (/^https:\/\/(?:www\.)?mondriaanfonds\.nl\/en\/current\/news\/mondriaan-fund-and-nga-launch-gallery-fair-practice-code\/?$/.test(url)) return MONDRIAAN;
  if (url === "https://doi.org/10.1002/ajim.4700160213") return WEDEEN;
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
  const annotations = (x.annotations ?? []).filter(a => a.doi && CURRENT.has(canonicalUrl(a.doi))).map(a => {
    const doi = canonicalUrl(a.doi!);
    const next = { ...a, doi, ...(a.open_access ? { open_access: canonicalUrl(a.open_access) } : {}) };
    switch (doi) {
      case DDW: return { ...next, note: "Supports the exhibition's host, project description and grouped participant list. The archive's separate press photographs are not reproduced in the article." };
      case PARK: return { ...next, note: "Park's project description connects Wonderland characters and ceramic vessels in a contemporary cocktail party." };
      case PUTRI: return { ...next, note: "Festival participant entry for Radina Asmaradana Putri; the gallery follow-up supports the installation attribution." };
      case ABOUT: return { ...next, note: "Supports the gallery's founders, founding date and Dijk's art training." };
      case ALICE: return { ...next, note: "Chapters VI, VII and XI support the Cheshire Cat, the tea party and the Hatter's trade." };
      case NIOSH: return { ...next, note: "Supports historical mercury exposure and the 1941 agreements in 26 states. The proposed Hatter connection is an interpretation, not proof of Carroll's intent or a diagnosis." };
      case WEDEEN: return { ...next, note: "The abstract questions whether Carroll knew of the early medical report and discusses the occupational history. The full article was not read." };
      case CERAMICS: return { ...next, note: "Explains glaze as a ceramic surface coating and its visual qualities; does not establish the exhibiting artists' recipes." };
      default: return next;
    }
  });
  // The article is now based on corroborated reporting. Earlier research remains
  // accessible as background, but neither an unavailable transcript nor the
  // previously checked work list stands in for current evidence.
  const claims: NonNullable<SourcesExtra["claims"]> = [
    { claim: "OFF WORLD: We Are All Mad Here was a Dutch Design Week 2026 exhibition at Galerie Nasty Alice in Eindhoven. RN Collins visited on October 19.", source: "Dutch Design Week, exhibition archive; RN Collins, dated field photographs", where: "festival listing and visit record", study: "official programme and original reporting" },
    { claim: "The grouped festival entry lists four participants. The gallery owner identified Minjeong Park and Radina Putri as the artists behind the installation shown at the gallery.", source: "Dutch Design Week, exhibition archive; Sebastiaan Dijk, follow-up correspondence, December 4, 2026", where: "participant list; reporting correspondence", study: "official programme and original reporting (correspondence kept private)" },
    { claim: "Park reimagines the Hatter's gathering as a contemporary ceramic cocktail party, with vessels evoking Alice characters.", source: "Dutch Design Week, participant entry for Minjeong Park", where: "project description", study: "maker's festival entry" },
    { claim: "Dijk described Putri's forms as suggesting a purpose while becoming art, and felt that the collaboration made something greater than the individual contributions.", source: "Sebastiaan Dijk, follow-up correspondence, December 4, 2026", where: "written responses", study: "original reporting (paraphrase; correspondence kept private)" },
    { claim: "Galerie Nasty Alice was founded in 2012 by Sebastiaan Dijk and Johan Jorissen; Dijk trained as an artist.", source: "Galerie Nasty Alice, About", where: "gallery biography", study: "gallery's own page" },
    { claim: "Carroll's Cheshire Cat says that everyone there is mad. In the tea-party chapter, time has stopped at six; the Hatter says in the trial that he keeps hats to sell.", source: "Lewis Carroll, Alice's Adventures in Wonderland, Project Gutenberg eBook 11", where: "chapters VI, VII and XI", study: "primary text" },
    { claim: "Historical exposure to mercury in the hat industry could cause neurological harm. In 1941, agreements ended its use in hat making in 26 U.S. states.", source: "NIOSH, Alice's Mad Hatter & Work-Related Illness", where: "agency backgrounder", study: "official agency note" },
    { claim: "Wedeen questioned whether Carroll knew of the early medical account that has been linked to the Hatter.", source: "Richard P. Wedeen, Were the hatters of New Jersey 'mad'?", where: "PubMed abstract", study: "journal article abstract" },
    { claim: "Glaze can give ceramic surfaces color and texture.", source: "USC Pacific Asia Museum, Fact Sheet: Kinds of Ceramics", where: "glaze explanation", study: "museum education guide" },
  ];
  const caveats: NonNullable<SourcesExtra["could_be_wrong"]> = [
    { point: "The festival archive lists four distinct participants. Gallery correspondence supports the attribution of the installation to Park and Putri; this does not establish the other participants' roles elsewhere.", source: "Dutch Design Week, exhibition archive", url: DDW },
    { point: "The raw interview and the full exhibition checklist were unavailable for current verification. The current article relies on corroborated visual observations and written follow-up, and does not use exact artwork measurements, unverified titles or transcript quotations." },
    { point: "Occupational mercury exposure in hat making is documented. Wedeen's abstract questions whether Carroll knew of the early report; this is not evidence that the author intended a diagnosis.", source: "Richard P. Wedeen, Were the hatters of New Jersey 'mad'?", url: WEDEEN },
    { point: "The five article photographs are RN Collins's own editorial photographs or field-footage stills. The gallery explicitly permitted venue photography, filming and publication; artists welcomed photography of the displayed work. This is not a blanket grant for commercial reuse or unrelated artworks. No festival press-kit or third-party illustration is reproduced in the article." },
    { point: "Earlier carousel credits remain below as provenance only. Its wider hat frame and installation frame may contain incidental artwork from the concurrent Endless Summer show and require separate visual and rights review before further reuse." },
  ];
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
  const change = "Aligned the current article's evidence and five original editorial photographs (plus the matching sharing thumbnail) with the public source record; separated earlier carousel and background research. No third-party image is included in the article.";
  return {
    ...x, last_checked: OFF_WORLD_CHECK_DATE,
    start_here: { ...x.start_here,
      summary: [
        "At Dutch Design Week 2026, Minjeong Park and Radina Putri showed Wonderland-inspired ceramics at Galerie Nasty Alice in Eindhoven.",
        "Carroll's Hatter and the tea party open a connection between ordinary objects and unfamiliar forms; the gallery director's written follow-up provides context for the artists' collaboration.",
        "The article also explores the documented occupational history of mercury in hat making and the visual possibilities of glaze. Earlier carousel research and image credits are retained separately.",
      ],
      how_sure_note: "Festival and gallery records, dated photographs, written follow-up and Carroll's text support the article. The historical mercury exposure is documented; Carroll's intent is not established.",
      reading_minutes: 6,
    }, claims, annotations, could_be_wrong: caveats, glossary, ...(go_deeper ? { go_deeper } : {}),
    corrections: [...(x.corrections ?? []).filter(c => c.change !== change), { date: OFF_WORLD_CHECK_DATE, change }],
  };
}

const own = (where: string, what: string, changes?: string): ImageCredit => ({ where, what, credit: "Photo: RN Collins. Editorial use only.", url: "", card: false, ...(changes ? { changes } : {}) });
// Ordered exactly as the body of the live article should appear. Media IDs are
// included in the regression fixture, not public-facing credits.
export const ARTICLE_MEDIA_IDS = [
  "dcc7d754-1474-4d53-bf95-42d10949bcca",
  "aa204b39-7ecb-433d-a8b3-9e1890a76741",
  "a14e4339-9566-41e0-b76e-48478299ac7e",
  "7f669086-72df-4dae-bed7-174704a7090c",
  "02c841f9-54b4-46bc-9fa1-15331b30c2b6",
] as const;
export const ARTICLE_IMAGES: ImageCredit[] = [
  own("Article figure 1", "Galerie Nasty Alice, Eindhoven, October 19, 2026."),
  own("Article figure 2", "Minjeong Park’s ceramic hat at OFF WORLD, October 19, 2026.", "Cropped. The wider frame showing unrelated paintings is not included."),
  own("Article figure 3", "The OFF WORLD installation by Minjeong Park and Radina Putri, October 19, 2026.", "Frame from field footage."),
  own("Article figure 4", "A pale-blue jug and smaller mottled vessels at OFF WORLD, October 19, 2026.", "Cropped frame from field footage."),
  own("Article figure 5", "A green ceramic disc with a central opening at OFF WORLD, October 19, 2026.", "Frame from field footage."),
  own("Article sharing thumbnail", "Galerie Nasty Alice, Eindhoven, October 19, 2026; matches figure 1."),
];

export function applyOffWorldSourceRevision(p: SourcePost): SourcePost {
  if (p.id !== OFF_WORLD_ID || (p.slug !== OFF_WORLD_ID && p.slug !== `tfh/${OFF_WORLD_ID}`)) return p;
  if (!p.extra) return p;
  const extra = revisedExtra(p.extra);
  const additional = (extra.annotations ?? []).flatMap(a => a.doi ? [{ label: a.source, url: a.doi }] : []);
  const all = links([...p.research, ...p.other, ...additional, ...EXTRA.flatMap(a => a.doi ? [{ label: a.source, url: a.doi }] : [])]);
  const research = all.filter(x => CURRENT.has(x.url));
  const other = all.filter(x => !CURRENT.has(x.url)).map(x => ({ ...x, label: x.label.startsWith(BACKGROUND) ? x.label : `${BACKGROUND}${x.label}` }));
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
