import type { ReactNode } from "react";
import Link from "next/link";
import { services } from "../data/site-content";
import { ServiceIcon } from "./Icons";

const bars = (count: number) => Array.from({ length: count }, (_, i) => <i key={i} />);

/** Small decorative animation for each service, drawn entirely in CSS. */
export const art: Record<string, ReactNode> = {
  "ai-ml": (
    <span className="sa sa-ai">
      <span className="sa-ring">{bars(3)}</span>
      <span className="sa-ring">{bars(4)}</span>
      <b>AI</b>
    </span>
  ),
  "custom-software": <span className="sa sa-code">{bars(5)}</span>,
  "web-apps": (
    <span className="sa sa-web">
      <span>{bars(3)}</span>
      <em />
      <em />
      <em />
    </span>
  ),
  "mobile-apps": (
    <span className="sa sa-mobile">
      <span>{bars(3)}</span>
      <span>{bars(3)}</span>
    </span>
  ),
  "ui-ux": <span className="sa sa-ui">{bars(4)}</span>,
  automation: <span className="sa sa-flow">{bars(3)}</span>,
  cloud: (
    <span className="sa sa-cloud">
      <span />
      {bars(3)}
    </span>
  ),
  maintenance: (
    <span className="sa sa-pulse">
      <svg viewBox="0 0 200 60" preserveAspectRatio="none">
        <path pathLength={100} d="M0 32H52L62 14L76 50L88 22L96 32H132L142 8L154 46L162 32H200" />
      </svg>
    </span>
  ),
  "staff-augmentation": <span className="sa sa-team">{bars(5)}</span>,
};

/** Home page: bento of services with a featured AI tile. */
export function ServiceMosaic() {
  return (
    <div className="sm-grid">
      {services.map((s) => (
        <Link className={`sm-tile sm-${s.id}`} href={`/services/${s.id}`} key={s.id}>
          <span className="sm-art" aria-hidden="true">
            {art[s.id]}
          </span>
          <span className="sm-body">
            <span className="sm-top">
              <span className="sm-icon">
                <ServiceIcon id={s.id} />
              </span>
              <span className="sm-cat">{s.category}</span>
            </span>
            <h3>{s.title}</h3>
            <span className="sm-sum">{s.summary}</span>
            <span className="sm-chips">
              {s.highlights.slice(0, s.id === "ai-ml" ? 4 : 3).map((h) => (
                <span key={h}>{h}</span>
              ))}
            </span>
          </span>
          <span className="sm-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}
