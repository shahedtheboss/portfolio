import { useRef, type CSSProperties, type RefObject } from "react";
import { motion } from "motion/react";

import type { Certification } from "@/data/portfolio";
import { certificationMedia } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Left, top and width in percent of the table's width, then rotation in degrees. */
export type Spot = readonly [x: number, y: number, w: number, turn: number];

type CertPrintProps = {
  item: Certification;
  index: number;
  style: CSSProperties;
  /** Offset to the middle of the table, in percent of the print's own size. */
  from: { x: string; y: string };
  turn: number;
  /** Which top corner the label sits on, so a neighbour never covers it. */
  labelLeft: boolean;
  hidden: boolean;
  reduced: boolean;
  draggable: boolean;
  table: RefObject<HTMLElement | null>;
  onOpen: () => void;
  onLift: () => void;
  className?: string;
};

/** One certificate on the table: dealt from the middle, then free to pick up, move or open. */
export function CertPrint({
  item,
  index,
  style,
  from,
  turn,
  labelLeft,
  hidden,
  reduced,
  draggable,
  table,
  onOpen,
  onLift,
  className,
}: CertPrintProps) {
  const media = certificationMedia[item.key];
  /** A drag ends in a click on the same button; that click must not open the viewer. */
  const moved = useRef(false);

  const body = (
    <>
      <img
        src={media.thumb}
        alt=""
        width={media.width}
        height={media.height}
        loading="lazy"
        draggable={false}
        className="block h-auto w-full"
      />
      <span className="block px-1 pb-1 pt-2.5">
        <span className="block font-display text-[0.8125rem] font-semibold leading-tight text-foreground lg:text-sm">
          {item.title}
        </span>
        <span className="mt-1 block text-[0.6875rem] leading-snug text-muted-foreground lg:text-xs">
          {item.award}
        </span>
      </span>
      {item.highlight && (
        <span
          className={cn(
            "absolute -top-3 bg-foreground px-2.5 py-1 font-display text-xs font-bold text-background shadow-lg lg:text-sm",
            labelLeft ? "-left-1 -rotate-3 md:-left-2" : "right-0 rotate-3",
          )}
        >
          {item.highlight}
        </span>
      )}
    </>
  );
  const sheet =
    "relative block w-full select-none border border-n-2 bg-card p-1.5 text-left shadow-[0_24px_50px_-16px_rgb(0_0_0/0.7)] lg:p-2";

  return (
    <li style={style} className={cn("absolute hover:!z-50 focus-within:!z-50", className)}>
      <motion.div
        initial={false}
        animate={
          hidden
            ? { x: from.x, y: from.y, rotate: turn * 6, scale: 0.7, opacity: 0 }
            : { x: "0%", y: "0%", rotate: 0, scale: 1, opacity: 1 }
        }
        transition={
          hidden || reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 90, damping: 15, delay: 0.1 + index * 0.11 }
        }
      >
        <motion.div
          drag={draggable}
          dragConstraints={table}
          dragElastic={0.15}
          dragMomentum={!reduced}
          dragTransition={{ power: 0.06, timeConstant: 160 }}
          initial={false}
          animate={{ rotate: turn }}
          whileHover={reduced ? {} : { rotate: 0, scale: 1.07 }}
          whileDrag={reduced ? {} : { rotate: turn / 2, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onPointerDown={() => {
            moved.current = false;
            onLift();
          }}
          onDragStart={() => {
            moved.current = true;
          }}
        >
          <button
            type="button"
            id={`cert-${item.key}`}
            onClick={(e) => {
              // Keyboard clicks have no pointer press before them, so detail is 0.
              if (e.detail === 0 || !moved.current) onOpen();
            }}
            aria-haspopup="dialog"
            aria-label={`Open ${item.title}, ${item.award}`}
            data-cursor="image"
            className={sheet}
          >
            {body}
          </button>
        </motion.div>
      </motion.div>
    </li>
  );
}
