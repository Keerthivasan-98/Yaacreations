"use client";

import { useEffect, useState } from "react";

/** Cycles through words in place. Static (first word) when reduced motion is requested. */
export function RotatingWords({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="rotator" role="text" aria-label={words.join(", ")}>
      <span key={i} className="rotator-word" aria-hidden="true">
        {words[i]}
      </span>
    </span>
  );
}
