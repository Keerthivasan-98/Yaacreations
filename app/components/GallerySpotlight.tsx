"use client";

import Image from "next/image";
import { useState } from "react";
import type { PhotoItem } from "./GalleryGrid";

const picks = ["anniversary", "team-selfie", "outing", "festive-day", "yaaconnect-event", "team-office", "movie-day"];

/** Gallery page: large slideshow of highlight photos with a thumbnail rail. */
export function GallerySpotlight({ items }: { items: PhotoItem[] }) {
  const slides = picks.flatMap((name) => items.filter((i) => i.src.endsWith(`/${name}.webp`)));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const photo = slides[active];
  if (!photo) return null;
  const step = (d: number) => setActive((v) => (v + d + slides.length) % slides.length);

  return (
    <section
      className={`gx${paused ? " is-paused" : ""}`}
      aria-label="Highlight photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container">
        <div className="gx-stage">
          {/* The blurred copy fills the sides so that no photo has to be cropped. */}
          <Image key={`bg-${photo.src}`} className="gx-blur" src={photo.src} alt="" fill sizes="200px" />
          <Image key={photo.src} className="gx-photo" src={photo.src} alt={photo.caption} fill sizes="(max-width: 1200px) 100vw, 1200px" priority />
          <p className="gx-cap" key={`cap-${photo.src}`}>
            <em>{photo.tag}</em>
            {photo.caption}
          </p>
          <button type="button" className="gx-arrow is-prev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
          <button type="button" className="gx-arrow is-next" aria-label="Next photo" onClick={() => step(1)}>›</button>
          <span className="gx-timer" key={`t-${photo.src}`} onAnimationEnd={() => step(1)} />
        </div>
        <div className="gx-rail">
          {slides.map((s, i) => (
            <button type="button" key={s.src} className={i === active ? "is-on" : undefined} aria-label={`Show: ${s.caption}`} aria-pressed={i === active} onClick={() => setActive(i)}>
              <Image src={s.src} alt="" fill sizes="160px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
