/** One illustration per service, drawn in white on the card's coloured stage (320 x 180). */

// Class names: sc-move marches dashes, sc-float bobs, sc-blink fades, sc-spin turns.
const delay = (s: number) => ({ animationDelay: `${s}s` });

const neurons = [
  [70, 50], [70, 90], [70, 130],
  [130, 35], [130, 72], [130, 108], [130, 145],
  [250, 50], [250, 90], [250, 130],
];

export const serviceArt: Record<string, React.ReactNode> = {
  "ai-ml": (
    <>
      {neurons.slice(0, 3).flatMap(([x, y]) =>
        neurons.slice(3, 7).map(([x2, y2]) => <path className="sc-wire" d={`M${x} ${y}L${x2} ${y2}`} key={`${y}-${y2}`} />),
      )}
      {neurons.slice(3, 7).map(([x, y], i) => (
        <path className="sc-wire sc-move" d={`M${x} ${y}L190 90`} style={delay(i * -0.3)} key={y} />
      ))}
      {neurons.slice(7).map(([x, y], i) => (
        <path className="sc-wire sc-move" d={`M190 90L${x} ${y}`} style={delay(i * -0.4)} key={y} />
      ))}
      {neurons.map(([x, y], i) => (
        <circle className="sc-solid sc-blink" cx={x} cy={y} r="7" style={delay(i * -0.25)} key={`${x}-${y}`} />
      ))}
      <rect className="sc-solid" x="166" y="66" width="48" height="48" rx="14" />
      <text className="sc-ink" x="190" y="97" textAnchor="middle">AI</text>
    </>
  ),
  "custom-software": (
    <>
      <rect className="sc-solid" x="50" y="26" width="220" height="128" rx="12" />
      {[0, 1, 2].map((i) => (
        <circle className={`sc-dot d${i}`} cx={66 + i * 13} cy="41" r="4" key={i} />
      ))}
      {[
        [66, 60, 54, "a"], [126, 60, 80, "b"],
        [80, 76, 96, "c"], [182, 76, 40, "a"],
        [80, 92, 46, "b"], [132, 92, 104, "d"],
        [94, 108, 118, "a"],
        [80, 124, 70, "c"], [156, 124, 52, "b"],
        [66, 140, 44, "d"],
      ].map(([x, y, w, tone], i) => (
        <rect className={`sc-line t-${tone}`} x={x} y={y} width={w} height="7" rx="3.5" style={delay(i * 0.18)} key={i} />
      ))}
      <rect className="sc-caret sc-blink" x="116" y="137" width="4" height="13" />
    </>
  ),
  "web-apps": (
    <>
      <rect className="sc-solid" x="40" y="24" width="240" height="134" rx="12" />
      <rect className="sc-tint" x="52" y="34" width="216" height="14" rx="7" />
      <rect className="sc-accent" x="52" y="56" width="132" height="44" rx="8" />
      <rect className="sc-solid" x="62" y="66" width="70" height="7" rx="3.5" />
      <rect className="sc-solid" x="62" y="80" width="42" height="11" rx="5.5" />
      <rect className="sc-tint" x="192" y="56" width="76" height="44" rx="8" />
      {[18, 30, 22, 36].map((h, i) => (
        <rect className="sc-accent sc-bar" x={201 + i * 16} y={94 - h} width="10" height={h} rx="3" style={delay(i * -0.3)} key={i} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="sc-tint" x={52 + i * 74} y="108" width="68" height="40" rx="8" />
          <circle className="sc-accent" cx={66 + i * 74} cy="122" r="6" />
          <rect className="sc-accent" x={60 + i * 74} y="135" width="48" height="5" rx="2.5" opacity="0.4" />
        </g>
      ))}
      <path className="sc-cursor sc-float" d="M150 82l24 20-12 2 7 13-8 4-7-14-7 8z" />
    </>
  ),
  "mobile-apps": (
    <>
      {[
        [86, 24, 0],
        [164, 38, -1.6],
      ].map(([x, y, d]) => (
        <g className="sc-float" style={delay(d)} key={x}>
          <rect className="sc-solid" x={x} y={y} width="70" height="132" rx="14" />
          <rect className="sc-tint" x={x + 23} y={y + 7} width="24" height="6" rx="3" />
          <rect className="sc-accent" x={x + 9} y={y + 21} width="52" height="34" rx="8" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle className="sc-accent" cx={x + 16} cy={y + 68 + i * 18} r="6" />
              <rect className="sc-tint" x={x + 27} y={y + 64 + i * 18} width="34" height="8" rx="4" />
            </g>
          ))}
        </g>
      ))}
      <g className="sc-float" style={delay(-0.8)}>
        <circle className="sc-badge" cx="234" cy="44" r="15" />
        <path className="sc-check" d="M227 44l5 5 9-10" />
      </g>
    </>
  ),
  "ui-ux": (
    <>
      <rect className="sc-solid" x="44" y="28" width="164" height="124" rx="12" />
      <rect className="sc-tint" x="58" y="42" width="136" height="50" rx="8" />
      <path className="sc-curve sc-move" d="M66 80C96 30 134 108 186 54" />
      <rect className="sc-select" x="56" y="102" width="86" height="28" rx="4" />
      <rect className="sc-accent" x="62" y="108" width="74" height="16" rx="8" />
      {[[56, 102], [142, 102], [56, 130], [142, 130]].map(([x, y]) => (
        <rect className="sc-handle" x={x - 4} y={y - 4} width="8" height="8" key={`${x}-${y}`} />
      ))}
      {["a", "b", "c", "d"].map((tone, i) => (
        <circle className={`sc-swatch t-${tone} sc-float`} cx="246" cy={46 + i * 30} r="12" style={delay(i * -0.5)} key={tone} />
      ))}
      <path className="sc-cursor sc-float" d="M150 112l24 20-12 2 7 13-8 4-7-14-7 8z" />
    </>
  ),
  automation: (
    <>
      <path className="sc-wire sc-move" d="M92 56H160V90" />
      <path className="sc-wire sc-move" d="M160 90V126H228" />
      <path className="sc-wire sc-move" d="M92 126H160" />
      <path className="sc-wire sc-move" d="M160 56H228" />
      {[[44, 34], [44, 104], [228, 34], [228, 104]].map(([x, y], i) => (
        <g className="sc-float" style={delay(i * -0.7)} key={`${x}-${y}`}>
          <rect className="sc-solid" x={x} y={y} width="48" height="44" rx="11" />
          <path className="sc-mark" d={`M${x + 15} ${y + 22}l6 6 13-13`} />
        </g>
      ))}
      <circle className="sc-solid" cx="160" cy="90" r="31" />
      <g className="sc-spin">
        <circle className="sc-gear" cx="160" cy="90" r="16" />
        <circle className="sc-teeth" cx="160" cy="90" r="21" />
      </g>
    </>
  ),
  cloud: (
    <>
      <path className="sc-solid sc-float" d="M118 84a26 26 0 0 1 4-52 40 40 0 0 1 75-4 29 29 0 0 1 5 56z" />
      <path className="sc-mark" d="M160 70V44M149 54l11-11 11 11" />
      {[74, 160, 246].map((x, i) => (
        <g key={x}>
          <path className="sc-wire sc-move" d={`M160 86V104H${x}V118`} style={delay(i * -0.3)} />
          <rect className="sc-solid" x={x - 30} y="118" width="60" height="44" rx="9" />
          {[130, 142, 154].map((y, j) => (
            <g key={y}>
              <rect className="sc-tint" x={x - 20} y={y - 3} width="28" height="5" rx="2.5" />
              <circle className="sc-badge sc-blink" cx={x + 18} cy={y - 0.5} r="3" style={delay((i + j) * -0.35)} />
            </g>
          ))}
        </g>
      ))}
    </>
  ),
  maintenance: (
    <>
      <rect className="sc-glass" x="28" y="44" width="264" height="92" rx="14" />
      <path className="sc-wire" d="M40 92H104L116 66L132 120L146 80L156 92H280" />
      <path className="sc-pulse" d="M40 92H104L116 66L132 120L146 80L156 92H280" pathLength={100} />
      <g className="sc-float">
        <path className="sc-solid" d="M218 36l40 15v30c0 30-19 50-40 62-21-12-40-32-40-62V51z" />
        <path className="sc-mark" d="M200 87l13 13 25-27" />
      </g>
    </>
  ),
  "staff-augmentation": (
    <>
      {[[76, 46], [76, 134], [244, 46], [244, 134]].map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <path className="sc-wire sc-move" d={`M${x} ${y}L160 90`} style={delay(i * -0.3)} />
          <g className="sc-float" style={delay(i * -0.6)}>
            <circle className="sc-solid" cx={x} cy={y} r="24" />
            <circle className="sc-accent" cx={x} cy={y - 7} r="7" />
            <path className="sc-accent" d={`M${x - 13} ${y + 15}a13 11 0 0 1 26 0z`} />
          </g>
        </g>
      ))}
      <circle className="sc-badge" cx="160" cy="90" r="27" />
      <path className="sc-plus" d="M160 77v26M147 90h26" />
    </>
  ),
};
