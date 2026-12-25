// Structured data (schema.org JSON-LD) for search (Websites, Dec 24, 2026; RN's rule: every piece can be found).
// Google documents Article and image-credit markup (developers.google.com/search/docs/appearance/structured-data/article
// and .../image-license-metadata). Facts here come only from the site's own data: post-pages.json and social-links.json.
import social from "../data/social-links.json";
import type { PostPage } from "./post-pages";

export const SITE = "https://rn-selected-work.vercel.app";
const PERSON_ID = `${SITE}/#rn-collins`;
const WEBSITE_ID = `${SITE}/#website`;

type Account = { id: string; url: string };
const sameAs = (social as { rn: { accounts: Account[] } }).rn.accounts.filter((a) => a.id !== "website").map((a) => a.url);

// The title RN approved for her own profile (Dec 21, 2026), as the home page's <title> already prints it.
export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "RN Collins",
  url: `${SITE}/`,
  jobTitle: "Neuroscientist, builder, producer and knowledge content creator",
  sameAs,
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: "RN Selected Work",
  description: "Builds, research, institutional frameworks, working systems, public resources, and published analysis by RN Collins.",
  publisher: { "@id": PERSON_ID },
  inLanguage: "en",
};

export const homeGraph = () => ({ "@context": "https://schema.org", "@graph": [person, website] });

// "06:30 HST" on "2026-12-24" becomes 2026-12-24T06:30:00-10:00; an empty time gives the date alone.
function published(p: PostPage) {
  const m = /^(\d{2}):(\d{2})/.exec(p.time || "");
  return m ? `${p.date}T${m[1]}:${m[2]}:00-10:00` : p.date;
}

export function postGraph(p: PostPage) {
  const url = `${SITE}/p/${p.slug}`;
  const images = p.slides.map((s) => ({
    "@type": "ImageObject",
    contentUrl: `${url}/slides/${s.file}`,
    width: s.w,
    height: s.h,
    ...(s.credit ? { creditText: s.credit } : {}),
    ...(s.url ? { acquireLicensePage: s.url } : {}),
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: p.title,
        description: p.summary,
        url,
        mainEntityOfPage: url,
        datePublished: published(p),
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        ...(p.series ? { articleSection: p.series } : {}),
        ...(images.length ? { image: images } : {}),
        ...(p.longForm ? { sameAs: p.longForm } : {}),
        inLanguage: "en",
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Posts", item: `${SITE}/p` },
        { "@type": "ListItem", position: 2, name: p.title, item: url },
      ] },
      person,
      website,
    ],
  };
}
