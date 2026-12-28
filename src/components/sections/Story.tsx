import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";

import portraitAsset from "@/assets/portrait.jpg.asset.json";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { projectImages } from "@/lib/media";
import { revealProject } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { feeds, intro } from "./about/feeds";
import { useMediaQuery } from "./about/useMediaQuery";
import { chapterProject, chapters, type Chapter } from "./story/chapters";
import { useWideStory } from "./story/useWideStory";
import { CodePlane, ThinkPlane, WirePlane } from "./story/planes";

/** Scroll points (0 to 1) where the stack opens and each chapter begins. */
type Beats = { open: number; starts: readonly [number, number, number]; spread: number };
/** Small screens: three chapters, then About follows as normal page content. */
const SHORT: Beats = { open: 0.16, starts: [0.16, 0.44, 0.72], spread: 2 };
/** Wide screens: the sheets end by spreading out into the three About cards. */
const LONG: Beats = { open: 0.11, starts: [0.11, 0.3, 0.49], spread: 0.68 };
/** Scroll span over which the sheets travel from the stack to their places as cards. */
const TRAVEL = 0.15;

/**
 * About overlaps the end of the track, so its anchor lands where the cards have settled:
 * 90% of the way through a 340svh track, less the 152px a jump leaves above a section.
 */
export const ABOUT_OVERLAP = "calc(124svh - 152px)";

const ABOUT = 3;
/** The cards are apart, so their text and the heading can appear. */
const SETTLED = 4;
const chapterAt = (p: number, b: Beats) =>
  p < b.starts[0]
    ? -1
    : p < b.starts[1]
      ? 0
      : p < b.starts[2]
        ? 1
        : p < b.spread
          ? 2
          : p < b.spread + TRAVEL * 0.62
            ? ABOUT
            : SETTLED;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Progress of the spread, 0 (stack) to 1 (cards). */
const spreadAt = (p: number, b: Beats) => smooth(clamp01((p - b.spread) / TRAVEL));

/** Where the cards go, measured from the stage. `scale` and offsets are relative to a sheet. */
type Layout = { scale: number; step: number; drop: number; head: number };
const START: Layout = { scale: 1, step: 0, drop: 0, head: 0 };
const NAV = 64;
const CARD_GAP = 24;

const art: Record<Chapter["key"], ReactNode> = {
  wire: <WirePlane />,
  code: <CodePlane />,
  think: <ThinkPlane />,
};

const frame = "absolute inset-0 overflow-hidden rounded-[14px] border";

/** One outlined sheet: steps forward for its chapter, then becomes an About card. */
function Sheet({
  index,
  active,
  gap,
  beats,
  layout,
  progress,
  children,
}: {
  index: number;
  active: number;
  /** Distance between sheets in px. */
  gap: number;
  beats: Beats;
  layout: Layout;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const own = beats.starts[index] ?? 0;
  const depth = (index + 1) * gap;
  const z = useTransform(progress, (p) => {
    const out = depth * clamp01((p - 0.03) / (beats.open - 0.03));
    const forward = gap * 0.9 * clamp01((p - own) / 0.07);
    return (out + forward) * (1 - spreadAt(p, beats));
  });
  const x = useTransform(progress, (p) => (index - 1) * layout.step * spreadAt(p, beats));
  const card = active >= ABOUT;
  const lit = active === index;
  const feed = feeds[index];
  return (
    <motion.div
      style={{ z, x }}
      className={cn(
        frame,
        "[container-type:inline-size] transition-[opacity,color,border-color,background-color] duration-500",
        active < 0 && "opacity-0",
        active >= 0 && (lit || card ? "opacity-100" : "opacity-25"),
        card
          ? "border-n-2 bg-card text-primary"
          : lit
            ? "border-primary bg-background/60 text-primary"
            : "border-n-4 text-n-4",
      )}
    >
      <div
        className={cn("h-full transition-opacity duration-500", active === SETTLED && "opacity-0")}
      >
        {children}
      </div>
      {feed && beats.spread < 1 && (
        <div
          className={cn(
            "absolute inset-0 flex flex-col p-[6cqw] text-left transition-opacity duration-500",
            active === SETTLED ? "opacity-100" : "opacity-0",
          )}
        >
          <h3 className="font-display text-[6cqw] font-semibold leading-tight text-foreground">
            {feed.label.replace(" —", "")}
          </h3>
          <p className="mt-[3cqw] text-[4.6cqw] leading-[1.5] text-foreground">{feed.body}</p>
        </div>
      )}
    </motion.div>
  );
}

function Picture({ src, shown }: { src: string; shown: boolean }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
        shown ? "opacity-100" : "opacity-0",
      )}
    />
  );
}

