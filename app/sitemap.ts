import type { MetadataRoute } from "next";
import { projects } from "../lib/portfolio";
import { publicBuilds } from "../lib/public-builds";
import { builds } from "../lib/builds";
import { journalArticles } from "../lib/journal-articles";
import { postedSoFar } from "../lib/aan-sources";
import { accounts, listed } from "../lib/sources";
import { tfhPostedSoFar } from "../lib/tfh-sources";
import { ESSAYS_INDEXABLE } from "../lib/essays-config";
import { essayAccounts, essayPath, releasedEssays } from "../lib/essays";
import { essayPath as ddwEssayPath, releasedDdwEssays } from "../lib/ddw-essays";
import { journalPagePath, journalPdfs } from "../lib/journal-pdfs";
import { publicPosts } from "../lib/post-pages";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://rn-selected-work.vercel.app";
  return [
    { url: `${base}/ideas`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/explore`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/interactives/closer`, changeFrequency: "monthly", priority: 0.6 },
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/archive`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/builds`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/practice`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/writing/dutch-design-week`, changeFrequency: "weekly", priority: 0.7 },
    ...releasedDdwEssays().map((essay) => ({ url: `${base}${ddwEssayPath(essay)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${base}/initiatives`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/initiatives/aloha-ai`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/initiatives/nsag`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/initiatives/institutions-of-one`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/for-organizations`, changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((project) => ({
      url: `${base}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...publicBuilds.filter((build) => build.standalone !== false).map((build) => ({
      url: `${base}/work/${build.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${base}/work/ddw-2026`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/work/neurocognitive-systems-advisory-group`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/advisory/aloha-intelligence-institute`, changeFrequency: "monthly", priority: 0.8 },
    ...journalArticles.map((a) => ({ url: `${base}/writing/journal-of-biophilic-design/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...builds.map((b) => ({ url: `${base}/builds/${b.repo}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: `${base}/p`, changeFrequency: "daily", priority: 0.7 },
    { url: `${base}/p/archive`, changeFrequency: "weekly", priority: 0.6 },
    // lastModified: the post's own date, so search engines can tell new posts from old (Dec 24, 2026)
    ...publicPosts().map((p) => ({ url: `${base}/p/${p.slug}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${base}/sources`, changeFrequency: "daily", priority: 0.6 },
    ...postedSoFar().map((p) => ({ url: `${base}/sources/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
    ...accounts.flatMap((a) => [
      { url: `${base}/sources/${a.key}`, changeFrequency: "daily" as const, priority: 0.5 },
      ...listed(a).map((p) => ({ url: `${base}/sources/${a.key}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
    ]),
    { url: `${base}/sources/tfh`, changeFrequency: "weekly", priority: 0.5 },
    ...tfhPostedSoFar().map((p) => ({ url: `${base}/sources/tfh/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
    // Essay pages and the journal PDF pages stay out of the sitemap until ESSAYS_INDEXABLE (lib/essays-config.ts) is set to true.
    ...(ESSAYS_INDEXABLE
      ? [
          { url: `${base}/essays`, changeFrequency: "weekly" as const, priority: 0.6 },
          { url: `${base}/journal`, changeFrequency: "yearly" as const, priority: 0.5 },
          ...journalPdfs.map((j) => ({ url: `${base}${journalPagePath(j.slug)}`, changeFrequency: "yearly" as const, priority: 0.5 })),
          ...essayAccounts.flatMap((a) => [
            { url: `${base}/essays/${a.key}`, changeFrequency: "weekly" as const, priority: 0.5 },
            ...releasedEssays(a.key).map((e) => ({ url: `${base}${essayPath(a.key, e.id)}`, changeFrequency: "monthly" as const, priority: 0.5 })),
          ]),
        ]
      : []),
  ];
}
