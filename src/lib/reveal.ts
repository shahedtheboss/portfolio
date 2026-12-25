import { scrollToTarget } from "@/hooks/useLenis";
import { projectId, type Project } from "@/data/portfolio";

const EVENT = "portfolio:reveal-project";

/** Bring a project card into view, opening its category first if the card is behind "View more". */
export function revealProject(project: Project) {
  window.dispatchEvent(new CustomEvent<Project>(EVENT, { detail: project }));
  // Two frames: let the category render its extra cards before measuring.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const card = document.getElementById(projectId(project));
      if (!card) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollToTarget(card, { immediate: reduced });
      card.focus({ preventScroll: true });
    }),
  );
}

export function onRevealProject(fn: (project: Project) => void) {
  const listen = (e: Event) => fn((e as CustomEvent<Project>).detail);
  window.addEventListener(EVENT, listen);
  return () => window.removeEventListener(EVENT, listen);
}
