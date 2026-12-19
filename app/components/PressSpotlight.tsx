"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pressArticles, pressFigures } from "../data/site-content";

/** Company photos shown on the home page, matched to the press stories by position. */
const photos = [
  { src: "/images/gallery/yaaconnect-event.webp", alt: "Members of the Yaa Creations team on stage presenting a Yaa Connect sign at an event", caption: "Yaa Connect on stage", focus: "50% 50%" },
  { src: "/images/gallery/festive-day.webp", alt: "Colleagues in festive sarees on the office rooftop", caption: "Festive day on the rooftop", focus: "50% 60%" },
  { src: "/images/gallery/team-selfie.webp", alt: "A selfie of the Yaa Creations team at the office", caption: "One big team selfie", focus: "50% 40%" },
];

/** Home page: the press coverage as one "cover story" panel. */
export function PressSpotlight() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const story = pressArticles[active];

  return (
    <div
      className={`cv${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="cv-hero">
        <div className="cv-copy">
          <p className="cv-kicker">As featured in</p>
          <h2 id="press-title">
            In the <span>press.</span>
          </h2>

          <div className="cv-story" key={story.href}>
            <span className="cv-source">
              {story.outlet} <small>{story.date}</small>
            </span>
            <h3>
              {story.title.split(" ").map((word, i) => (
                <span key={i} style={{ "--w": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </h3>
            <p>{story.text}</p>
          </div>

          <div className="cv-actions">
            <a className="cv-read" href={story.href} target="_blank" rel="noopener noreferrer">
              Read the story <span aria-hidden="true">↗</span>
            </a>
            <Link className="cv-more" href="/achievements">
              All achievements →
            </Link>
          </div>
        </div>

        <div className="cv-media">
          {photos.map((photo, i) => (
            <div className={`cv-photo${i === active ? " is-on" : ""}`} key={photo.src} aria-hidden={i !== active}>
              <Image src={photo.src} alt={photo.alt} fill priority={i === 0} sizes="(max-width: 900px) 100vw, 700px" style={{ objectPosition: photo.focus }} />
            </div>
          ))}
          <span className="cv-caption">{photos[active].caption}</span>
        </div>
      </div>

      <div className="cv-tabs">
        {pressArticles.map((a, i) => (
          <button type="button" className={`cv-tab${i === active ? " is-on" : ""}`} aria-pressed={i === active} key={a.href} onClick={() => setActive(i)}>
            {a.outlet}
            {i === active ? <span className="cv-timer" onAnimationEnd={() => setActive((i + 1) % pressArticles.length)} /> : null}
          </button>
        ))}
      </div>

      <dl className="cv-figures">
        {pressFigures.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
