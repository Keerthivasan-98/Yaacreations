"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface PhotoItem {
  src: string;
  caption: string;
  tag: string;
  w: number;
  h: number;
}

const PAGE = 10;

/**
 * Tiles come in blocks of five (one large, four small) that always close into a rectangle.
 * A shorter last block is stretched so the mosaic never ends with a gap.
 */
function shape(i: number, total: number) {
  const full = total - (total % 5);
  if (i >= full) {
    const rest = total - full;
    if (rest === 1) return "is-banner";
    if (rest === 2) return "is-big";
    if (rest === 3) return i === full ? "is-big" : "is-wide";
    return "is-tall";
  }
  if (i % 5 !== 0) return "";
  return Math.floor(i / 5) % 2 ? "is-big is-right" : "is-big";
}

/** Filterable photo mosaic with a full-screen viewer (arrow keys / Esc / click outside). */
export function GalleryGrid({ items }: { items: PhotoItem[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.tag)))], [items]);
  const [tag, setTag] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [playing, setPlaying] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const shown = useMemo(() => items.filter((i) => tag === "All" || i.tag === tag), [items, tag]);
  const visible = shown.slice(0, limit);
  const current = idx !== null ? shown[idx] : null;

  const open = (i: number) => {
    setIdx(i);
    dialogRef.current?.showModal();
  };

  const step = useCallback(
    (d: number) => setIdx((v) => (v === null ? v : (v + d + shown.length) % shown.length)),
    [shown.length],
  );

  // Slideshow inside the viewer: each photo stays for a few seconds.
  useEffect(() => {
    if (!playing || idx === null) return;
    const timer = setTimeout(() => step(1), 3500);
    return () => clearTimeout(timer);
  }, [playing, idx, step]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      setIdx(null);
      setPlaying(false);
    };
    window.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  return (
    <>
      <div className="gm-albums" role="tablist" aria-label="Filter photos">
        {tags.map((t) => {
          const inTag = t === "All" ? items : items.filter((i) => i.tag === t);
          const cover = t === "All" ? items[items.length - 1] : inTag[0];
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tag === t}
              className={`gm-album${tag === t ? " is-on" : ""}`}
              onClick={() => {
                setTag(t);
                setLimit(PAGE);
              }}
            >
              <Image src={cover.src} alt="" fill sizes="(max-width: 700px) 50vw, 300px" />
              <span>
                <b>{t === "All" ? "All photos" : t}</b>
                <small>{inTag.length} photos</small>
              </span>
            </button>
          );
        })}
      </div>

      <ul className="gm-grid" key={tag}>
        {visible.map((item, i) => (
          <li className={`gm-tile ${shape(i, visible.length)}`} style={{ "--i": i % PAGE } as React.CSSProperties} key={item.src}>
            <button type="button" onClick={() => open(i)} aria-label={`Open photo: ${item.caption}`}>
              <Image src={item.src} alt={item.caption} fill sizes="(max-width: 700px) 100vw, 600px" />
              <span className="gm-cap">
                <em>{item.tag}</em>
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {shown.length > PAGE && (
        <div className="gm-more">
          {visible.length < shown.length ? (
            <button type="button" onClick={() => setLimit(limit + PAGE)}>
              Show more photos <span>{shown.length - visible.length} left</span>
            </button>
          ) : (
            <button type="button" onClick={() => setLimit(PAGE)}>
              Show fewer
            </button>
          )}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      >
        {current && (
          <figure className="lightbox-fig">
            <Image
              key={current.src}
              src={current.src}
              alt={current.caption}
              width={current.w}
              height={current.h}
              sizes="90vw"
              priority
            />
            <figcaption>
              <em>{current.tag}</em> {current.caption}
              <span>
                {(idx ?? 0) + 1} / {shown.length}
              </span>
            </figcaption>
          </figure>
        )}
        {current && (
          <>
            <button type="button" className="lbx-play" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
              {playing ? "❚❚ Pause" : "▶ Play slideshow"}
            </button>
            <div className="lbx-thumbs">
              {shown.map((item, i) => (
                <button
                  type="button"
                  key={item.src}
                  ref={i === idx ? (node) => node?.scrollIntoView({ block: "nearest", inline: "center" }) : undefined}
                  className={i === idx ? "is-on" : undefined}
                  aria-label={`Show: ${item.caption}`}
                  onClick={() => setIdx(i)}
                >
                  <Image src={item.src} alt="" fill sizes="80px" />
                </button>
              ))}
            </div>
          </>
        )}
        <button type="button" className="lightbox-btn lb-close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
          ✕
        </button>
        <button type="button" className="lightbox-btn lb-prev" aria-label="Previous photo" onClick={() => step(-1)}>
          ‹
        </button>
        <button type="button" className="lightbox-btn lb-next" aria-label="Next photo" onClick={() => step(1)}>
          ›
        </button>
      </dialog>
    </>
  );
}
