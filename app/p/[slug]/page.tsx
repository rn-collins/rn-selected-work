import { licenceUrl, withLicenceLinks } from "../../../lib/licence-links";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import social from "../../../data/social-links.json";
import { CanonicalPage } from "../../../components/canonical-page";
import { POLYMATH_SUBSCRIBE } from "../../../lib/essays";
import { isReleased } from "../../../lib/releases";
import { isPublicPost, isReviewBuild, longDate, relatedPosts, visiblePost, visiblePosts } from "../../../lib/post-pages";
import { JsonLd } from "../../../components/json-ld";
import { postGraph } from "../../../lib/structured-data";
import styles from "../posts.module.css";

export const dynamicParams = true;
export const revalidate = 3600;
type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visiblePosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = visiblePost((await params).slug);
  if (!p) notFound();
  const image = p.slides[0] && { url: `/p/${p.slug}/slides/${p.slides[0].file}`, width: p.slides[0].w, height: p.slides[0].h, alt: p.slides[0].alt };
  return {
    title: p.title, description: p.summary, alternates: { canonical: `/p/${p.slug}` },
    robots: isPublicPost(p) ? undefined : { index: false, follow: false },
    openGraph: { type: "article", title: p.title, description: p.summary, url: `/p/${p.slug}`, images: image ? [image] : undefined },
  };
}

// A printed web address at the start of a line (as on a zine's sources page) becomes a link. The visible words stay as
// printed, without https://, which goes only in the link (Zines, Dec 31).
const ADDRESS = /^((?:[a-z0-9-]+\.)+(?:gov|org|com|net|edu|nl|uk)(?:\/\S*)?)(.*)$/;
const printLine = (l: string) => {
  const m = l.match(ADDRESS);
  return m ? <><a href={`https://${m[1]}`} target="_blank" rel="noreferrer">{m[1]}</a>{withLicenceLinks(m[2])}</> : withLicenceLinks(l);
};
const mb = (b: number) => `${(b / 1048576).toFixed(1)} MB`;
const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const FOLLOW = new Set(["instagram", "youtube", "tiktok", "bluesky", "pinterest"]);

