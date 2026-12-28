import type { SkillGroup } from "@/data/portfolio";

/** Shape that stands for a skill level. */
export const levelShape = (level: SkillGroup["level"]) =>
  level === "Currently Practicing"
    ? "circle"
    : level === "Working Knowledge"
      ? "diamond"
      : "square";
