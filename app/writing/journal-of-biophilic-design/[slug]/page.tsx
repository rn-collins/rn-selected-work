import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CanonicalPage } from "../../../../components/canonical-page";
import { journalArticle, journalArticles, journalName, journalUrl, readingMinutes } from "../../../../lib/journal-articles";
import linkFixes from "../../../../data/journal/link-fixes.json";
import amendments from "../../../../data/journal/web-amendments.json";
import { isReleased, pieceId } from "../../../../lib/releases";

// The link to the article's sources page (/sources/jbd/jbd<issue>) appears from that page's release day.
export const revalidate = 3600;
import styles from "../journal.module.css";

// RN, Dec 14, 2026: keep the full articles, and link each one to its own issue.
const shop = "https://journalofbiophilicdesign.com/shop/";
const issueUrls: Record<string, string> = {
  "17": `${shop}journal-of-biophilic-design-issue-17-architecture-ebook`,
  "18": `${shop}journal-of-biophilic-design-issue-18-interior-design-digital-download`,
  "20": `${shop}journal-of-biophilic-design-issue-20-landscape-architecture-ebook`,
  "21": `${shop}journal-of-biophilic-design-issue-21-climate-change-`,
  "22": `${shop}designing-with-wood-digital-edition-issue-22`,
};

