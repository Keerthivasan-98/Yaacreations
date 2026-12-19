"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { techCategories } from "../data/site-content";

const mark: Record<string, [string, string]> = {
  React: ["Re", "#0891b2"],
  Angular: ["Ng", "#dd0031"],
  ".NET": [".N", "#512bd4"],
  "Node.js": ["No", "#3c873a"],
  "React Native": ["RN", "#0e7490"],
  Flutter: ["Fl", "#0284c7"],
  AWS: ["Aw", "#d97706"],
  Azure: ["Az", "#0078d4"],
  "Google Cloud": ["Gc", "#ea4335"],
  PostgreSQL: ["Pg", "#336791"],
  MongoDB: ["Mo", "#0f8a46"],
  MySQL: ["My", "#00758f"],
  Python: ["Py", "#3776ab"],
  Java: ["Jv", "#e76f00"],
  "C#": ["C#", "#7c3aed"],
  JavaScript: ["Js", "#a16207"],
  PHP: ["Ph", "#6366a0"],
};
const markOf = (name: string) => mark[name] ?? [name.slice(0, 2), "#7c3aed"];

/** Inner to outer ring; radius is a percentage of the orbit's width. */
const rings = [
  { radius: 20, names: ["React", "Angular", ".NET", "Node.js"] },
  { radius: 32.5, names: ["React Native", "Flutter", "AWS", "Azure", "Google Cloud", "PostgreSQL"] },
  { radius: 45.5, names: ["MongoDB", "MySQL", "Python", "Java", "C#", "JavaScript", "PHP"] },
];
const at = (value: number) => `${value.toFixed(3)}%`;

/** About page: the stack orbiting a core, with a spotlight panel. */
export function TechOrbit() {
  const [activeId, setActiveId] = useState(techCategories[0].id);
  const [picked, setPicked] = useState(techCategories[0].items[0].name);
  const [paused, setPaused] = useState(false);
  const active = techCategories.find((c) => c.id === activeId) ?? techCategories[0];
  const names = active.items.map((i) => i.name);
  const item = active.items.find((i) => i.name === picked) ?? active.items[0];
  const [symbol, color] = markOf(item.name);
  const next = () => setPicked(names[(names.indexOf(item.name) + 1) % names.length]);

  return (
    <div
      className={`or${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="or-side">
        <div className="or-cats" role="group" aria-label="Technology category">
          {techCategories.map((c) => (
            <button type="button" key={c.id} aria-pressed={c.id === activeId} onClick={() => { setActiveId(c.id); setPicked(c.items[0].name); }}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="or-card" style={{ "--c": color } as CSSProperties}>
          <span className="or-symbol" key={item.name} aria-hidden="true">{symbol}</span>
          <div key={`${item.name}-text`}>
            <h3>{item.name}</h3>
            <p>{item.note}</p>
          </div>
          <span className="or-timer" key={`${activeId}-${item.name}`} onAnimationEnd={next} />
        </div>

        <ul className="or-names">
          {names.map((name) => (
            <li key={name}>
              <button type="button" aria-pressed={name === item.name} style={{ "--c": markOf(name)[1] } as CSSProperties} onClick={() => setPicked(name)}>
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="or-space" aria-hidden="true">
        <div className="or-orbit">
          <span className="or-core">
            <b>{active.items.length}</b>
            <small>{active.id === "all" ? "technologies" : active.label}</small>
          </span>
          {rings.map((ring, r) => (
            <div className={`or-ring or-ring-${r + 1}`} key={ring.radius}>
              <span className="or-track" style={{ inset: at(50 - ring.radius) }} />
              {ring.names.map((name, i) => {
                const angle = (i / ring.names.length) * Math.PI * 2 + r * 0.6;
                const [s, c] = markOf(name);
                const state = name === item.name ? " is-on" : names.includes(name) ? "" : " is-dim";
                return (
                  <span
                    className={`or-planet${state}`}
                    key={name}
                    style={{ left: at(50 + Math.cos(angle) * ring.radius), top: at(50 + Math.sin(angle) * ring.radius), "--c": c } as CSSProperties}
                    onMouseEnter={() => names.includes(name) && setPicked(name)}
                  >
                    <span>
                      {s}
                      <em>{name}</em>
                    </span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
