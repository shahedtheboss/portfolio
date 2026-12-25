import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, Check, Share2 } from "lucide-react";

import { Button } from "@/components/motion/Button";
import { scrollToTarget } from "@/hooks/useLenis";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

import { shareText, useRoom, type Steer } from "./useRoom";
import { HALF, type Pt, type Wall } from "./world";

const STEER: Record<string, Steer> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "forward",
  a: "left",
  d: "right",
  w: "forward",
};
const NUDGE: Record<string, Pt> = {
  ArrowLeft: [-0.2, 0],
  ArrowRight: [0.2, 0],
  ArrowUp: [0, 0.2],
  ArrowDown: [0, -0.2],
};
const PADS = [
  { key: "left", label: "Turn left", Icon: ArrowLeft },
  { key: "forward", label: "Drive forward", Icon: ArrowUp },
  { key: "right", label: "Turn right", Icon: ArrowRight },
] as const;

/** Small robot room under the navigation study. Still until the visitor starts it. */
export function RobotLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const room = useRoom(canvas);
  const from = useRef<Pt | null>(null);
  const [shared, setShared] = useState(false);
  const { mode, result } = room;
  const racing = mode === "race" && !result;

  useEffect(() => setShared(false), [result]);

  const at = (e: PointerEvent<HTMLCanvasElement>): Pt => {
    const b = e.currentTarget.getBoundingClientRect();
    const k = b.width / (HALF * 2 + 0.1);
    return [(e.clientX - b.left - b.width / 2) / k, (b.height / 2 - (e.clientY - b.top)) / k];
  };
  const box = (a: Pt, b: Pt): Wall => [
    Math.max(-HALF, Math.min(a[0], b[0])),
    Math.max(-HALF, Math.min(a[1], b[1])),
    Math.min(HALF, Math.max(a[0], b[0], Math.min(a[0], b[0]) + 0.1)),
    Math.min(HALF, Math.max(a[1], b[1], Math.min(a[1], b[1]) + 0.1)),
  ];
  const dragged = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.18;

  const onKey = (e: KeyboardEvent, down: boolean) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const steer = STEER[key];
    const nudge = NUDGE[key];
    if (racing && steer) {
      e.preventDefault();
      room.steer(steer, down);
    } else if (mode === "explore" && nudge) {
      e.preventDefault();
      if (down) room.nudgeGoal(nudge[0], nudge[1]);
    }
  };

  const race = () => {
    void room.startRace();
    canvas.current?.focus({ preventScroll: true });
    // On a phone the button sits below the room: bring the room and its controls back into view.
    if (window.matchMedia("(pointer: coarse)").matches && canvas.current)
      scrollToTarget(canvas.current);
  };

  const share = async () => {
    if (!result) return;
    const text = shareText(result);
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      await navigator.share({ text }).catch(() => undefined);
      return;
    }
    setShared(await copyText(text));
  };

  return (
    <div
      id="lab"
      className="grid scroll-mt-24 gap-8 py-16 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-14 md:py-24"
    >
      <div className="w-full max-w-[22rem] justify-self-center">
        <canvas
          ref={canvas}
          tabIndex={mode === "idle" ? -1 : 0}
          role={mode === "idle" ? "img" : "application"}
          aria-label={
            mode === "race"
              ? "Race room. Steer with the arrow keys."
              : mode === "explore"
                ? "Robot room. Click to move the goal, drag to add a wall, or use the arrow keys to move the goal."
                : "A robot in a walled room, seen from above, with its laser readings"
          }
          data-cursor="default"
          onKeyDown={(e) => onKey(e, true)}
          onKeyUp={(e) => onKey(e, false)}
          onBlur={() => PADS.forEach((p) => room.steer(p.key, false))}
          onPointerDown={(e) => {
            if (mode !== "explore" || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            from.current = at(e);
          }}
          onPointerMove={(e) => {
            const a = from.current;
            if (!a) return;
            const b = at(e);
            room.setDraft(dragged(a, b) ? box(a, b) : null);
          }}
          onPointerUp={(e) => {
            const a = from.current;
            from.current = null;
            if (!a) return;
            const b = at(e);
            room.setDraft(null);
            if (dragged(a, b)) room.addWall(box(a, b));
            else room.setGoal(b);
          }}
          onPointerCancel={() => {
            from.current = null;
            room.setDraft(null);
          }}
          className={cn("block aspect-square w-full", mode === "explore" && "touch-none")}
        />
        {racing && (
          <div className="mt-3 flex gap-2 [@media(pointer:fine)]:hidden">
            {PADS.map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                aria-label={label}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  room.steer(key, true);
                }}
                onPointerUp={() => room.steer(key, false)}
                onPointerCancel={() => room.steer(key, false)}
                onContextMenu={(e) => e.preventDefault()}
                className="flex h-14 flex-1 touch-none select-none items-center justify-center border border-n-2 text-foreground active:border-primary active:text-primary"
              >
                <Icon size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <h3 className="font-display text-xl font-semibold leading-tight text-foreground md:text-2xl">
          Try the navigation problem yourself
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          The robot senses the room with 50 laser beams. Put walls in its way, or race a small
          trained network to the goal. You can see the whole room. It only gets the distances.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="ghost" onClick={room.explore} aria-pressed={mode === "explore"}>
            {mode === "explore" ? "Drive again" : "Block its way"}
          </Button>
          <Button variant="ghost" onClick={race} aria-pressed={mode === "race"}>
            {mode === "race" ? "New race" : "Race it"}
          </Button>
          {mode === "explore" && room.extraWalls > 0 && (
            <Button variant="ghost" onClick={room.clearWalls}>
              Clear my walls
            </Button>
          )}
        </div>

        <div role="status" className="mt-5 min-h-[3rem] text-sm text-foreground">
          {result ? (
            <p>
              {result.won ? "You won. " : "The robot won. "}
              <span className="tabular-nums">
                {result.you.toFixed(1)} s for you, {result.robot.toFixed(1)} s for the robot.
              </span>
            </p>
          ) : (
            room.message && <p>{room.message}</p>
          )}
          {mode === "explore" && (
            <p className="mt-1 text-muted-foreground">
              Click to move the goal. Drag to add a wall.
            </p>
          )}
          {racing && (
            <p className="mt-1 hidden text-muted-foreground [@media(pointer:fine)]:block">
              You are the plain robot. Steer with the arrow keys or W, A and D.
            </p>
          )}
        </div>

        {result && (
          <Button variant="ghost" onClick={share} className="mt-3 self-start">
            {shared ? <Check size={14} /> : <Share2 size={14} />}
            {shared ? "Result copied" : "Share result"}
          </Button>
        )}

        <p className="mt-auto max-w-xl pt-6 text-xs leading-relaxed text-muted-foreground">
          A simplified copy of one room from the study. Routes around your walls use A*. The racer
          was trained for this page and is not a model or result from the paper. You race at the
          same speed limits, on courses it is able to finish.
        </p>
      </div>
    </div>
  );
}
