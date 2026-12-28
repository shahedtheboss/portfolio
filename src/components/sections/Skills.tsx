import { useState } from "react";

import { Decode } from "@/components/motion/Decode";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { useMediaQuery } from "./about/useMediaQuery";
import { SkillList } from "./skills/SkillList";
import { SkillOrbit } from "./skills/SkillOrbit";
import { SkillsBackdrop } from "./skills/SkillsBackdrop";

export function Skills() {
  const [active, setActive] = useState(-1);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const hover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = usePrefersReducedMotion();
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative isolate scroll-mt-20 overflow-clip border-t border-border py-16 md:py-24"
    >
      <SkillsBackdrop />
      <div className="container-x">
        <SkillOrbit>
          <h2
            id="skills-title"
            className="display-type text-[clamp(1.4rem,0.7rem+1.9vw,2.5rem)] [text-wrap:balance] text-foreground"
          >
            <Decode text="Tools of the trade, honestly labeled" />
          </h2>
          <p className="mt-3 text-[length:var(--text-step-0)] text-muted-foreground">
            {hover ? "Hover over" : "Tap"} one to see where I've used it.
          </p>
        </SkillOrbit>
        <h3 className="display-type mb-8 mt-16 text-[length:var(--text-step-2)] text-foreground md:mt-24">
          Everything, by field
        </h3>
        <SkillList active={active} onActivate={setActive} pulse={!desktop && !reduced} />
      </div>
    </section>
  );
}
