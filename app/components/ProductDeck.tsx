"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "../data/site-content";

const pad = (n: number) => String(n).padStart(2, "0");

/** Home page: all products in one row of panels; the chosen one opens. */
export function ProductDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`fd${paused ? " is-paused" : ""}`}
      style={{ "--n": products.length } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="fd-row">
        {products.map((p, i) => {
          const open = i === active;
          const phone = p.image.h >= p.image.w;
          return (
            <article className={`fd-panel fd-${p.id}${open ? " is-open" : ""}`} key={p.id}>
              <button type="button" className="fd-tab" aria-expanded={open} onClick={(e) => {
                setActive(i);
                // keyboard activation: the tab is about to hide, so move focus into the panel
                if (e.detail === 0) {
                  const link = e.currentTarget.parentElement?.querySelector<HTMLAnchorElement>(".fd-main");
                  requestAnimationFrame(() => link?.focus());
                }
              }}>
                <span className="fd-no">{pad(i + 1)}</span>
                <span className="fd-name">{p.name}</span>
                <span className="fd-plus" aria-hidden="true">+</span>
              </button>
              <div className="fd-body">
                <div className="fd-info">
                  <span className="fd-cat">{p.category}</span>
                  <h3>{p.name}</h3>
                  <p>{p.subtitle}</p>
                  <ul>
                    {p.features.slice(0, 3).map((f) => (
                      <li key={f.title}>{f.title}</li>
                    ))}
                  </ul>
                  <div className="fd-actions">
                    <Link className="fd-main" href={`/products#${p.id}`}>
                      Explore <span aria-hidden="true">→</span>
                    </Link>
                    {p.website ? (
                      <a className="fd-alt" href={p.website} target="_blank" rel="noopener noreferrer">
                        Visit website ↗
                      </a>
                    ) : null}
                  </div>
                </div>
                <div className={`fd-shot ${phone ? "is-phone" : "is-web"}`}>
                  <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(max-width: 900px) 100vw, 440px" />
                </div>
              </div>
              {open ? <span className="fd-timer" onAnimationEnd={() => setActive((i + 1) % products.length)} /> : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