/** Words light up one after another when `shown`. */
function Lit({ text, shown, from = 0 }: { text: string; shown: boolean; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          style={{ "--w": from + i } as CSSProperties}
          className={cn("story-word", shown && "is-lit")}
        >
          {w}{" "}
        </span>
      ))}
    </>
  );
}

function ChapterText({ chapter, shown }: { chapter: Chapter; shown: boolean }) {
  const project = chapterProject(chapter);
  const lead = chapter.title.split(" ").length;
  return (
    <div
      className={cn(
        "col-start-1 row-start-1 flex flex-col items-center",
        !shown && "pointer-events-none",
      )}
    >
      <h3 className="display-type text-[clamp(1.75rem,1rem+3vw,3.5rem)] text-foreground">
        <Lit text={chapter.title} shown={shown} />
      </h3>
      <p className="mt-4 max-w-[46ch] text-[length:var(--text-step-0)] leading-relaxed text-foreground [text-wrap:balance]">
        <Lit text={chapter.body} shown={shown} from={lead} />
      </p>
      {project && (
        <button
          type="button"
          tabIndex={shown ? 0 : -1}
          onClick={() => revealProject(project)}
          className={cn(
            "mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-opacity duration-500 hover:underline",
            shown ? "opacity-100 delay-300" : "opacity-0",
          )}
        >
          {chapter.link} <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function PinnedStory({ wide }: { wide: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const beats = wide ? LONG : SHORT;
  const progress = useSectionProgress(track, 0, 1);
  const [active, setActive] = useState(-1);
  const [layout, setLayout] = useState(START);
  const roomy = useMediaQuery("(min-width: 768px)");
  useMotionValueEvent(progress, "change", (p) => setActive(chapterAt(p, beats)));

  useLayoutEffect(() => {
    const st = stage.current;
    const sk = stack.current;
    const hd = head.current;
    // The perspective box around the stack, whose offset is measured from the stage.
    const box = sk?.parentElement;
    if (!wide || !st || !sk || !hd || !box) return;
    const measure = () => {
      const style = getComputedStyle(st);
      // Same width as `container-x`, so the cards line up with the page below.
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const inner = Math.min(87.5 * rem, st.clientWidth) - 2 * parseFloat(style.paddingLeft);
      const room = st.clientHeight - NAV - hd.offsetHeight - 40 - 32;
      const card = Math.min((inner - 2 * CARD_GAP) / 3, room / 0.75);
      const high = card * 0.75;
      const top = NAV + (st.clientHeight - NAV - hd.offsetHeight - 40 - high) / 2;
      const scale = card / sk.offsetWidth;
      setLayout({
        scale,
        step: (card + CARD_GAP) / scale,
        drop: top + hd.offsetHeight + 40 + high / 2 - (box.offsetTop + sk.offsetHeight / 2),
        head: top,
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(st);
    ro.observe(hd);
    return () => ro.disconnect();
  }, [wide]);

  const opened = (p: number) => clamp01(p / beats.open);
  const scale = useTransform(progress, (p) =>
    mix(mix(1.4, 0.92, opened(p)), layout.scale, spreadAt(p, beats)),
  );
  const y = useTransform(progress, (p) => {
    const h = stack.current?.offsetHeight ?? 0;
    return mix(h * 0.22 * (1 - opened(p)), layout.drop, spreadAt(p, beats));
  });
  // The stack shows one side, swings to the other for the last chapter, then turns flat.
  const [a, b, c] = beats.starts;
  const turn = useTransform(progress, [0.02, a, b, c, c + 0.12, 1], [0, -34, -28, -24, 24, 28]);
  const rotateY = useTransform(() => turn.get() * (1 - spreadAt(progress.get(), beats)));
  const rotateX = useTransform(progress, (p) => 7 * opened(p) * (1 - spreadAt(p, beats)));
  const photo = useTransform(progress, (p) => mix(1, 0.8, opened(p)) * (1 - spreadAt(p, beats)));

  return (
    <div ref={track} className={cn("relative", wide ? "h-[340svh]" : "h-[290svh]")}>
      <div
        ref={stage}
        className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-[6svh] overflow-hidden px-[var(--gutter)] pt-16"
      >
        {wide && (
          <div
            ref={head}
            style={{ top: layout.head }}
            className="absolute inset-x-[var(--gutter)] text-center"
          >
            <p
              className={cn(
                "telemetry text-muted-foreground transition-opacity duration-500",
                active === SETTLED ? "opacity-100" : "opacity-0",
              )}
            >
              ABOUT ME
            </p>
            <h2
              id="about-title"
              className="display-type mt-3 text-[clamp(1.6rem,0.6rem+2.3vw,3rem)] text-foreground"
            >
              <Lit text="How I think & what drives me" shown={active === SETTLED} />
            </h2>
            <p className="mx-auto mt-4 max-w-[78ch] text-[length:var(--text-step-0)] leading-relaxed text-foreground [text-wrap:balance]">
              <Lit text={intro} shown={active === SETTLED} from={6} />
            </p>
          </div>
        )}
        <div className="[perspective:1300px]">
          <motion.div
            ref={stack}
            style={{ scale, y, rotateX, rotateY }}
            className="relative aspect-[4/3] w-[min(58vw,46svh,520px)] [transform-style:preserve-3d]"
          >
            <motion.div style={{ opacity: photo }} className={cn(frame, "border-border bg-card")}>
              <img
                src={portraitAsset.url}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
              />
              {chapters.map((ch, i) => {
                const src = projectImages[ch.image];
                return typeof src === "string" ? (
                  <Picture key={ch.key} src={src} shown={active === i} />
                ) : null;
              })}
            </motion.div>
            {chapters.map((ch, i) => (
              <Sheet
                key={ch.key}
                index={i}
                active={active}
                gap={roomy ? 66 : 30}
                beats={beats}
                layout={layout}
                progress={progress}
              >
                {art[ch.key]}
              </Sheet>
            ))}
          </motion.div>
        </div>
        <div className="grid min-h-[13rem] w-full text-center">
          {chapters.map((ch, i) => (
            <ChapterText key={ch.key} chapter={ch} shown={active === i} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Reduced motion: the same three parts, side by side and still. */
function StillStory() {
  return (
    <div className="container-x grid gap-10 py-24 md:grid-cols-3">
      {chapters.map((c) => (
        <div key={c.key}>
          <div
            aria-hidden="true"
            className="aspect-[4/3] rounded-[14px] border border-primary text-primary"
          >
            {art[c.key]}
          </div>
          <div className="mt-6 grid text-center">
            <ChapterText chapter={c} shown />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The headline, taken apart: my photo splits into the three layers of how I work. */
export function Story() {
  const reduced = usePrefersReducedMotion();
  const wide = useWideStory();
  return (
    <section aria-label="What I do" className="relative bg-background">
      {reduced ? <StillStory /> : <PinnedStory key={String(wide)} wide={wide} />}
    </section>
  );
}
