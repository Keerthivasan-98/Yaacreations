/** Decorative SVG gear. Spin direction/speed come from CSS via the className. */
export function Gear({ teeth = 12, className = "" }: { teeth?: number; className?: string }) {
  const cx = 100;
  const cy = 100;
  const rOut = 92;
  const rIn = 74;
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [a - step * 0.28, rIn],
      [a - step * 0.16, rOut],
      [a + step * 0.16, rOut],
      [a + step * 0.28, rIn],
    ].map(([ang, r]) => `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`);
    d += `${i === 0 ? "M" : "L"}${pts[0]} L${pts[1]} L${pts[2]} L${pts[3]} `;
  }
  d += "Z";
  return (
    <svg className={`gear ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path d={d} fillRule="evenodd" />
      <circle cx={cx} cy={cy} r="26" className="gear-hole" />
      <circle cx={cx} cy={cy} r="48" className="gear-ring" />
    </svg>
  );
}
