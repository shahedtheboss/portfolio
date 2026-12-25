import { useState } from "react";

import { Chip } from "@/components/motion/Chip";
import { projects, skillEvidence } from "@/data/portfolio";
import { revealProject } from "@/lib/reveal";
import { cn } from "@/lib/utils";

const evidence = (skill: string) =>
  (skillEvidence[skill] ?? []).flatMap((image) => projects.filter((p) => p.image === image));

/** Skill chips. A skill with projects behind it is a button that lists them; the rest are plain. */
export function SkillProof({
  skills,
  chipClassName,
}: {
  skills: string[];
  chipClassName?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = open ? evidence(open) : [];
  return (
    <>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => {
          const n = evidence(skill).length;
          return (
            <li key={skill} className={chipClassName}>
              {n === 0 ? (
                <Chip>{skill}</Chip>
              ) : (
                <button
                  type="button"
                  aria-expanded={open === skill}
                  aria-label={`${skill}: show ${n} ${n === 1 ? "project" : "projects"}`}
                  onClick={() => setOpen(open === skill ? null : skill)}
                  className={cn(
                    "inline-flex min-h-6 items-center gap-1.5 border bg-background/60 px-2 py-0.5 text-left font-mono text-[0.6875rem] leading-5 transition-colors hover:border-primary hover:text-primary",
                    open === skill ? "border-primary text-primary" : "border-n-2 text-foreground",
                  )}
                >
                  {skill}
                  <span className="tabular-nums text-muted-foreground">{n}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {open && (
        <div className="mt-4 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">{open}, used in</p>
          <ul className="mt-1">
            {shown.map((p) => (
              <li key={p.title}>
                <button
                  type="button"
                  onClick={() => revealProject(p)}
                  className="py-1 text-left text-sm leading-snug text-foreground underline decoration-n-2 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                >
                  {p.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
