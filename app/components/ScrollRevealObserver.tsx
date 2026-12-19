"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!prefersMotion) return;

    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)",
    );
    if (supportsViewTimeline) return;

    const targets = document.querySelectorAll<HTMLElement>(".reveal-card");
    if (targets.length === 0) return;

    targets.forEach((el) => el.classList.add("reveal-pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
