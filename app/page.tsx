import type { Metadata } from "next";
import { Bench } from "../components/desk/bench";
import { JsonLd } from "../components/json-ld";
import { homeGraph } from "../lib/structured-data";

// The home page is the bench (2.PORTFOLIO-DESK; RN, Dec 30, 2026: "Bench home, kit and drawer inside").
// The Gallery (home from Nov 27, 2026) lives on at /gallery; the home before it at /archive.
const description =
  "RN Collins: neuroscientist, builder, producer and knowledge content creator. I turn knowledge into content across social media platforms and sites I’ve built for institutions, brands and founders. I also work as a COO for small businesses and creatives, and help them use AI.";

export const revalidate = 3600; // dated rooms open on their release day (Hawaii time)

export const metadata: Metadata = {
  title: { absolute: "RN Collins · Neuroscientist, builder, producer and knowledge content creator" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "RN Collins", description, url: "/" },
  twitter: { card: "summary_large_image", title: "RN Collins", description },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={homeGraph()} />
      <Bench />
    </main>
  );
}
