import { Brain, Cpu, Eye, Factory } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Variant } from "@/components/canvas/research/types";
import { SectionHeader } from "@/components/motion/SectionHeader";
import { researchInterests, researchWork } from "@/data/portfolio";
import { useFinePointer } from "@/hooks/useFinePointer";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

import { CiteButton } from "./research/CiteButton";
import { PaperSheet } from "./research/PaperSheet";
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
          title="Where Engineering Meets Intelligence"
        />
        <p className="mt-2 font-mono text-xs tracking-[0.2em] text-muted-foreground">
          RESEARCH WORK
        </p>
        <div className="mb-16 mt-5 border-t border-border">
          {researchWork.map((work) => (
            <article
              key={work.title}
              className="grid gap-6 border-b border-border py-10 md:py-14 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-10 xl:grid-cols-[17rem_minmax(0,1.15fr)_minmax(0,1fr)] xl:gap-x-12"
            >
              <PaperSheet sheet={work.sheet} />
              <div>
                <span
                  className={cn(
                    "inline-block rounded-sm border px-3 py-1 font-mono tracking-wider",
                    work.status === "Paper under review"
                      ? "border-secondary/50 text-xs text-secondary"
                      : "border-achieved bg-achieved text-sm font-bold text-achieved-foreground",
                  )}
                >
                  {work.status.toUpperCase()}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight md:text-3xl 2xl:text-4xl text-foreground">
                  {work.title}
                </h3>
                <p className="mt-4 font-mono text-sm text-muted-foreground">{work.venueLabel}</p>
              </div>
              <div className="sm:col-start-2 xl:col-start-3">
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  {work.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-6">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm text-primary underline-offset-4 hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                  <CiteButton {...work.cite} />
                </div>
              </div>
            </article>
          ))}
        </div>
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
      </div>
    </section>
  );
}
