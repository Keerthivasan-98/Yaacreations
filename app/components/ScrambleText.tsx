"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "01<>/\\_[]{}#*+=";

/** "Decrypt" effect: random glyphs resolve left-to-right into the real text. Replays on hover. */
export function ScrambleText({ text, duration = 1200, replayEvery = 0 }: { text: string; duration?: number; replayEvery?: number }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const settled = Math.floor(p * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        s += ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    run();
    const id = replayEvery > 0 ? window.setInterval(run, replayEvery) : 0;
    return () => {
      cancelAnimationFrame(raf.current);
      if (id) window.clearInterval(id);
    };
  }, [run, replayEvery]);

  return (
    <span aria-label={text} onMouseEnter={() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches && run()}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
