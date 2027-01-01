import type { Metadata } from "next";
import Link from "next/link";
import {
  essayPath, families, FAMILY_BLURB, readingMinutes, releasedDdwEssays, sourcesPath,
} from "../../../lib/ddw-essays";
import styles from "./ddw.module.css";

// Lists released essays only (data/releases.json), rechecked hourly and refreshed by the daily cron.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return {
    title: "Dutch Design Week, written out",
    description: "Essays on the makers, venues, editions and awards of Dutch Design Week, each written from the public record and citing its sources.",
    alternates: { canonical: "/writing/dutch-design-week" },
  };
}

export default function DutchDesignWeekIndex() {
  const now = new Date();
  const essays = releasedDdwEssays(now);
  const words = essays.reduce((sum, e) => sum + e.words, 0);
  const refs = essays.reduce((sum, e) => sum + e.sources.length, 0);
  return (
    <main className={`${styles.page} shell`}>
      <p className="eyebrow">Dutch Design Week</p>
      <h1 className={styles.title}>The week, written out</h1>
      <p className={styles.lede}>
        Dutch Design Week in Eindhoven leaves behind a photo archive that shows a studio was
        there without saying what it was doing. These essays read the written sources beside the
        pictures: event programs, studio websites, museum press releases, heritage and planning
        records, and regional and design press. Each one lists what it draws on and says where
        it didn’t look.
      </p>
      <p className={styles.count}>
        {essays.length === 0
          ? "No essays have been published here yet."
          : <>{essays.length} {essays.length === 1 ? "essay" : "essays"} · {words.toLocaleString("en-US")} words · {refs.toLocaleString("en-US")} source references · by RN Collins</>}
      </p>
      <p>
        The essays below are the ones currently published on this site. Explore the{" "}
        <Link href="/field-kits/ddw-2026">2026 photographic field archive</Link> or the separate{" "}
        <a href="https://tech-from-here-netherlands-field-ki.vercel.app/gallery">image gallery</a>, which shows works as they are released. The field kit’s private research, essays and downloads remain restricted.
      </p>
      {families(now).map((family) => {
        const group = essays.filter((e) => e.family === family);
        return (
          <section className={styles.group} key={family} id={family} aria-labelledby={`${family}-heading`}>
            <h2 id={`${family}-heading`}>{group[0].familyLabel}</h2>
            <p>{FAMILY_BLURB[family]}</p>
            <ul className={styles.list}>
              {group.map((e) => (
                <li key={e.slug}>
                  <Link href={essayPath(e)}>
                    <b>{e.title}</b>
                    <span>{e.subtitle}</span>
                    <em>{readingMinutes(e)} minute read · {e.sources.length} sources</em>
                  </Link>
                  <Link href={sourcesPath(e)} className={styles.sourceLink} aria-label={`Sources and image credits for ${e.title}`}>
                    Sources and image credits
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className={styles.back}>
        <Link href="/writing">All writing</Link>
      </p>
    </main>
  );
}
