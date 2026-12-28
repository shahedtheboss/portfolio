import { useRef, type CSSProperties } from "react";
import { useMotionValueEvent } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSectionProgress } from "@/hooks/useSectionProgress";

/** Paragraph whose words light up one by one as it scrolls into view. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const progress = useSectionProgress(ref, 1, 0.9);
  const words = text.split(" ");
  useMotionValueEvent(progress, "change", (p) => {
    // A little past the end, so the last word finishes too.
    ref.current?.style.setProperty("--lit", (p * (words.length + 4)).toFixed(2));
  });
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className={reduced ? undefined : "scroll-word"}
          style={{ "--w": i } as CSSProperties}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
