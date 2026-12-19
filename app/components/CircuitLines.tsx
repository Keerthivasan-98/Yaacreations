const PATHS = [
  "M0 60 H180 L220 100 H420 L450 70 H700",
  "M1200 90 H980 L940 130 H760",
  "M0 210 H120 L160 250 H360 L390 220 H560 L600 260 H820",
  "M1200 240 H1040 L1000 200 H860",
  "M300 400 V330 L340 300 H520",
  "M900 400 V320 L860 290 H700",
];

const NODES: [number, number][] = [[700, 70], [760, 130], [820, 260], [860, 200], [520, 300], [700, 290]];

/** Decorative circuit-board traces with light pulses running along them. */
export function CircuitLines() {
  return (
    <svg className="circuit" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {PATHS.map((d) => (
        <path key={`b-${d}`} d={d} className="circuit-base" />
      ))}
      {PATHS.map((d, i) => (
        <path key={`p-${d}`} d={d} className="circuit-pulse" style={{ animationDelay: `${-i * 1.3}s` }} />
      ))}
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" className="circuit-node" style={{ animationDelay: `${-i * 0.6}s` }} />
      ))}
    </svg>
  );
}
