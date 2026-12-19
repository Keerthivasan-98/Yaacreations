"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "../data/site-content";
import { ServiceIcon } from "./Icons";
import { serviceArt } from "./ServiceArt";

const groups = [
  { id: "all", label: "All services", ids: null as string[] | null },
  { id: "build", label: "Build", ids: ["ai-ml", "custom-software", "web-apps", "mobile-apps"] },
  { id: "design", label: "Design & automate", ids: ["ui-ux", "automation"] },
  { id: "scale", label: "Run & scale", ids: ["cloud", "maintenance", "staff-augmentation"] },
];

export function ServicesExplorer() {
  const [group, setGroup] = useState("all");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = groups.find((g) => g.id === group)!;
  const list = services.filter((s) => !current.ids || current.ids.includes(s.id));
  const shown = list[active] ?? list[0];
  const strip = useRef<HTMLUListElement>(null);

  // On phones the list is a sideways strip: keep the selected service in view.
  useEffect(() => {
    const ul = strip.current;
    const item = ul?.querySelector<HTMLElement>(".is-on")?.parentElement;
    if (!ul || !item || ul.scrollWidth <= ul.clientWidth) return;
    const offset = item.getBoundingClientRect().left - ul.getBoundingClientRect().left;
    ul.scrollTo({ left: ul.scrollLeft + offset - (ul.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [shown.id]);

  return (
    <div className="svx">
      <div className="svx-filters" role="tablist" aria-label="Service groups">
        {groups.map((g) => {
          const count = g.ids ? g.ids.length : services.length;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={g.id === group}
              className={`svx-filter ${g.id === group ? "is-active" : ""}`}
              key={g.id}
              onClick={() => {
                setGroup(g.id);
                setActive(0);
              }}
            >
              {g.label} <em>{count}</em>
            </button>
          );
        })}
      </div>

      <div
        className={`se ${paused ? "is-paused" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <ul className="se-list" key={group} ref={strip}>
          {list.map((s, i) => (
            <li key={s.id} style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={`/services/${s.id}`}
                className={s.id === shown.id ? "is-on" : ""}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={(e) => {
                  // Touch screens have no hover: the first tap previews, the second opens.
                  if (s.id !== shown.id && window.matchMedia("(hover: none)").matches) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <span className="se-ico" aria-hidden="true">
                  <ServiceIcon id={s.id} />
                </span>
                <span className="se-name">
                  <b>{s.title}</b>
                  <small>{s.category}</small>
                </span>
                <span className="se-arrow" aria-hidden="true">→</span>
                {s.id === shown.id && (
                  <span className="se-timer" aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % list.length)} />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <article className="se-panel" key={shown.id}>
          <Link className="se-stage" href={`/services/${shown.id}`} tabIndex={-1} aria-hidden="true">
            <svg viewBox="0 0 320 180">{serviceArt[shown.id]}</svg>
          </Link>
          <p className="se-cat">
            {shown.category} <span>{shown.no}</span>
          </p>
          <h3>{shown.title}</h3>
          <p className="se-sum">{shown.summary}</p>
          <ul className="se-points">
            {shown.highlights.slice(0, 3).map((h, i) => (
              <li key={h} style={{ "--i": i } as React.CSSProperties}>{h}</li>
            ))}
          </ul>
          <Link className="se-go" href={`/services/${shown.id}`}>
            Explore service <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>
    </div>
  );
}