export default async function PostPageView({ params }: Params) {
  const p = visiblePost((await params).slug);
  if (!p) notFound();
  const order = visiblePosts(); const at = order.findIndex((q) => q.slug === p.slug);
  const prev = order[at - 1]; const next = order[at + 1];
  const related = relatedPosts(p);
  const sourcesId = p.sourcesPage.replace("/sources/", "");
  const follow = (social as { rn: { accounts: { id: string; label: string; url: string }[] } }).rn.accounts.filter((a) => FOLLOW.has(a.id));
  return (
    <CanonicalPage>
      {isPublicPost(p) && <JsonLd data={postGraph(p)} />}
      <article className={`${styles.page} shell`}>
        {isReviewBuild() && !isPublicPost(p) && <p className={styles.review}>Review copy. Not public: {p.holdReason}.</p>}
        <p className="eyebrow">{p.series}</p>
        <h1 className={styles.title}>{p.title}</h1>
        <p className={styles.date}><time dateTime={p.date}>{longDate(p.date)}</time></p>
        <p className={styles.summary}>{p.summary}</p>
        {p.safety && p.safety.length > 0 && <div className={styles.safety}>{p.safety.map((l) => <p key={l}>{l}</p>)}</div>}
        <div className={styles.actions}>
          {p.longForm && <a className={styles.primary} href={p.longForm} target="_blank" rel="noreferrer">Read the long form <span aria-hidden="true">↗</span></a>}
          {p.downloads?.map((d, i) => <a key={d.file} className={i === 0 && !p.longForm ? styles.primary : undefined} href={`/p/${p.slug}/files/${d.file}`} download>{d.label} <span className={styles.quiet}>(PDF, {mb(d.bytes)})</span></a>)}
          {p.tryIt && <a className={!p.longForm && !p.downloads?.length ? styles.primary : undefined} href={p.tryIt.url}>{p.tryIt.label}</a>}
          <a href={POLYMATH_SUBSCRIBE} target="_blank" rel="noreferrer">Subscribe to The Polymath <span aria-hidden="true">↗</span></a>
        </div>

        {p.clip && (
          <section className={styles.block} aria-labelledby="clip">
            <h2 id="clip">See it turn</h2>
            <video src={`/p/${p.slug}/files/${p.clip.file}`} width={p.clip.w} height={p.clip.h} autoPlay muted loop playsInline
              poster={p.slides[0] ? `/p/${p.slug}/slides/${p.slides[0].file}` : undefined} aria-label={p.clip.alt} style={{ maxWidth: "100%", height: "auto" }} />
            <p className={styles.quiet}>{p.clip.alt}</p>
            {p.clip.credit && <p className={styles.quiet}>{p.clip.credit}</p>}
          </section>
        )}

        {p.printText && p.printText.length > 0 && (
          <section className={styles.block} aria-labelledby="print">
            <h2 id="print">Print and fold</h2>
            {p.printText.map((b) => (
              <div key={b.heading}>
                <h3>{b.heading}</h3>
                {b.lines.map((l, i) => <p key={i}>{printLine(l)}</p>)}
                {b.items && b.items.length > 0 && (b.list === "ol"
                  ? <ol>{b.items.map((l, i) => <li key={i}>{printLine(l)}</li>)}</ol>
                  : <ul>{b.items.map((l, i) => <li key={i}>{printLine(l)}</li>)}</ul>)}
              </div>
            ))}
          </section>
        )}

        {p.slides.length > 0 && (
          <section className={styles.block} aria-labelledby="slides">
            <h2 id="slides">The post, slide by slide</h2>
            <ol className={styles.slides} tabIndex={0} aria-label={`${p.slides.length} slides. Scroll sideways.`}>
              {p.slides.map((s, i) => (
                <li key={s.file}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/p/${p.slug}/slides/${s.file}`} width={s.w} height={s.h} alt={s.alt} loading={i < 2 ? "eager" : "lazy"} />
                  <span>{i + 1} of {p.slides.length}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {p.reel && (
          <section className={styles.block} aria-labelledby="reel">
            <h2 id="reel">The Reel</h2>
            {p.reel.url ? <p><a href={p.reel.url} target="_blank" rel="noreferrer">Watch the Reel <span aria-hidden="true">↗</span></a> ({p.reel.seconds} seconds)</p> : <p className={styles.quiet}>{p.reel.seconds} seconds. The transcript is below.</p>}
            <details className={styles.transcript} open>
              <summary>Transcript</summary>
              {p.reel.onScreen.length > 0 && <><h3>On screen</h3><ol>{p.reel.onScreen.map((l, i) => <li key={i}>{l}</li>)}</ol></>}
              {p.reel.spoken.length > 0 && <><h3>Heard in the Reel</h3><blockquote>{p.reel.spoken.join(" ")}</blockquote></>}
              {p.reel.sound.length > 0 && <><h3>Sound</h3>{p.reel.sound.map((l) => <p key={l}>{l}</p>)}</>}
            </details>
          </section>
        )}

        {p.glossary.length > 0 && (
          <section className={styles.block} aria-labelledby="terms">
            <h2 id="terms">Key terms</h2>
            <dl className={styles.terms}>{p.glossary.map((g) => <div key={g.term}><dt>{g.term}</dt><dd>{g.definition}</dd></div>)}</dl>
          </section>
        )}

        {p.sources.length > 0 && (
          <section className={styles.block} aria-labelledby="sources">
            <h2 id="sources">Sources</h2>
            <ol className={styles.list}>
              {p.sources.map((s) => (
                <li key={s.url || s.label}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.label} <span aria-hidden="true">↗</span></a> : s.label}{s.url && <small>{host(s.url)}</small>}</li>
              ))}
            </ol>
            {sourcesId && isReleased(sourcesId) && <p><Link href={p.sourcesPage}>The full sources page</Link></p>}
          </section>
        )}

        {p.slides.some((s) => s.credit) && (
          <section className={styles.block} aria-labelledby="credits">
            <h2 id="credits">Image credits</h2>
            <ol className={styles.credits}>
              {p.slides.map((s, i) => s.credit && (
                <li key={s.file}><b>Slide {i + 1}</b> {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.credit} <span aria-hidden="true">↗</span></a> : withLicenceLinks(s.credit)}{s.url && licenceUrl(s.credit) && <> · <a href={licenceUrl(s.credit)} target="_blank" rel="license noreferrer">License</a></>}</li>
              ))}
            </ol>
          </section>
        )}

        <section className={styles.block} aria-labelledby="notes">
          <h2 id="notes">Notes</h2>
          {p.legalNote && <p>Education, not legal advice.</p>}
          <p>Spotted an error? <Link href="/contact">Send a correction</Link> and the fix will be noted here.</p>
        </section>

        {related.length > 0 && (
          <section className={styles.block} aria-labelledby="related">
            <h2 id="related">Related posts</h2>
            <ul className={styles.related}>{related.map((q) => <li key={q.slug}><Link href={`/p/${q.slug}`}><b>{q.title}</b><small>{longDate(q.date)}</small></Link></li>)}</ul>
          </section>
        )}

        <section className={styles.block} aria-labelledby="follow">
          <h2 id="follow">Follow RN Collins</h2>
          <ul className={styles.follow}>{follow.map((a) => <li key={a.id}><a href={a.url} target="_blank" rel="noreferrer">{a.label}</a></li>)}</ul>
        </section>

        <nav className={styles.pager} aria-label="More posts">
          {prev ? <Link href={`/p/${prev.slug}`}><small>Previous</small>{prev.title}</Link> : <span />}
          {next ? <Link href={`/p/${next.slug}`}><small>Next</small>{next.title}</Link> : <span />}
        </nav>
        <p><Link href="/p">All RN Collins posts</Link></p>
      </article>
    </CanonicalPage>
  );
}
