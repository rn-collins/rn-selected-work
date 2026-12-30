// Data behind the bench home (2.PORTFOLIO-DESK, RN Dec 30, 2026: "Bench home, kit and drawer inside").
// Every count or moving link on the bench comes from the site's own data, never typed by hand (rule 20).
import builds from "../data/builds.json";
import releases from "../data/releases.json";
import postPaths from "../data/aan-post-paths.json";

export const AAN = "https://askaneuroscientist.vercel.app";

/** Builds published on the builds index (data/builds.json counts.published). */
export function liveBuilds(): number {
  return (builds as { counts: { published: number } }).counts.published;
}

/** The newest Word of the Week post already released (data/releases.json), as a full Ask a Neuroscientist address. */
export function newestWordOfTheWeek(today: string): string {
  const pieces = (releases as { pieces: { id: string; releasedAt: string; hold: boolean }[] }).pieces;
  const paths = (postPaths as { paths: Record<string, string> }).paths;
  const out = pieces
    .filter((p) => /^aan\/wotw\d+$/.test(p.id) && !p.hold && p.releasedAt && p.releasedAt <= today)
    .sort((a, b) => b.releasedAt.localeCompare(a.releasedAt))
    .map((p) => paths[p.id.slice(4)])
    .find(Boolean);
  return out ? AAN + out : AAN + "/drops/";
}
