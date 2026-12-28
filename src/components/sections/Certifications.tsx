import { useCallback, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "motion/react";

import { SectionHeader } from "@/components/motion/SectionHeader";
import { useReveal } from "@/components/motion/useReveal";
import { certifications, type Certification } from "@/data/portfolio";
import { useRichPointer } from "@/hooks/useFinePointer";
import { useIsClient } from "@/hooks/useIsClient";

import { CertPrint, type Spot } from "./certifications/CertPrint";
import { CertViewer } from "./certifications/CertViewer";
import { useMinWidth } from "./journey/useWaypoints";

/** Table height as a share of its width. */
const WIDE = 0.6;
const NARROW = 2.62;

/** Hand-placed spots: [wide screens, phones]. */
const SPOTS: Record<Certification["key"], [Spot, Spot]> = {
  mlContest: [
    [2.5, 3, 28, -4],
    [2, 2, 58, -4],
  ],
  iccit2026: [
    [28, 1.5, 29, 2],
    [40, 34, 58, 3],
  ],
  aiBuildersHackathon: [
    [54.5, 4, 21, -3],
    [3, 74, 50, -3],
  ],
  pytorchBootcamp: [
    [75, 2, 23.5, 4],
    [43, 101, 55, 4],
  ],
  industrialAutomation: [
    [27.5, 32, 22, -3],
    [2, 126, 52, 2],
  ],
  sciblitz: [
    [4, 31, 25, 3],
    [44, 153, 54, -4],
  ],
  mieRobolution: [
    [75, 30, 22, -4],
    [2, 180, 52, -2],
  ],
  datathon: [
    [48, 29, 28.5, 2],
    [40, 208, 58, 3],
  ],
};

/** Bottom to top on wide screens: each print covers its left neighbour's edge, never a title. */
const WIDE_PILE: Certification["key"][] = [
  "sciblitz",
  "industrialAutomation",
  "datathon",
  "mieRobolution",
  "mlContest",
  "iccit2026",
  "aiBuildersHackathon",
  "pytorchBootcamp",
];

function place(item: Certification, z: number): CSSProperties {
  const [wide, narrow] = SPOTS[item.key];
  return {
    "--x": `${wide[0]}%`,
    "--y": `${wide[1] / WIDE}%`,
    "--w": `${wide[2]}%`,
    "--mx": `${narrow[0]}%`,
    "--my": `${narrow[1] / NARROW}%`,
    "--mw": `${narrow[2]}%`,
    zIndex: z,
  } as CSSProperties;
}

export function Certifications() {
  const client = useIsClient();
  const mouse = useRichPointer();
  const { ref, hidden, reduced } = useReveal<HTMLUListElement>(0.2);
  const wide = useMinWidth(768);
  /** Prints the visitor has picked up, latest last: they stay on top. */
  const [lifted, setLifted] = useState<Certification["key"][]>([]);
  const [viewing, setViewing] = useState<number | null>(null);
  const item = viewing === null ? undefined : certifications[viewing];

  const close = useCallback(() => {
    setViewing(null);
    // Return to the certificate last shown.
    if (item)
      requestAnimationFrame(() =>
        document.getElementById(`cert-${item.key}`)?.focus({ preventScroll: true }),
      );
  }, [item]);
  const step = useCallback(
    (d: number) =>
      setViewing((cur) =>
        cur === null ? cur : (cur + d + certifications.length) % certifications.length,
      ),
    [],
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="expand-in relative scroll-mt-20 overflow-x-clip border-t border-border bg-surface py-24 md:py-32"
    >
      <div className="container-x">
        <SectionHeader
          index="06"
          id="certifications-title"
          eyebrow="CERTIFICATIONS"
          title="Recognition, Training & Competition"
          className="mb-6 md:mb-8"
        />
        <p className="mb-10 text-base text-muted-foreground md:text-lg">
          {mouse
            ? "Pick one up and move it around, or click to read it."
            : "Tap any of them to read it."}
        </p>
      </div>
      <ul
        ref={ref}
        className="relative mx-auto aspect-[1/2.62] w-full max-w-[1800px] md:aspect-[1/0.6]"
      >
        {certifications.map((c, i) => {
          const [x, y, w, turn] = SPOTS[c.key][0];
          const base = wide ? WIDE_PILE.indexOf(c.key) : certifications.length - 1 - i;
          const up = lifted.indexOf(c.key);
          return (
            <CertPrint
              // A new layout starts from its own spots, not from where things were dragged.
              key={`${c.key}-${wide ? "wide" : "narrow"}`}
              item={c}
              index={i}
              style={place(c, up < 0 ? base + 1 : 10 + up)}
              from={{
                x: `${((50 - x - w / 2) / w) * 100}%`,
                y: `${((WIDE * 50 - y - w * 0.45) / (w * 0.9)) * 100}%`,
              }}
              turn={turn}
              labelLeft={wide || SPOTS[c.key][1][0] < 30}
              hidden={hidden}
              reduced={reduced}
              draggable={mouse}
              table={ref}
              onOpen={() => setViewing(i)}
              onLift={() => setLifted((p) => [...p.filter((k) => k !== c.key), c.key])}
              className="left-[var(--mx)] top-[var(--my)] w-[var(--mw)] md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)]"
            />
          );
        })}
      </ul>
      {client &&
        createPortal(
          <AnimatePresence>
            {item && viewing !== null && (
              <CertViewer
                key="viewer"
                item={item}
                index={viewing}
                total={certifications.length}
                reduced={reduced}
                onClose={close}
                onStep={step}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
