import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Box,
  ChartSpline,
  CircuitBoard,
  Navigation,
  RadioTower,
  SlidersHorizontal,
  Waypoints,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { revealProject } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { brandPaths } from "./brandPaths";
import { LevelGlyph } from "./LevelGlyph";
import { orbitItems, type OrbitIcon, type OrbitItem, type SubjectIcon } from "./orbitItems";

/** Seconds for one full turn. */
const TURN = 80;
const CARD_W = 304;
const MAX_PROJECTS = 4;
const POP_ID = "skill-window";

/** Brand colours. The rest are near-black marks, which use the text colour in either theme. */
const TINT: Partial<Record<OrbitIcon, string>> = {
  pytorch: "#ee4c2c",
  python: "#4b8bbe",
  opencv: "#7b61ff",
  espressif: "#e7352c",
  arduino: "#00979d",
  raspberrypi: "#d6215a",
  cplusplus: "#3f86c9",
  siemens: "#00a3a3",
  react: "#22b8d8",
  nodedotjs: "#5fa04e",
  mongodb: "#47a248",
  linux: "#d9a400",
  agent: "var(--primary)",
  circuit: "var(--secondary)",
  javascript: "#dcb900",
  html5: "#e34f26",
  git: "#f05032",
  scikitlearn: "#f7931e",
  firebase: "#f08c00",
  latex: "#2f9c95",
  power: "#dcb900",
  gazebo: "#f58113",
  scada: "#3f86c9",
  matlab: "#e16737",
  control: "#8f7bff",
  navigation: "var(--primary)",
};

const SUBJECTS: Record<SubjectIcon, LucideIcon> = {
  agent: Waypoints,
  circuit: CircuitBoard,
  power: Zap,
  gazebo: Box,
  scada: RadioTower,
  matlab: ChartSpline,
  control: SlidersHorizontal,
  navigation: Navigation,
};
const isSubject = (icon: OrbitIcon): icon is SubjectIcon => icon in SUBJECTS;

function Icon({ icon }: { icon: OrbitIcon }) {
  if (isSubject(icon)) {
    const Subject = SUBJECTS[icon];
    return <Subject strokeWidth={1.6} className="h-full w-full" />;
  }
  return (
    // Siemens is a wordmark: crop the empty space above and below it.
    <svg
      viewBox={icon === "siemens" ? "0 9 24 6" : "0 0 24 24"}
      fill="currentColor"
      className="h-full w-full"
    >
      <path d={brandPaths[icon]} />
    </svg>
  );
}

function SkillWindow({ item }: { item: OrbitItem }) {
  const extra = item.projects.length - MAX_PROJECTS;
  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span
          aria-hidden="true"
          style={{ color: TINT[item.icon] }}
          className={cn("h-6 shrink-0", item.icon === "siemens" ? "w-16" : "w-6")}
        >
          <Icon icon={item.icon} />
        </span>
        <p className="font-display text-lg font-semibold leading-tight text-foreground">
          {item.name}
        </p>
      </div>
      <div className="px-4 pb-4 pt-3">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <LevelGlyph level={item.group.level} />
          {item.group.level}
        </p>
        <p className="mt-1 text-sm leading-snug text-foreground">{item.group.title}</p>
        {item.projects.length > 0 ? (
          <>
            <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
              Used in
            </p>
            <ul className="mt-1">
              {item.projects.slice(0, MAX_PROJECTS).map((p) => (
                <li key={p.image}>
                  <button
                    type="button"
                    onClick={() => revealProject(p)}
                    className="group/link flex w-full items-start justify-between gap-3 py-1.5 text-left text-sm leading-snug text-foreground transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    <span className="line-clamp-2">{p.title}</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="mt-1 shrink-0 transition-transform group-hover/link:translate-x-0.5"
                    />
                  </button>
                </li>
              ))}
            </ul>
            {extra > 0 && (
              <p className="mt-1 text-xs text-muted-foreground">
                and {extra} more {extra === 1 ? "project" : "projects"}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
              What I cover in this field
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground">
              {item.group.skills.join(", ")}
            </p>
          </>
        )}
      </div>
    </>
  );
}

type Ring = { rx: number; ry: number; angleAt: (turn: number) => number };

/** An ellipse measured by running length, so tiles keep even gaps instead of bunching up. */
function makeRing(rx: number, ry: number): Ring {
  const steps = 240;
  const run = new Float32Array(steps + 1);
  for (let k = 1; k <= steps; k++) {
    const a = ((k - 0.5) / steps) * Math.PI * 2;
    run[k] = (run[k - 1] ?? 0) + Math.hypot(rx * Math.sin(a), ry * Math.cos(a));
  }
  return {
    rx,
    ry,
    /** Angle at a fraction (0 to 1) of the way around. */
    angleAt: (turn) => {
      const goal = (turn - Math.floor(turn)) * (run[steps] ?? 0);
      let lo = 0;
      let hi = steps;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if ((run[mid] ?? 0) <= goal) lo = mid;
        else hi = mid;
      }
      const from = run[lo] ?? 0;
      const part = (goal - from) / ((run[hi] ?? 0) - from || 1);
      return ((lo + part) / steps) * Math.PI * 2;
    },
  };
}

type Spot = { left: number; top: number; width: number };

