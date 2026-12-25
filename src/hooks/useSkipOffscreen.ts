import { useEffect, type RefObject } from "react";

/** Height without padding and borders, which is what `contain-intrinsic-block-size` replaces. */
function contentHeight(el: HTMLElement, outer: number) {
  const s = getComputedStyle(el);
  const edges = [s.paddingTop, s.paddingBottom, s.borderTopWidth, s.borderBottomWidth];
  return outer - edges.reduce((sum, v) => sum + (parseFloat(v) || 0), 0);
}

/** How far outside the viewport a section must be before the browser may skip it. */
const MARGIN = 500;

/**
 * Lets the browser skip rendering sections that are far off screen. Without this, one animated
 * element anywhere makes every frame walk the whole page. Each section keeps its measured height
 * while skipped, so the scrollbar and in-page jumps stay exact.
 */
export function useSkipOffscreen(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current;
    if (!host || !CSS.supports("content-visibility", "auto")) return;
    const sections = Array.from(host.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    const wake = (el: HTMLElement) => {
      el.style.contentVisibility = "";
      el.style.containIntrinsicBlockSize = "";
    };
    const io = new IntersectionObserver(
      (entries) => {
        // Measure first, then write, so many sections cost one layout.
        const sleeping = entries
          .filter((e) => !e.isIntersecting)
          .map((e) => {
            const el = e.target as HTMLElement;
            return [el, contentHeight(el, e.boundingClientRect.height)] as const;
          });
        for (const e of entries) if (e.isIntersecting) wake(e.target as HTMLElement);
        for (const [el, height] of sleeping) {
          el.style.containIntrinsicBlockSize = `${height}px`;
          el.style.contentVisibility = "auto";
        }
      },
      { rootMargin: `${MARGIN}px 0px` },
    );
    const observe = () => sections.forEach((el) => io.observe(el));
    observe();

    // Heights depend on the width: wake everything and measure again when it changes.
    let width = window.innerWidth;
    let timer = 0;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      io.disconnect();
      sections.forEach(wake);
      window.clearTimeout(timer);
      timer = window.setTimeout(observe, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
      io.disconnect();
      sections.forEach(wake);
    };
  }, [root]);
}
