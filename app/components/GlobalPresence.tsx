import { offices } from "../data/site-content";

const pins = [
  { id: "ca", code: "CA", name: "Canada", note: "North America", x: 17, y: 34 },
  { id: "in", code: "IN", name: "India", note: "Rasipuram · Chennai", x: 56, y: 56, hub: true },
  { id: "sg", code: "SG", name: "Singapore", note: "APAC", x: 84, y: 69 },
];

// Drawn in a 1000 x 320 box; the ends match the pin percentages above.
const routes = ["M560 179 C 460 30, 280 10, 170 109", "M560 179 C 650 110, 780 130, 840 221"];

export function GlobalPresence() {
  return (
    <>
      <div className="gp-map" aria-hidden="true">
        <svg viewBox="0 0 1000 320" preserveAspectRatio="none" fill="none">
          {routes.map((d) => (
            <g key={d}>
              <path className="gp-route" d={d} />
              <path className="gp-comet" d={d} pathLength={100} />
            </g>
          ))}
        </svg>
        {pins.map((p) => (
          <span className={`gp-pin${p.hub ? " is-hub" : ""}`} key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <b>{p.code}</b>
            <strong>{p.name}</strong>
            <small>{p.note}</small>
          </span>
        ))}
      </div>

      <ul className="gp-offices">
        {offices.map((o) => {
          const [country, kind] = o.region.split(" · ");
          return (
            <li key={o.region}>
              <span className="gp-kind">{kind}</span>
              <h3>{country}</h3>
              <p className="gp-role">{o.role}</p>
              {o.address && <p className="gp-address">{o.address}</p>}
              <div className="gp-links">
                <a href={o.phoneHref}>{o.phone}</a>
                <a href={`mailto:${o.email}`}>{o.email}</a>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
