import { Brain, Cpu, Eye, Factory } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Variant } from "@/components/canvas/research/types";
import { SectionHeader } from "@/components/motion/SectionHeader";
import { researchInterests, researchWork } from "@/data/portfolio";
import { useFinePointer } from "@/hooks/useFinePointer";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { ResearchRow } from "./research/ResearchRow";

const researchIcons = [Brain, Cpu, Eye, Factory];
const variants: Variant[] = ["agent", "control", "vision", "plc"];
const INTENT_MS = 80;

export function Research() {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  const cancel = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const intent = useCallback(
    (i: number) => {
      cancel();
      timer.current = setTimeout(() => setActive(i), INTENT_MS);
    },
    [cancel],
  );
  const activate = useCallback(
    (i: number) => {
      cancel();
      setActive(i);
    },
    [cancel],
  );
  useEffect(() => cancel, [cancel]);

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="relative scroll-mt-20 border-t border-border py-24 md:py-32"
    >
      <div className="container-x">
        <SectionHeader
          index="05"
          id="research-title"
          eyebrow="RESEARCH INTERESTS"
          title={
            <>
              Where Engineering <span className="text-primary">Meets Intelligence</span>
            </>
          }
        />
        <div className="border-t border-border">
          {researchInterests.map((interest, i) => (
            <ResearchRow
              key={interest.key}
              interest={interest}
              Icon={researchIcons[i % researchIcons.length] ?? Brain}
              variant={variants[i % variants.length] ?? "agent"}
              active={active === i}
              reduced={reduced}
              fine={fine}
              onActivate={() => activate(i)}
              onIntent={() => intent(i)}
              onIntentCancel={cancel}
            />
          ))}
        </div>

        <p className="mt-16 font-mono text-[10px] tracking-[0.2em] text-primary">RESEARCH WORK</p>
        <div className="mt-4 border-t border-border">
          {researchWork.map((work) => (
            <article
              key={work.title}
              className="grid gap-4 border-b border-border py-8 md:grid-cols-[9rem_1fr_1.4fr] md:gap-8"
            >
              <div>
                <span className="inline-block rounded-sm border border-primary/40 px-2 py-0.5 font-mono text-[10px] tracking-wider text-primary">
                  {work.status.toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                  {work.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] text-muted-foreground">Submitted to {work.venue}</p>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-muted-foreground">{work.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-4">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-primary underline-offset-4 hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
