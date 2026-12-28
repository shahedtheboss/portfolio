import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Shows the piece of the background simulation that a solid panel covers, redrawn in the
 * panel's text colour, so the grid carries on through it. Place inside the panel.
 */
export function SimThrough({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const section = canvas?.closest("section");
    if (!canvas || !ctx || !section) return;
    // The still version only has to catch the first drawing and theme changes.
    const every = reduced ? 400 : 30;
    let raf = 0;
    let last = 0;
    let source: HTMLCanvasElement | null = null;

    const paint = () => {
      // The simulation loads after the page, and is replaced when its settings change.
      if (!source?.isConnected) source = section.querySelector("[data-sim-mount] canvas");
      if (!source?.width) return;
      const from = source.getBoundingClientRect();
      const to = canvas.getBoundingClientRect();
      const k = source.width / from.width;
      const w = Math.round(to.width * k);
      const h = Math.round(to.height * k);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(source, (from.left - to.left) * k, (from.top - to.top) * k);
      // Keep the shapes, change their colour.
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.fillRect(0, 0, w, h);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < every) return;
      last = now;
      paint();
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry?.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
