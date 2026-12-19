"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { blogPosts } from "../data/site-content";
import { lookFor } from "./BlogExplorer";
import { art } from "./ServiceMosaic";

const count = blogPosts.length;

/** Home page: articles on a rotating 3D carousel. */
export function InsightsShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (step: number) => setActive((i) => (i + step + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  return (
    <div
      className={`fl${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="fl-stage">
        {blogPosts.map((post, i) => {
          // signed distance from the front card, wrapping around
          const offset = ((i - active + count + count / 2) % count) - count / 2;
          const distance = Math.abs(offset);
          const front = offset === 0;
          const look = lookFor(post);
          return (
            <article
              className={`fl-card ${look.tone}${front ? " is-front" : ""}${distance > 2 ? " is-away" : ""}`}
              key={post.slug}
              aria-hidden={!front}
              style={{ "--o": offset, "--a": distance, zIndex: 10 - Math.floor(distance) } as CSSProperties}
            >
              <span className="sm-art" aria-hidden="true">
                {art[look.art]}
              </span>
              <span className="fl-body">
                <span className="fl-meta">
                  <b>{post.category}</b>
                  <small>{post.date}</small>
                </span>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <Link className="fl-read" href={`/blog/${post.slug}`} tabIndex={front ? 0 : -1}>
                  Read article <span aria-hidden="true">→</span>
                </Link>
              </span>
              {front ? null : <button type="button" className="fl-pick" tabIndex={-1} aria-label={`Show ${post.title}`} onClick={() => setActive(i)} />}
            </article>
          );
        })}
      </div>

      <div className="fl-controls">
        <button type="button" className="fl-arrow" aria-label="Previous article" onClick={() => go(-1)}>
          ←
        </button>
        <div className="fl-dots">
          {blogPosts.map((post, i) => (
            <button type="button" key={post.slug} className={i === active ? "is-on" : ""} aria-label={`Article ${i + 1}: ${post.title}`} aria-pressed={i === active} onClick={() => setActive(i)}>
              {i === active ? <span onAnimationEnd={() => go(1)} /> : null}
            </button>
          ))}
        </div>
        <button type="button" className="fl-arrow" aria-label="Next article" onClick={() => go(1)}>
          →
        </button>
      </div>

      <p className="ed-all">
        <Link href="/blog">
          Browse all {count} articles <span aria-hidden="true">→</span>
        </Link>
      </p>
    </div>
  );
}
