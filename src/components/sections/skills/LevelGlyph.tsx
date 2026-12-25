import type { SkillGroup } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { levelShape } from "./graphLayout";

type Level = SkillGroup["level"];

export function LevelGlyph({
  level,
  animate = false,
}: {
  level: Level;
  /** Loop a gentle sequential pulse across the three marks. */
  animate?: boolean;
}) {
  const shape = levelShape(level);
  return (
    <span aria-hidden="true" className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            "h-2 w-2 border border-primary bg-signal-dim",
            shape === "circle" && "rounded-full",
            shape === "diamond" && "rotate-45",
          )}
          style={
            animate
              ? { animation: `glyph-pulse 1.8s ease-in-out ${i * 0.25}s infinite` }
              : undefined
          }
        />
      ))}
    </span>
  );
}
