"use client";

import { useEffect, useState } from "react";
import { processSteps } from "../data/site-content";

const phases = ["Plan", "Plan", "Design", "Build", "Verify", "Launch", "Support"];

/** Interactive stepper: pick a step, or let it advance by itself (pauses on hover and focus). */
export function ProcessTrack() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(false);
  const total = processSteps.length;

  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = (i: number) => setActive((i + total) % total);
  const step = processSteps[active];

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + total) % total;
    setActive(next);
    document.getElementById(`st-tab-${next}`)?.focus();
  };

  return (
    <div
      className={`st ${paused ? "is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="st-rail" role="tablist" aria-label="Delivery steps">
        <span className="st-line" aria-hidden="true">
          <span style={{ inlineSize: `${(active / (total - 1)) * 100}%` }} />
        </span>
        {processSteps.map((s, i) => (
          <button
            type="button"
            role="tab"
            id={`st-tab-${i}`}
            aria-selected={i === active}
            aria-controls="st-panel"
            tabIndex={i === active ? 0 : -1}
            className={`st-tab ${i === active ? "is-active" : ""} ${i < active ? "is-done" : ""}`}
            key={s.title}
            onClick={() => go(i)}
            onKeyDown={onKey}
          >
            <span className="st-dot">{i < active ? "✓" : i + 1}</span>
            <span className="st-name">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="st-panel" id="st-panel" role="tabpanel" aria-labelledby={`st-tab-${active}`}>
        <span className="st-big" aria-hidden="true" key={`n-${active}`}>
          {String(active + 1).padStart(2, "0")}
        </span>
        <div className="st-copy" key={`c-${active}`}>
          <span className="st-phase">{phases[active] ?? "Deliver"} phase</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
        <div className="st-nav">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous step">←</button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next step">→</button>
        </div>
        {auto && <span className="st-timer" aria-hidden="true" key={`t-${active}`} onAnimationEnd={() => go(active + 1)} />}
      </div>
    </div>
  );
}
