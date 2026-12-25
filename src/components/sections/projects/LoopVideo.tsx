import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = { src: string; still: string; label: string; className?: string };

/** Silent looping clip that plays only while on screen. Shows the still when motion is reduced. */
export function LoopVideo({ src, still, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const io = new IntersectionObserver(([entry]) => {
      // play() rejects when the browser blocks it; the still then stays in place.
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [reduced]);

  return (
    <video
      // A fresh element when the setting changes, so the still comes back.
      key={reduced ? "still" : "moving"}
      ref={ref}
      src={src}
      poster={still}
      muted
      loop
      playsInline
      preload="none"
      role="img"
      aria-label={label}
      width={1200}
      height={800}
      className={className}
    />
  );
}
