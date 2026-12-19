"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteMeta } from "../data/site-content";

const TIPS = [
  "Need a custom AI solution?",
  "Ask me about our AI HRMS.",
  "Free consultation — click me!",
  "Building a healthcare platform?",
];

const LINKS = [
  { href: "/services", label: "Explore services" },
  { href: "/products", label: "View products" },
  { href: "/contact", label: "Get a free consultation" },
];

/** Floating helper bot: eyes track the cursor, blinks, speech-bubble tips, quick-link panel. */
export function RoboAssistant() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(-1);
  const eyesRef = useRef<SVGGElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // eye tracking
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const btn = btnRef.current;
      const eyes = eyesRef.current;
      if (!btn || !eyes) return;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d / 160, 1) * 3.2;
      eyes.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // rotating speech-bubble tips while closed
  useEffect(() => {
    if (open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTip(-1);
      return;
    }
    let i = 0;
    let hide: ReturnType<typeof setTimeout>;
    const show = () => {
      setTip(i % TIPS.length);
      i++;
      hide = setTimeout(() => setTip(-1), 3800);
    };
    const first = setTimeout(show, 3500);
    const loop = setInterval(show, 11000);
    return () => {
      clearTimeout(first);
      clearTimeout(hide);
      clearInterval(loop);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`robo ${open ? "is-open" : ""}`}>
      {open && (
        <div className="robo-panel" role="dialog" aria-label="YAA-BOT assistant">
          <div className="robo-panel-head">
            <span className="robo-status" aria-hidden="true" />
            <strong>YAA-BOT</strong>
            <span className="robo-online">online</span>
          </div>
          <p>Hi! I can point you in the right direction. What would you like to do?</p>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
            <li>
              <a href={siteMeta.primaryPhoneHref}>
                Call {siteMeta.primaryPhone} <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      )}

      {!open && tip >= 0 && (
        <div className="robo-bubble" aria-hidden="true">
          {TIPS[tip]}
        </div>
      )}

      <button
        ref={btnRef}
        type="button"
        className="robo-btn"
        aria-label={open ? "Close assistant" : "Open YAA-BOT assistant"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
          <defs>
            <linearGradient id="robo-head" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4a1a86" />
              <stop offset="1" stopColor="#1b0a4d" />
            </linearGradient>
          </defs>
          <line x1="32" y1="7" x2="32" y2="15" stroke="#ffd54a" strokeWidth="2" strokeLinecap="round" />
          <circle className="robo-ant" cx="32" cy="6" r="3.2" fill="#ff3d8b" />
          <rect x="6" y="26" width="5" height="12" rx="2.5" fill="#ffd54a" />
          <rect x="53" y="26" width="5" height="12" rx="2.5" fill="#ffd54a" />
          <rect x="11" y="15" width="42" height="36" rx="11" fill="url(#robo-head)" stroke="#ffd54a" strokeWidth="1.6" />
          <rect x="16" y="21" width="32" height="20" rx="7" fill="#08001e" />
          <g ref={eyesRef} className="robo-eyes">
            <ellipse className="robo-eye" cx="26" cy="31" rx="4" ry="4.4" fill="#38e1ff" />
            <ellipse className="robo-eye" cx="38" cy="31" rx="4" ry="4.4" fill="#38e1ff" />
          </g>
          <g className="robo-mouth" fill="#ffd54a">
            <rect x="24" y="44" width="3" height="4" rx="1" />
            <rect x="30.5" y="44" width="3" height="4" rx="1" />
            <rect x="37" y="44" width="3" height="4" rx="1" />
          </g>
        </svg>
      </button>
    </div>
  );
}
