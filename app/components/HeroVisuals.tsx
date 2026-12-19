import Link from "next/link";
import { products, services } from "../data/site-content";
import { ServiceIcon } from "./Icons";
import { SplitBrain } from "./SplitBrain";

/** Decorative banner animations for the inner pages. */

export function BrainVisual() {
  return <SplitBrain />;
}

const shortNames: Record<string, string> = {
  "ai-ml": "AI / ML",
  "custom-software": "Custom software",
  "web-apps": "Web apps",
  "mobile-apps": "Mobile apps",
  "ui-ux": "UI / UX",
  automation: "Automation",
  cloud: "Cloud",
  maintenance: "Support",
  "staff-augmentation": "Talent",
};

/** An AI core wired to the nine services; each link lights up in turn. */
export function CoreVisual() {
  // Spots on a circle, in percent of the square stage, starting at the top.
  const spots = services.map((_, i) => {
    const a = (i / services.length) * Math.PI * 2 - Math.PI / 2;
    return { x: +(50 + 39 * Math.cos(a)).toFixed(2), y: +(50 + 39 * Math.sin(a)).toFixed(2) };
  });
  return (
    <div className="hv hvh">
      <svg viewBox="0 0 100 100" fill="none">
        <circle className="hvh-orbit" cx="50" cy="50" r="39" />
        <circle className="hvh-orbit is-inner" cx="50" cy="50" r="21" />
        {spots.map(({ x, y }, i) => (
          <g key={services[i].id} style={{ "--i": i } as React.CSSProperties}>
            <path className="hvh-spoke" d={`M50 50L${x} ${y}`} />
            <path className="hvh-pulse" d={`M50 50L${x} ${y}`} pathLength={100} />
          </g>
        ))}
      </svg>
      <span className="hvh-core">
        <b>AI</b>
        <small>at the core</small>
      </span>
      {services.map((s, i) => (
        <Link
          className="hvh-node"
          href={`/services/${s.id}`}
          tabIndex={-1}
          key={s.id}
          style={{ "--i": i, insetInlineStart: `${spots[i].x}%`, insetBlockStart: `${spots[i].y}%` } as React.CSSProperties}
        >
          <i>
            <ServiceIcon id={s.id} />
          </i>
          <span>{shortNames[s.id] ?? s.title}</span>
        </Link>
      ))}
    </div>
  );
}

/** A turning cube with the product names orbiting it. */
export function CubeVisual() {
  return (
    <div className="hv hv-cubes">
      <span className="hv-halo" />
      <span className="hv-cube">
        {["AI", "HR", "</>", "24/7", "QR", "App"].map((face) => (
          <i key={face}>{face}</i>
        ))}
      </span>
      <span className="hv-names">
        {products.map((p, i) => (
          <span key={p.id} style={{ "--a": `${(360 / products.length) * i}deg` } as React.CSSProperties}>
            <b>{p.name}</b>
          </span>
        ))}
      </span>
    </div>
  );
}