export function generateStaticParams() {
  return journalArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = journalArticle((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title}${a.subtitle ? `: ${a.subtitle}` : ""}`,
    description: `Full text of ${a.title}, by ${a.author}, first published in ${journalName}, Issue ${a.issue} (${a.theme}).`,
    alternates: { canonical: `/writing/journal-of-biophilic-design/${a.slug}` },
    authors: [{ name: a.author }],
    // M-0217: name the journal as the first publisher. The issues are paid ebooks, so no free copy of the article
    // exists to be canonical: the page keeps its own address and says where it first appeared (citation tags here,
    // schema.org isPartOf and isBasedOn below).
    other: {
      citation_title: a.title,
      citation_author: a.author,
      citation_journal_title: journalName,
      citation_issue: String(a.issue),
    },
  };
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = journalArticle((await params).slug);
  if (!a) notFound();
  const changes = (amendments.articles as Record<string, Amendment[]>)[a.slug] ?? [];
  const amended = (section: number, original: string) => changes.find((item) => item.section === section && item.original === original);
  const headings = a.sections.map((s, i) => ({ ...s, text: amended(i, s.x)?.text ?? s.x })).filter((s) => s.t === "h2");
  const standfirstChange = a.standfirst ? amended(-1, a.standfirst) : undefined;
  return (
    <CanonicalPage>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            author: { "@type": "Person", name: a.author },
            url: `https://rn-selected-work.vercel.app/writing/journal-of-biophilic-design/${a.slug}`,
            isBasedOn: issueUrls[String(a.issue)] ?? journalUrl,
            isPartOf: {
              "@type": "PublicationIssue",
              issueNumber: String(a.issue),
              name: `${journalName}, Issue ${a.issue}: ${a.theme}`,
              url: issueUrls[String(a.issue)] ?? journalUrl,
              isPartOf: { "@type": "Periodical", name: journalName, url: journalUrl },
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <article className={`${styles.page} shell`}>
        <p className="eyebrow">
          {journalName} · Issue {a.issue} · {a.theme}
        </p>
        <h1 className={styles.title}>{a.title}</h1>
        {a.subtitle ? <p className={styles.subtitle}>{a.subtitle}</p> : null}
        <p className={styles.byline}>
          By {a.author} · {readingMinutes(a)} minute read
        </p>
        <p className={styles.origin}>
          First published in <a href={issueUrls[String(a.issue)] ?? journalUrl} target="_blank" rel="noreferrer">{journalName}, Issue {a.issue}<span aria-hidden="true"> ↗</span></a>.
          The journal is sold as an ebook or in print, so the full text is reproduced here.
          {changes.length ? " This web edition includes evidence corrections dated 18 October 2026. Amended passages link to their supporting sources and retain the original wording for comparison." : " The wording is as printed."}
        </p>
        {a.standfirst ? <><p className={styles.standfirst}>{standfirstChange?.text ?? a.standfirst}</p>{standfirstChange ? <AmendmentNote change={standfirstChange} /> : null}</> : null}
        {headings.length > 3 ? (
          <nav className={styles.contents} aria-label="In this article">
            <p>In this article</p>
            <ol>
              {headings.map((h) => (
                <li key={h.x}><a href={`#${slugify(h.x)}`}>{h.text}</a></li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className={styles.body}>
          {a.sections.map((s, i) => {
            const change = amended(i, s.x);
            if (s.t === "h2") return <div key={i}><h2 id={slugify(s.x)}>{change?.text ?? s.x}</h2>{change ? <AmendmentNote change={change} /> : null}</div>;
            if (s.t === "h3") return <div key={i}><h3>{change?.text ?? s.x}</h3>{change ? <AmendmentNote change={change} /> : null}</div>;
            if (change) return (
              <div key={i} className={styles.amended}>
                <p>{change.text}</p>
                <AmendmentNote change={change} />
              </div>
            );
            return <p key={i}>{s.x}</p>;
          })}
        </div>
        {a.references.length > 0 ? (
          <section className={styles.refs} aria-labelledby="references">
            <h2 id="references">References as printed</h2>
            <p className={styles.refnote}>The references below are as printed. Where I corrected a passage, its source sits beside it. Checked replacement links are marked. Links I couldn’t check, or that point to the wrong work, are left out. These notes are new to the web edition.</p>
            <ol>
              {a.references.map((r) => (
                <li key={r}>{linkify(r)}</li>
              ))}
            </ol>
          </section>
        ) : null}
        {isReleased(pieceId("jbd", `jbd${a.issue}`)) ? (
          <p className={styles.back}>
            <Link href={`/sources/jbd/jbd${a.issue}`}>Sources and image credits for the post on this article</Link>
          </p>
        ) : null}
        <p className={styles.back}>
          <Link href="/writing#journal-of-biophilic-design">All writing</Link>
        </p>
      </article>
    </CanonicalPage>
  );
}

const fixes = linkFixes.links as Record<string, string | null>;
type Amendment = { section: number; original: string; text: string; reason: string; sources: { label: string; url: string; note?: string }[] };
function AmendmentNote({ change }: { change: Amendment }) {
  return <details className={styles.amendment}>
    <summary>Web edition correction · October 18, 2026 · sources and original wording</summary>
    <p>{change.reason}</p>
    {change.sources.length ? <ul>{change.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a>{source.note ? `: ${source.note}` : ""}</li>)}</ul> : null}
    <p><strong>As first published</strong></p>
    <blockquote>{change.original}</blockquote>
  </details>;
}
const verificationNotes = linkFixes.notes as Record<string, string>;

// Printed addresses that no longer resolve are swapped for the verified record of the same work,
// or shown as plain text when none exists. The citation text itself is never changed.
function linkify(text: string) {
  if (verificationNotes[text]) return <>{text}<span className={styles.refnote}> ({verificationNotes[text]})</span></>;
  const parts = text.split(/(https?:\/\/\S+)/g);
  return parts.map((part, i) => {
    if (!/^https?:\/\//.test(part)) return part;
    const printed = part.replace(/[.,;]$/, "");
    const tail = part.slice(printed.length);
    const target = printed in fixes ? fixes[printed] : printed;
    if (target === null) return (
      <span key={i}>
        {part}
        <span className={styles.refnote}> ({verificationNotes[printed] || "Source verification pending: no verified matching destination is available for this printed address."})</span>
      </span>
    );
    return (
      <span key={i}>
        <a href={target} target="_blank" rel="noreferrer">{target}</a>
        {tail}
        {(verificationNotes[printed] || target !== printed) && <span className={styles.refnote}> ({verificationNotes[printed] || "Link corrected to the cited work."})</span>}
      </span>
    );
  });
}
