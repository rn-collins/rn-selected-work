import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CanonicalPage } from "../../../../components/canonical-page";
import { SourcesDetail, entryCount } from "../../../../components/sources-detail";
import { PieceLinks } from "../../../../components/piece-links";
import { tfhId } from "../../../../lib/releases";
import { soundFor } from "../../../../lib/source-sound";
import { releasedTfhPost, tfhEvent, tfhPostedSoFar } from "../../../../lib/tfh-sources";
import { LabBook } from "../../../../components/lab-book";
import { labForPage } from "../../../../lib/sources-lab-rnc";
import { polymathArticle } from "../../../../lib/longform";
import { applyOffWorldSourceRevision, OFF_WORLD_ID, OFF_WORLD_PUBLICATION_DATE } from "../../../../lib/off-world-source-revision";

// Only released sets (data/releases.json) are built. Any other address returns 404 until the set's release day;
// pages are rechecked hourly, and the daily cron (app/api/release-day) refreshes them all.
export const dynamicParams = true;
export const revalidate = 3600;

export function generateStaticParams() {
  return tfhPostedSoFar().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = releasedTfhPost((await params).slug);
  if (!p) notFound();
  const event = tfhEvent(p);
  return {
    title: `Sources: ${p.title}`,
    description: event
      ? `The listing and sources behind my Tech From Here post on "${p.title}" at ${event}, linked to the originals.`
      : `The sources and image credits behind my Tech From Here post "${p.title}", linked to the originals.`,
    alternates: { canonical: `/sources/tfh/${p.slug}` },
    // Estate-wide page genre tag (see rn-estate-tools README): judged on completeness, not length.
    other: { "rn:kind": "reference", "rn:entries": String(entryCount(p)) },
  };
}

export default async function TfhSourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = releasedTfhPost((await params).slug);
  if (!p) notFound();
  const order = tfhPostedSoFar();
  const at = order.findIndex((q) => q.slug === p.slug);
  const ref = (q?: { slug: string; title: string }) => q && { href: `/sources/tfh/${q.slug}`, title: q.title };
  const links = <PieceLinks id={tfhId(p.slug)} index={{ href: "/sources/tfh", title: "All Tech From Here posts and their sources" }} prev={ref(order[at - 1])} next={ref(at >= 0 ? order[at + 1] : undefined)} />;
  // RN Collins sticker look (RN, Nov 24, 2026) where the post has a 16-section record. No client line on these pages
  // (DDW Flickr photos are non-commercial), the same as the earlier design.
  const lab = labForPage(`tfh/${p.slug}`, p);
  if (lab) {
    const corrected = applyOffWorldSourceRevision(lab);
    const articleUrl = p.slug === OFF_WORLD_ID ? polymathArticle(tfhId(p.slug)) : undefined;
    const article = articleUrl ? { url: articleUrl, label: "We are all mad here: Wonderland in clay at Dutch Design Week", publishedOn: OFF_WORLD_PUBLICATION_DATE } : undefined;
    return (
      <CanonicalPage>
        <LabBook p={corrected} brand="rnc" page={`/sources/tfh/${p.slug}`} shortPath={`/sources/tfh/${p.slug}`} clientLine={false} sound={soundFor(tfhId(p.slug))} links={links} article={article} />
      </CanonicalPage>
    );
  }
  return (
    <CanonicalPage>
      <SourcesDetail p={p} eyebrow={`${p.series || "Tech From Here: NL"} · Sources`} meta={tfhEvent(p) ? `${p.series} · ${tfhEvent(p)}` : p.series} backHref="/sources/tfh" backLabel="All Tech From Here posts and their sources" intro="The work this post covers and every source it draws on, each linked to the original." social="rn" clientLine={false} sound={soundFor(tfhId(p.slug))}
        links={<PieceLinks id={tfhId(p.slug)} index={{ href: "/sources/tfh", title: "All Tech From Here posts and their sources" }} prev={ref(order[at - 1])} next={ref(at >= 0 ? order[at + 1] : undefined)} />} />
    </CanonicalPage>
  );
}
