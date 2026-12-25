import { useEffect, type RefObject } from "react";
import { cancelFrame, frame, useMotionValue, type MotionValue } from "motion/react";

/**
 * Scroll progress (0 to 1) of an element through the viewport. It is 0 when the element's top
 * meets `start` and 1 when its bottom meets `end`, both as fractions of the viewport height.
 *
 * Unlike motion's `useScroll({ target })`, it measures only while the element is on screen, so
 * sections far away cost nothing and can be skipped by the browser.
 */
export function useSectionProgress(
  target: RefObject<HTMLElement | null>,
  start: number,
  end: number,
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const apply = (rect: DOMRectReadOnly) => {
      // No box yet: the section is being skipped, so there is nothing to measure.
      if (rect.height === 0) return;
      const vh = window.innerHeight;
      const range = rect.height + (start - end) * vh;
      const p = range > 0 ? (start * vh - rect.top) / range : 0;
      progress.set(Math.min(1, Math.max(0, p)));
    };
    const measure = () => apply(el.getBoundingClientRect());
    const queue = () => frame.read(measure);
    let watching = false;
    const watch = (on: boolean) => {
      if (on === watching) return;
      watching = on;
      const change = on ? window.addEventListener : window.removeEventListener;
      change("scroll", queue, { passive: true } as AddEventListenerOptions);
      change("resize", queue);
    };
    const io = new IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      if (!last) return;
      watch(last.isIntersecting);
      // Also settles the final value (0 or 1) when the element leaves the screen.
      apply(last.boundingClientRect);
      // The page may have moved since this entry was recorded, so measure once more on entry.
      if (last.isIntersecting) queue();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      watch(false);
      cancelFrame(measure);
    };
  }, [target, start, end, progress]);

  return progress;
}
