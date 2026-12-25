import type { Metadata } from "next";
import "./gallery.css";
import { Gallery } from "../components/gallery/gallery";
import { JsonLd } from "../components/json-ld";
import { homeGraph } from "../lib/structured-data";

// The home page is "The Gallery" (RN, Nov 27, 2026). The previous home lives on at /archive.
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
      <Gallery />
    </main>
  );
}
