export function GlobalNetworkVisual() {
  return (
    <div className="network-card reveal-card">
      <div className="network-head">
        <span className="network-badge">GLOBAL DELIVERY FOOTPRINT</span>
        <span className="network-year">EST. 2019</span>
      </div>

      <div className="network-canvas" aria-hidden="true">
        <svg viewBox="0 0 460 190" fill="none" className="network-svg">
          <defs>
            <linearGradient id="arc-warm" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff77a8" />
              <stop offset="50%" stopColor="#f84080" />
              <stop offset="100%" stopColor="#ff9000" />
            </linearGradient>
          </defs>

          <path d="M20 45H440M20 95H440M20 145H440" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 5" />

          <path
            d="M84 64 Q 170 10, 255 112"
            stroke="url(#arc-warm)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="network-arc"
          />
          <path
            d="M255 112 Q 325 78, 386 132"
            stroke="url(#arc-warm)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="network-arc is-delayed"
          />

          <circle cx="84" cy="64" r="11" fill="rgba(248,64,128,0.22)" />
          <circle cx="84" cy="64" r="5" fill="#ff77a8" />
          <text x="84" y="42" textAnchor="middle" fill="#f8f6fc" fontSize="11" fontWeight="700">
            Canada
          </text>
          <text x="84" y="88" textAnchor="middle" fill="#c8c2de" fontSize="9">
            North America Sales
          </text>

          <circle cx="255" cy="112" r="17" fill="rgba(255,144,0,0.24)" />
          <circle cx="255" cy="112" r="7" fill="#ff9000" />
          <text x="255" y="144" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
            India Engineering Hub
          </text>
          <text x="255" y="158" textAnchor="middle" fill="#ffb042" fontSize="9.5">
            Chennai · Rasipuram
          </text>

          <circle cx="386" cy="132" r="11" fill="rgba(248,64,128,0.22)" />
          <circle cx="386" cy="132" r="5" fill="#ff77a8" />
          <text x="386" y="110" textAnchor="middle" fill="#f8f6fc" fontSize="11" fontWeight="700">
            Singapore
          </text>
          <text x="386" y="156" textAnchor="middle" fill="#c8c2de" fontSize="9">
            APAC Sales
          </text>
        </svg>
      </div>

      <div className="network-footer">
        <div>
          <strong>3 Countries</strong>
          <span>Coordinated timezone coverage</span>
        </div>
        <div>
          <strong>6 Core Disciplines</strong>
          <span>Engineering · Design · Cloud · QA</span>
        </div>
      </div>
    </div>
  );
}
