import Image from "next/image";
import type { PhotoItem } from "./GalleryGrid";

/** Two counter-scrolling film strips: pure CSS, decorative. */
export function GalleryReel({ items }: { items: PhotoItem[] }) {
  const a = items.filter((_, i) => i % 2 === 0);
  const b = items.filter((_, i) => i % 2 === 1);
  const row = (list: PhotoItem[], cls: string) => (
    <div className={`reel-row ${cls}`}>
      <div className="reel-track">
        {[...list, ...list].map((p, i) => (
          <figure className="reel-frame" key={p.src + i}>
            <Image src={p.src} alt="" width={p.w} height={p.h} sizes="320px" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
  return (
    <section className="reel" aria-label="Photo reel, scrolling highlights">
      {row(a, "is-left")}
      {row(b, "is-right")}
    </section>
  );
}
