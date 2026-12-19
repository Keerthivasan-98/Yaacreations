"use client";

import { useEffect, useState } from "react";
import { Rocket } from "./Rocket";

/** Back-to-top rocket: appears after scrolling; click launches it up while the page scrolls to the top. */
export function RocketTop() {
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const launch = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      window.scrollTo({ top: 0 });
      return;
    }
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setLaunching(false), 1300);
  };

  return (
    <button
      type="button"
      className={`rocket-top ${visible ? "is-visible" : ""} ${launching ? "is-launching" : ""}`}
      aria-label="Back to top"
      onClick={launch}
      tabIndex={visible ? 0 : -1}
    >
      <span className="rocket-top-pad" />
      <Rocket className="rocket-top-icon" />
      <span className="rocket-top-label">Launch to top</span>
    </button>
  );
}
