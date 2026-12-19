"use client";

import { useEffect, useRef } from "react";

/** A 3D hologram brain: a turning cloud of neurons with folds, signals and a scan beam. */

type Vec = { x: number; y: number; z: number };
type Point = Vec & { color: string; glow: number; size: number };

const VIOLET = "#a78bfa";
const PINK = "#ff5c9d";
const GOLD = "#ffd23f";
const CYAN = "#6fe3ff";

/** Evenly spread directions on a sphere. */
function sphere(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [r * Math.cos(a), y, r * Math.sin(a)] as const;
  });
}

/** Turns a direction on a sphere into a spot on the brain: x is side to side, y is up, z is back to front. */
function surface(dx: number, dy: number, dz: number): Vec {
  const side = dx < 0 ? -1 : 1;
  // Temporal lobes hang low along each side; the underside elsewhere is flat.
  const temporal = dy < 0 ? Math.abs(dx) * Math.max(0, 1 - ((dz - 0.25) / 0.6) ** 2) : 0;
  const under = dy < -0.2 ? -0.2 + (dy + 0.2) * 0.3 : dy;
  const front = dz > 0 ? 1 - 0.14 * dz * dz : 1;
  return {
    x: dx * 0.78 * front + side * 0.06,
    y: under * 0.8 - temporal * 0.3 + 0.14,
    z: dz * 1.14,
  };
}

/** Wriggling lines over the surface: the folds of the brain. */
function buildFolds() {
  return sphere(150).map(([sx, sy, sz], i) => {
    let d = [sx, sy, sz];
    const side = sx < 0 ? -1 : 1;
    // Any direction along the surface to start walking in.
    let h = i % 2 ? [-sz, 0, sx] : [sy, -sx, 0];
    const line: Vec[] = [];
    for (let step = 0; step < 16; step++) {
      line.push(surface(d[0], d[1], d[2]));
      const turn = Math.sin(step * 0.85 + i) * 0.55;
      const len = Math.hypot(h[0], h[1], h[2]) || 1;
      h = h.map((v) => v / len);
      const across = [d[1] * h[2] - d[2] * h[1], d[2] * h[0] - d[0] * h[2], d[0] * h[1] - d[1] * h[0]];
      h = h.map((v, k) => v * Math.cos(turn) + across[k] * Math.sin(turn));
      d = d.map((v, k) => v + h[k] * 0.065);
      // Folds never cross the gap between the two halves.
      if (d[0] * side < 0.02) d[0] = side * 0.02;
      const size = Math.hypot(d[0], d[1], d[2]);
      d = d.map((v) => v / size);
      const lean = h[0] * d[0] + h[1] * d[1] + h[2] * d[2];
      h = h.map((v, k) => v - d[k] * lean);
    }
    return { line, color: sz > 0.35 ? PINK : sz < -0.4 ? CYAN : VIOLET };
  });
}

function buildBrain() {
  const points: Point[] = [];

  // A soft scatter of neurons fills the surface between the folds.
  for (const [dx, dy, dz] of sphere(1500)) {
    points.push({ ...surface(dx, dy, dz), color: dz > 0.35 ? PINK : dz < -0.4 ? CYAN : VIOLET, glow: 0.45, size: 1.4 });
  }

  // Cerebellum, striped, tucked under the back.
  for (const [dx, dy, dz] of sphere(600)) {
    const stripe = Math.abs(Math.sin(dy * 17));
    points.push({
      x: dx * 0.58 + (dx < 0 ? -0.02 : 0.02),
      y: dy * 0.27 - 0.36,
      z: dz * 0.36 - 0.66,
      color: GOLD,
      glow: 0.45 + 0.55 * stripe,
      size: 1.6 + 1.4 * stripe,
    });
  }

  // Brain stem.
  for (let i = 0; i < 220; i++) {
    const k = i / 220;
    const a = i * 2.4;
    const radius = 0.17 - 0.07 * k;
    points.push({
      x: Math.cos(a) * radius,
      y: -0.36 - 0.66 * k,
      z: -0.2 + 0.14 * k + Math.sin(a) * radius,
      color: PINK,
      glow: 1,
      size: 2.2,
    });
  }

  // Nerve links between a thinned-out set of surface neurons.
  const nodes = points.slice(0, 1500).filter((_, i) => i % 6 === 0);
  const links: [Point, Point][] = [];
  const seen = new Set<string>();
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2] as const)
      .sort((p, q) => p[1] - q[1])
      .slice(1, 4)
      .forEach(([j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          links.push([a, nodes[j]]);
        }
      });
  });

  return { points, nodes, links, folds: buildFolds() };
}

