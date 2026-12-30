import type { Metadata } from "next";
import "../gallery.css";
import { Gallery } from "../../components/gallery/gallery";

// The Gallery was the home from Nov 27 to Dec 30, 2026. The bench took the home (2.PORTFOLIO-DESK, RN Dec 30); the
// Gallery lives on here, unchanged, and the cassette on the bench opens it (films and sound).
export const revalidate = 3600; // dated rooms open on their release day (Hawaii time)

export const metadata: Metadata = {
  title: "The Gallery · RN Collins",
  description: "Every carousel, film, zine and channel, room by room.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <Gallery />
    </main>
  );
}
