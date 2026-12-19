"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { industries } from "../data/site-content";
import { IndustryIcon } from "./Icons";

const bars = (count: number) =>
  Array.from({ length: count }, (_, i) => <i key={i} style={{ "--n": i } as React.CSSProperties} />);

/** One small scene and the three things named in each sector's description, in the order of `industries`. */
const scenes: { points: string[]; art: ReactNode }[] = [
  {
    points: ["Clinical platforms", "Appointment engines", "Digital patient journeys"],
    art: (
      <svg className="iw-pulse" viewBox="0 0 200 60" preserveAspectRatio="none">
        <path pathLength={100} d="M0 32H52L62 14L76 50L88 22L96 32H132L142 8L154 46L162 32H200" />
      </svg>
    ),
  },
  { points: ["Secure transactions", "Portfolio tools", "Automated reporting"], art: <span className="iw-bars">{bars(7)}</span> },
  { points: ["Omnichannel storefronts", "Inventory sync", "Personalized shopping"], art: <span className="iw-shop">{bars(3)}</span> },
  { points: ["Interactive LMS", "Student workflows", "Digital classrooms"], art: <span className="iw-learn">{bars(3)}</span> },
  {
    points: ["Dispatch dashboards", "Route visibility", "Real-time alerts"],
    art: (
      <span className="iw-route">
        <i />
        <i />
        <i />
        <b />
      </span>
    ),
  },
  { points: ["Reservation flows", "Property operations", "Guest touchpoints"], art: <span className="iw-calendar">{bars(21)}</span> },
  { points: ["Search portals", "CRM pipelines", "Interactive showcases"], art: <span className="iw-homes">{bars(3)}</span> },
];

/** About page: pick a sector along the top, see it on the stage below. */
export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = industries[active];
  const scene = scenes[active % scenes.length];

  return (
    <div
      className={`iw${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="iw-tabs">
        {industries.map((industry, i) => (
          <button type="button" key={industry.name} className={i === active ? "is-on" : undefined} aria-pressed={i === active} onClick={() => setActive(i)}>
            <span aria-hidden="true">
              <IndustryIcon name={industry.name} />
            </span>
            {industry.name}
            {i === active ? <span className="iw-timer" onAnimationEnd={() => setActive((i + 1) % industries.length)} /> : null}
          </button>
        ))}
      </div>

      <div className="iw-stage" key={item.name}>
        <div className="iw-copy">
          <span className="iw-focus">{item.focus}</span>
          <h3>{item.name}</h3>
          <p>{item.detail}</p>
          <Link href="/contact">
            Discuss your project <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="iw-screen" aria-hidden="true">
          <div className="iw-bar">
            <i />
            <i />
            <i />
            <span>{item.focus}</span>
          </div>
          <div className="iw-art">{scene.art}</div>
          <ul>
            {scene.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