/** Skills drifting on an ellipse around the heading. Hover, focus or tap one for its details. */
export function SkillOrbit({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [spot, setSpot] = useState<Spot | null>(null);
  const held = useRef(false);
  const closing = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    held.current = open !== null;
  }, [open]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const n = orbitItems.length;
    let w = 0;
    let h = 0;
    let turn = 0;
    let speed = 1;
    let bloom = reduced ? 1 : 0;
    let raf = 0;
    let last = 0;

    // One ring on small screens; two on wide ones, with every other tile on the inner ring.
    let rings: Ring[] = [];
    let far = 0.6;

    const size = () => {
      const tile = tiles.current[0]?.offsetWidth ?? 0;
      const rx = Math.min(w / 2 - tile * 0.55, tile * 8.2);
      const ry = h / 2 - tile * 0.6;
      const two = w > 900;
      far = two ? 0.64 : 0.75;
      rings = two
        ? [makeRing(rx, ry), makeRing(rx - tile * 1.55, ry - tile * 1.08)]
        : [makeRing(rx, ry)];
    };

    const draw = () => {
      const out = 1 - (1 - bloom) ** 3;
      const count = rings.length;
      tiles.current.forEach((tile, i) => {
        const ring = rings[i % count];
        if (!tile || !ring) return;
        const a = ring.angleAt(turn + i / n);
        // Nearest at the lower left, farthest at the upper right.
        const near = (1 + Math.cos(a - Math.PI * 0.8)) / 2;
        const x = Math.cos(a) * ring.rx * out;
        const y = Math.sin(a) * ring.ry * out;
        const scale = (far + near * (1 - far)) * (0.4 + 0.6 * out);
        tile.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scale.toFixed(3)})`;
        tile.style.opacity = String(Math.min(1, out * 1.5) * (0.78 + near * 0.22));
      });
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      speed += ((held.current ? 0 : 1) - speed) * (1 - Math.exp(-dt * 9));
      turn += (dt * speed) / TURN;
      bloom = Math.min(1, bloom + dt / 1.3);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => {
      w = el.clientWidth;
      h = el.clientHeight;
      size();
      setOpen(null);
      draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        last = 0;
        if (entry?.isIntersecting && !reduced) raf = requestAnimationFrame(frame);
      },
      { rootMargin: "-12% 0px" },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  // Place the window beside its tile, on the side with more room, inside the stage.
  useLayoutEffect(() => {
    const st = stage.current?.getBoundingClientRect();
    const tile = open === null ? null : tiles.current[open]?.getBoundingClientRect();
    const height = card.current?.offsetHeight ?? 0;
    if (!st || !tile) return setSpot(null);
    const width = Math.min(CARD_W, st.width - 24);
    const mid = tile.left + tile.width / 2 - st.left;
    const middle = tile.top + tile.height / 2 - st.top;
    const beside = st.width > 760;
    let left = mid - width / 2;
    let top = middle < st.height / 2 ? tile.bottom - st.top + 10 : tile.top - st.top - height - 10;
    if (beside) {
      left = mid < st.width / 2 ? tile.right - st.left + 12 : tile.left - st.left - width - 12;
      // Centred on the tile, but kept on screen and clear of the fixed navigation.
      const lowest = window.innerHeight - 12 - st.top - height;
      top = Math.max(96 - st.top, Math.min(lowest, middle - height / 2));
    }
    setSpot({
      width,
      left: Math.max(12, Math.min(st.width - width - 12, left)),
      top: Math.max(0, Math.min(st.height - height, top)),
    });
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: PointerEvent) => {
      const t = e.target;
      if (t instanceof Element && !t.closest("[data-orbit-item]")) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  useEffect(() => () => window.clearTimeout(closing.current), []);

  const show = (i: number) => {
    window.clearTimeout(closing.current);
    setOpen(i);
  };
  // A short grace period, so the pointer can cross the gap into the window.
  const leave = () => {
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setOpen(null), 220);
  };
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget))
      setOpen(null);
  };

  return (
    <div ref={stage} className="relative h-[44rem] sm:h-[min(90svh,48rem)] sm:min-h-[37rem]">
      <div className="absolute inset-0 grid place-items-center">
        <div className="max-w-[15rem] text-center sm:max-w-sm lg:max-w-[46rem]">{children}</div>
      </div>
      <ul aria-label="Main skills">
        {orbitItems.map((item, i) => (
          <li
            key={item.name}
            data-orbit-item
            onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
            onBlur={onBlur}
          >
            <button
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              aria-expanded={open === i}
              aria-controls={open === i ? POP_ID : undefined}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && show(i)}
              onClick={(e) => {
                // A mouse has already opened it by hovering; touch and keyboard toggle.
                const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                if (open === i && !mouse) setOpen(null);
                else show(i);
              }}
              style={{ opacity: 0 }}
              className={cn(
                "absolute left-1/2 top-1/2 -ml-[1.375rem] -mt-[1.375rem] flex h-11 w-11 flex-col items-center justify-center gap-2 rounded-[14px] border bg-card text-foreground transition-colors will-change-transform sm:-ml-8 sm:-mt-8 sm:h-16 sm:w-16 lg:-ml-[2.625rem] lg:-mt-[2.625rem] lg:h-[5.25rem] lg:w-[5.25rem]",
                open === i ? "border-primary" : "border-n-2 hover:border-n-3",
              )}
            >
              <span
                aria-hidden="true"
                style={{ color: TINT[item.icon] }}
                className={cn("h-6 sm:h-8", item.icon === "siemens" ? "w-9 sm:w-14" : "w-6 sm:w-8")}
              >
                <Icon icon={item.icon} />
              </span>
              <span className="sr-only whitespace-nowrap text-[0.6875rem] font-medium leading-none lg:not-sr-only">
                {item.name}
              </span>
            </button>
            {open === i && (
              <div
                ref={card}
                id={POP_ID}
                role="group"
                aria-label={`${item.name} details`}
                style={spot ? { ...spot } : { visibility: "hidden", width: CARD_W }}
                className="skill-window absolute z-20 overflow-hidden rounded-[14px] border border-n-2 bg-popover shadow-[0_24px_60px_-12px_rgb(0_0_0/0.55)]"
              >
                <SkillWindow item={item} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
