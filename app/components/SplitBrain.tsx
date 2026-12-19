/** About banner: a brain seen from above, half circuit board and half flowing colour. */

// One half of the brain; the other is its mirror image.
const half =
  "M196 44C180 28 146 28 130 44C104 38 76 58 74 82C50 92 38 122 48 144C28 164 26 200 44 218C28 242 34 282 58 296C52 326 72 358 102 362C108 390 146 404 166 390C178 402 192 398 196 386Z";

const traces: [string, number, number][] = [
  ["M196 74H164L146 58H128", 128, 58],
  ["M196 102H150L134 90H98", 98, 90],
  ["M196 128H170L148 150H80", 80, 150],
  ["M196 156H128L106 134H70", 70, 134],
  ["M196 188H150L132 206H60", 60, 206],
  ["M196 214H176L156 234H104L88 250H54", 54, 250],
  ["M196 250H142L122 270H70", 70, 270],
  ["M196 278H168L148 298H108L92 314H74", 74, 314],
  ["M196 308H152L128 332H98", 98, 332],
  ["M196 336H172L152 356H120", 120, 356],
  ["M196 364H180L166 378H142", 142, 378],
  ["M164 74V88L150 102", 150, 102],
  ["M128 156V176H96", 96, 176],
  ["M142 250V236", 142, 236],
];

const folds = [
  "M182 58C152 52 150 90 124 78S96 62 88 88",
  "M188 100C160 108 176 134 146 130S110 98 90 118S58 118 62 142",
  "M180 164C150 148 146 186 120 172S82 148 68 172S42 178 52 200",
  "M186 204C164 228 142 194 122 218S94 242 72 224S46 236 50 258",
  "M182 252C154 238 160 280 132 270S100 248 84 272S56 276 62 290",
  "M186 298C158 310 166 332 136 322S106 294 92 320S76 340 92 348",
  "M184 342C166 332 150 372 130 356S106 350 112 372",
];

const roles = ["Engineers", "Designers", "Cloud architects", "QA specialists", "Business analysts"];

export function SplitBrain() {
  return (
    <div className="hv hv-split">
      <svg viewBox="0 0 400 440" fill="none">
        <defs>
          <linearGradient id="sb-warm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd23f" />
            <stop offset="0.5" stopColor="#f84080" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        <g className="sb-circuit">
          <path className="sb-shell" d={half} />
          {traces.map(([d, x, y], i) => (
            <g key={d}>
              <path className="sb-trace" d={d} />
              <path className="sb-pulse" d={d} pathLength={100} style={{ animationDelay: `${((i * 7) % 11) / 4}s` }} />
              <circle className="sb-pad" cx={x} cy={y} r="5" style={{ animationDelay: `${((i * 5) % 13) / 5}s` }} />
            </g>
          ))}
          <rect className="sb-chip" x="106" y="194" width="24" height="24" rx="5" />
          <rect className="sb-chip" x="132" y="112" width="18" height="18" rx="4" />
        </g>

        <g transform="translate(400 0) scale(-1 1)">
          <path className="sb-shell is-warm" d={half} />
          {folds.map((d, i) => (
            <g key={d}>
              <path className="sb-fold" d={d} />
              <path className="sb-flow" d={d} pathLength={100} style={{ animationDelay: `${i * 0.5}s` }} />
            </g>
          ))}
        </g>

        <path className="sb-spine" d="M200 46V388" />
      </svg>
      {roles.map((role, i) => (
        <span className="sb-role" style={{ "--i": i } as React.CSSProperties} key={role}>
          {role}
        </span>
      ))}
    </div>
  );
}
