"use client";

import { useState } from "react";
import { techCategories } from "../data/site-content";

const MONO: Record<string, { t: string; c: string }> = {
  React: { t: "Re", c: "#0ea5c4" },
  Angular: { t: "Ng", c: "#dd0031" },
  ".NET": { t: ".N", c: "#512bd4" },
  "Node.js": { t: "No", c: "#3c873a" },
  "React Native": { t: "RN", c: "#0891b2" },
  Flutter: { t: "Fl", c: "#0284c7" },
  AWS: { t: "AWS", c: "#e88a00" },
  Azure: { t: "Az", c: "#0078d4" },
  "Google Cloud": { t: "GC", c: "#ea4335" },
  PostgreSQL: { t: "Pg", c: "#336791" },
  MongoDB: { t: "Mo", c: "#13aa52" },
  MySQL: { t: "My", c: "#00758f" },
  Python: { t: "Py", c: "#3776ab" },
  Java: { t: "Jv", c: "#e76f00" },
  "C#": { t: "C#", c: "#7c3aed" },
  JavaScript: { t: "JS", c: "#c99a00" },
  PHP: { t: "PHP", c: "#777bb4" },
};

const ACCENT: Record<string, string> = {
  all: "#f84080",
  frameworks: "#2563eb",
  cloud: "#0d9488",
  mobile: "#7c3aed",
  databases: "#e88a00",
  languages: "#d9166a",
};

const BLURB: Record<string, string> = {
  all: "Everything we build with, across web, mobile, cloud, data and AI.",
  frameworks: "Interactive web UIs, enterprise apps and scalable backend services.",
  cloud: "Elastic, secure infrastructure for compute, storage, data and AI workloads.",
  mobile: "One codebase delivering polished iOS and Android experiences.",
  databases: "Reliable storage for transactions, documents and analytics.",
  languages: "From AI/ML models to mission-critical enterprise platforms.",
};

function Mono({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const m = MONO[name] ?? { t: name.slice(0, 2), c: "#6a2c80" };
  return (
    <span
      className={`tx-mono is-${size}`}
      style={{ ["--c" as string]: m.c }}
      aria-hidden="true"
    >
      {m.t}
    </span>
  );
}

export function TechStackTabs() {
  const [activeId, setActiveId] = useState(techCategories[0].id);
  const [paused, setPaused] = useState(false);
  const active = techCategories.find((c) => c.id === activeId) ?? techCategories[0];
  const all = techCategories[0].items;
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  const accent = ACCENT[active.id] ?? ACCENT.all;

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = techCategories.length - 1;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    const target = techCategories[next];
    setActiveId(target.id);
    document.getElementById(`tx-tab-${target.id}`)?.focus();
  };

  return (
    <div className="tx">
      {/* Ticker */}
      <div className="tx-ticker">
        <div className="tx-ticker-head">
          <span className="tx-ticker-label">
            <i aria-hidden="true" /> Core engineering ecosystem
          </span>
          <button type="button" className="tx-pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "▶ Play" : "❚❚ Pause"}
          </button>
        </div>
        {rows.map((row, r) => (
          <div className={`tx-row ${r === 1 ? "is-reverse" : ""} ${paused ? "is-paused" : ""}`} key={r} aria-hidden={r === 1 ? true : undefined}>
            <div className="tx-row-track">
              {[0, 1].map((dup) => (
                <ul className="tx-row-group" key={dup} aria-hidden={dup === 1 ? true : undefined}>
                  {row.map((item) => (
                    <li className="tx-chip" key={`${dup}-${item.name}`}>
                      <Mono name={item.name} size="sm" />
                      <strong>{item.name}</strong>
                      <span>{item.note}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Explorer */}
      <div className="tx-layout" style={{ ["--accent" as string]: accent }}>
        <div className="tx-tabs" role="tablist" aria-label="Technology categories" aria-orientation="vertical">
          {techCategories.map((cat, idx) => {
            const selected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                id={`tx-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`tx-panel-${cat.id}`}
                tabIndex={selected ? 0 : -1}
                className={`tx-tab ${selected ? "is-active" : ""}`}
                style={{ ["--tab" as string]: ACCENT[cat.id] ?? ACCENT.all }}
                onClick={() => setActiveId(cat.id)}
                onKeyDown={(e) => onKeyDown(e, idx)}
              >
                <i aria-hidden="true" />
                <span>{cat.label}</span>
                <b>{cat.items.length}</b>
              </button>
            );
          })}
        </div>

        <div id={`tx-panel-${active.id}`} role="tabpanel" aria-labelledby={`tx-tab-${active.id}`} className="tx-panel">
          <div className="tx-panel-head">
            <h3>{active.label}</h3>
            <p>{BLURB[active.id]}</p>
          </div>
          <ul className="tx-grid" key={active.id}>
            {active.items.map((item, i) => {
              const m = MONO[item.name];
              return (
                <li
                  className="tx-card"
                  key={`${active.id}-${item.name}`}
                  style={{ ["--c" as string]: m?.c ?? accent, ["--i" as string]: i }}
                >
                  <Mono name={item.name} />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.note}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
