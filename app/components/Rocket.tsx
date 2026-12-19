/** Decorative rocket (nose up). Flame animation comes from CSS via .rocket-flame. */
export function Rocket({ className = "" }: { className?: string }) {
  return (
    <svg className={`rocket ${className}`} viewBox="0 0 40 96" aria-hidden="true">
      <defs>
        <linearGradient id="rk-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9e4f7" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9c0e6" />
        </linearGradient>
        <linearGradient id="rk-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd54a" />
          <stop offset="0.6" stopColor="#ff8a00" />
          <stop offset="1" stopColor="#ff3d8b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="rocket-flame">
        <path d="M13 68 Q20 98 27 68 Z" fill="url(#rk-flame)" />
        <path d="M16.5 68 Q20 86 23.5 68 Z" fill="#fff7c2" />
      </g>
      <path d="M10 48 L1 70 L14 63 Z" fill="#ff3d8b" />
      <path d="M30 48 L39 70 L26 63 Z" fill="#ff3d8b" />
      <path d="M20 1 C31 14 32 36 30 66 H10 C8 36 9 14 20 1 Z" fill="url(#rk-body)" stroke="#1b0a4d" strokeWidth="1.2" />
      <path d="M20 1 C24 6 27 11 28 17 H12 C13 11 16 6 20 1 Z" fill="#ff3d8b" />
      <rect x="10" y="52" width="20" height="5" fill="#3d1066" opacity="0.85" />
      <circle cx="20" cy="33" r="6.5" fill="#38e1ff" stroke="#1b0a4d" strokeWidth="2" />
      <circle cx="18" cy="31" r="1.8" fill="#ffffff" opacity="0.85" />
      <rect x="14.5" y="66" width="11" height="4" rx="1.2" fill="#3d1066" />
    </svg>
  );
}
