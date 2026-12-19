import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { CakeWall } from "../components/CakeWall";
import { GallerySpotlight } from "../components/GallerySpotlight";
import { GalleryGrid } from "../components/GalleryGrid";
import { PageHero } from "../components/PageHero";
import { galleryItems } from "../data/site-content";

export const metadata: Metadata = {
  title: "Gallery | Yaa Creations",
  description: "Celebrations, milestones and team moments at Yaa Creations.",
};

export default function GalleryPage() {
  return (
    <div className="gallery-page">
      <PageHero
        kicker="LIFE AT YAA"
        title={<>Moments from <span>our team.</span></>}
        lead="Celebrations, milestones and everyday team moments. Tap any photo to view it full screen."
        crumbs={[{ label: "Gallery" }]}
      />
      <GallerySpotlight items={galleryItems} />
      <section className="section">
        <div className="container gl-head">
          <p className="section-kicker">The full album</p>
          <h2>Every moment, <span>one scroll.</span></h2>
          <p className="gl-count">{galleryItems.length} photos · tap any photo to open</p>
        </div>
        <div className="container">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
      <CakeWall items={galleryItems} />
      <CtaBand />
    </div>
  );
}
