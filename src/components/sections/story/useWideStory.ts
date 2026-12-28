import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { useMediaQuery } from "../about/useMediaQuery";

/** True when the story has room to end as the About cards, so About needs no intro of its own. */
export function useWideStory() {
  const roomy = useMediaQuery("(min-width: 1024px) and (min-height: 620px)");
  const reduced = usePrefersReducedMotion();
  return roomy && !reduced;
}
