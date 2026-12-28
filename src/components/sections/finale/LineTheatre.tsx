import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { POINTS, scenes, type Scene } from "./scenes";
import type { Item, V3 } from "./solid";

/** Seconds each drawing takes to appear, stay, and be taken apart. */
const IN = 1.3;
const STAY = 4;
const OUT = 0.9;
const TOTAL = IN + STAY + OUT;
const TILT = 0.36;
/** Camera distance, in spans. */
const FAR = 2.6;

type P2 = readonly [x: number, y: number, depth: number, scale: number];

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (2 - 2 * n) ** 3 / 2);

function camera(scene: Scene, t: number, w: number, h: number) {
  const a = scene.yaw + t * scene.spin;
  const [ca, sa, ct, st] = [Math.cos(a), Math.sin(a), Math.cos(TILT), Math.sin(TILT)];
  const { center, span } = scene;
  const unit = Math.min(w, h * 1.2) / span;
  return ([px, py, pz]: V3): P2 => {
    const [x, y, z] = [px - center[0], py - center[1], pz - center[2]];
    const x1 = x * ca + z * sa;
    const z1 = z * ca - x * sa;
    const depth = y * st + z1 * ct;
    const k = (unit * FAR * span) / (FAR * span - depth);
    return [w / 2 + x1 * k, h / 2 - (y * ct - z1 * st) * k, depth, k];
  };
}

/** Twice the signed area on screen: positive when anticlockwise, so facing the camera. */
const facing = (pts: readonly P2[]) =>
  pts.reduce((sum, p, i) => {
    const q = pts[(i + 1) % pts.length] ?? p;
    return sum + q[0] * p[1] - p[0] * q[1];
  }, 0) > 0;

/** Convex outline of some points (Andrew's monotone chain). */
function outline(points: readonly P2[]): P2[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: readonly P2[]) => {
    const out: P2[] = [];
    for (const p of list) {
      for (;;) {
        const b = out[out.length - 1];
        const a = out[out.length - 2];
        if (!a || !b || (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

function trace(ctx: CanvasRenderingContext2D, pts: readonly P2[], grown: number) {
  let length = 0;
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
    const q = pts[(i + 1) % pts.length] ?? p;
    length += Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  ctx.closePath();
  ctx.setLineDash(grown < 1 ? [length * grown, length] : []);
}

type Ink = { line: string; paper: string };

/** Draws one item. `grown` runs from 0 (nothing) to 1 (complete). */
function draw(
  ctx: CanvasRenderingContext2D,
  item: Item,
  see: (p: V3) => P2,
  grown: number,
  ink: Ink,
) {
  ctx.strokeStyle = ink.line;
  if (item.kind === "wire") {
    const a = see(item.from);
    const b = see(item.to);
    ctx.globalAlpha = item.ink;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(a[0] + (b[0] - a[0]) * grown, a[1] + (b[1] - a[1]) * grown);
    ctx.stroke();
    ctx.globalAlpha = 1;
    return;
  }
  if (item.kind === "ball") {
    const p = see(item.at);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(p[0], p[1], item.r * p[3] * grown, 0, Math.PI * 2);
    ctx.fillStyle = ink.paper;
    ctx.fill();
    if (item.lit) {
      ctx.globalAlpha = item.lit;
      ctx.fillStyle = ink.line;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.stroke();
    return;
  }
  const pts = item.points.map(see);
  // Filled with the background, so a part hides whatever is behind it.
  trace(ctx, outline(pts), grown);
  if (grown > 0.6) {
    ctx.fillStyle = ink.paper;
    ctx.fill();
  }
  ctx.stroke();
  for (const face of item.faces) {
    const poly = face.map((i) => pts[i]).filter((p): p is P2 => p !== undefined);
    if (facing(poly)) {
      trace(ctx, poly, grown);
      ctx.stroke();
    }
  }
}

const depthOf = (item: Item, see: (p: V3) => P2) => {
  if (item.kind === "ball") return see(item.at)[2];
  if (item.kind === "wire") return (see(item.from)[2] + see(item.to)[2]) / 2;
  return item.points.reduce((s, p) => s + see(p)[2], 0) / item.points.length + (item.bias ?? 0);
};

/**
 * Robots and neural networks as turning line drawings. Each is traced on, holds for a
 * moment, then comes apart into a few tracking points that travel on to form the next.
 */
export function LineTheatre({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let frames = 0;
    let ink: Ink = { line: "#000", paper: "#fff" };

    const readInk = () => {
      const style = getComputedStyle(canvas);
      ink = { line: style.color, paper: style.backgroundColor };
    };

    const paint = () => {
      const index = Math.floor(clock / TOTAL) % scenes.length;
      const scene = scenes[index];
      const next = scenes[(index + 1) % scenes.length];
      if (!scene || !next || !w) return;
      const t = clock % TOTAL;
      const see = camera(scene, t, w, h);
      const { items, points } = scene.build(t);
      const leaving = clamp01((t - IN - STAY) / OUT);
      const shown = Math.min(clamp01(t / IN), 1 - leaving);

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      items
        .map((item, i) => ({ item, i, depth: depthOf(item, see) }))
        .sort((a, b) => a.depth - b.depth)
        .forEach(({ item, i }) => {
          const grown = ease(clamp01(shown * 1.7 - (i / items.length) * 0.7));
          if (grown > 0) draw(ctx, item, see, grown, ink);
        });

      const to = leaving ? next.build(0).points : [];
      const seeNext = camera(next, 0, w, h);
      const move = ease(leaving);
      const marks = Array.from({ length: POINTS }, (_, i) => {
        const a = see(points[i] ?? [0, 0, 0]);
        const target = to[i];
        if (!target) return a;
        const b = seeNext(target);
        return [a[0] + (b[0] - a[0]) * move, a[1] + (b[1] - a[1]) * move] as const;
      });
      // With the drawing gone, faint lines hold the points together.
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.35 * (1 - clamp01(shown * 2.5));
      ctx.beginPath();
      marks.forEach((a, i) =>
        marks.slice(i + 1).forEach((b, j) => {
          if ((i + j) % 3 === 0) {
            ctx.moveTo(a[0], a[1]);
            ctx.lineTo(b[0], b[1]);
          }
        }),
      );
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink.line;
      for (const m of marks) ctx.fillRect(m[0] - 4, m[1] - 4, 8, 8);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      clock += Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      // The colours follow the theme, which can change at any time.
      if (frames++ % 20 === 0) readInk();
      paint();
    };
    const still = () => {
      readInk();
      clock = IN + 1;
      paint();
    };

    const ro = new ResizeObserver(() => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) still();
      else paint();
    });
    ro.observe(canvas);

    if (reduced) {
      const theme = new MutationObserver(still);
      theme.observe(document.documentElement, { attributeFilter: ["class"] });
      return () => {
        ro.disconnect();
        theme.disconnect();
      };
    }
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry?.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Line drawings of a robot arm, a wheeled robot, a robot dog and neural networks, each turning into the next"
      className={className}
    />
  );
}
