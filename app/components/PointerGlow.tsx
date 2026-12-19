"use client";

import { useEffect } from "react";

const SELECTOR =
  ".process-step, .teaser-card, .industry-card, .office-card, .blog-card, .gallery-tile, .tech-pill-card, .why-card, .tx-card, .pv-stage, .svx-card, .pv-features li, .wy-card, .sm-tile";

/** Feeds the cursor position into --mx/--my so cards can render a spotlight that follows the pointer. */
export function PointerGlow() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(SELECTOR);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