export function HoloBrain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { points, nodes, links, folds } = buildBrain();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const signals = Array.from({ length: 34 }, () => ({
      link: Math.floor(Math.random() * links.length),
      at: Math.random(),
      speed: 0.6 + Math.random() * 0.9,
    }));
    let size = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = true;

    const draw = (dt: number) => {
      time += dt;
      const mid = size / 2;
      const scale = size * 0.36;
      // Sways around the side view, where the brain shape reads clearly.
      const yaw = 1.45 + Math.sin(time * 0.45) * 0.7;
      const tilt = 0.12;
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);

      const project = (p: Vec) => {
        const x = p.x * cos + p.z * sin;
        const zr = p.z * cos - p.x * sin;
        const y = p.y * ct - zr * st;
        const z = zr * ct + p.y * st;
        const k = 4 / (4 - z);
        return { x: mid + x * scale * k, y: mid * 0.9 - y * scale * k, k, near: Math.max(0, Math.min(1, (z + 1.1) / 2.2)) };
      };

      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";

      // Projector rings and light beam under the brain.
      const base = size * 0.91;
      const beam = ctx.createLinearGradient(0, base, 0, size * 0.55);
      beam.addColorStop(0, "rgba(167, 139, 250, 0.32)");
      beam.addColorStop(1, "rgba(167, 139, 250, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(mid - size * 0.12, base);
      ctx.lineTo(mid - size * 0.36, size * 0.55);
      ctx.lineTo(mid + size * 0.36, size * 0.55);
      ctx.lineTo(mid + size * 0.12, base);
      ctx.fill();
      [0.14, 0.24, 0.33].forEach((r, i) => {
        ctx.strokeStyle = i === 1 ? GOLD : VIOLET;
        ctx.globalAlpha = 0.6 - i * 0.14;
        ctx.lineWidth = 1.5;
        ctx.setLineDash(i === 1 ? [10, 8] : []);
        ctx.lineDashOffset = -time * 24;
        ctx.beginPath();
        ctx.ellipse(mid, base, size * r, size * r * 0.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      const scan = Math.sin(time * 0.9) * 0.85;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const fold of folds) {
        const path = fold.line.map(project);
        const middle = fold.line[8];
        const near = path[8].near;
        const lit = Math.max(0, 1 - Math.abs(middle.y - scan) / 0.16);
        ctx.beginPath();
        path.forEach((s, i) => (i ? ctx.lineTo(s.x, s.y) : ctx.moveTo(s.x, s.y)));
        ctx.strokeStyle = fold.color;
        ctx.globalAlpha = 0.04 + 0.16 * near ** 3;
        ctx.lineWidth = size * 0.018;
        ctx.stroke();
        ctx.globalAlpha = Math.min(1, 0.05 + 0.8 * near ** 3 + lit * 0.25 * near);
        ctx.lineWidth = size * 0.005;
        ctx.stroke();
      }

      for (const p of points) {
        const s = project(p);
        const lit = Math.max(0, 1 - Math.abs(p.y - scan) / 0.09);
        ctx.globalAlpha = Math.min(1, p.glow * (0.1 + 0.9 * s.near * s.near) + lit * 0.7 * s.near);
        ctx.fillStyle = lit > 0.5 ? "#fff" : p.color;
        const d = p.size * s.k * (size / 420) * (1 + lit * 0.6);
        ctx.fillRect(s.x - d / 2, s.y - d / 2, d, d);
      }

      const projected = new Map(nodes.map((n) => [n, project(n)]));
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = VIOLET;
      for (const [a, b] of links) {
        const p = projected.get(a)!;
        const q = projected.get(b)!;
        ctx.globalAlpha = 0.04 + 0.3 * p.near * p.near;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      for (const signal of signals) {
        signal.at += signal.speed * dt;
        if (signal.at > 1) {
          signal.at = 0;
          signal.link = Math.floor(Math.random() * links.length);
        }
        const [a, b] = links[signal.link];
        const p = projected.get(a)!;
        const q = projected.get(b)!;
        const x = p.x + (q.x - p.x) * signal.at;
        const y = p.y + (q.y - p.y) * signal.at;
        ctx.fillStyle = GOLD;
        ctx.globalAlpha = 0.25 * p.near;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.018, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.2 + 0.8 * p.near;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.006, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      draw(Math.min(0.05, (now - last) / 1000 || 0));
      last = now;
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(0);
    });
    resize.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return <canvas ref={ref} />;
}
