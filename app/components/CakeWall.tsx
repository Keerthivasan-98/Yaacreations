import Image from "next/image";
import type { PhotoItem } from "./GalleryGrid";

/** Gallery page: birthday and cake photos as a moving line of instant prints. */
export function CakeWall({ items }: { items: PhotoItem[] }) {
  const photos = items.filter((i) => /birthday|cake/.test(i.src));

  return (
    <section className="section cw">
      <div className="container gl-head">
        <p className="section-kicker">Cake breaks</p>
        <h2>
          Birthdays, <span>celebrated together.</span>
        </h2>
      </div>
      <div className="cw-strip">
        <div className="cw-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {photos.map((p) => (
                <li key={p.src}>
                  <span>
                    <Image src={p.src} alt={copy === 0 ? p.caption : ""} fill sizes="260px" />
                  </span>
                  <p>{p.caption}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
