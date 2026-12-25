import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import { SITE_URL } from "@/lib/site";

import { drawScene, type Scene } from "./draw";
import {
  CRASH,
  HALF,
  MOVES,
  REACH,
  ROOM,
  STEP,
  choose,
  clearance,
  dist,
  drive,
  finishTime,
  follow,
  makeCourse,
  plan,
  type Course,
  type Net,
  type Pose,
  type Pt,
  type Wall,
} from "./world";

export type Mode = "idle" | "explore" | "race";
export type Steer = "left" | "right" | "forward";
export type Result = { won: boolean; you: number; robot: number };

const EXPLORE_RATE = 4;
const RACE_RATE = 3;
const HOME: Pose = { x: -0.2, y: 0.2, a: 0 };
const FIRST_GOAL: Pt = [1.75, -1];

type Race = Course & {
  net: Net;
  /** Clock starts on the visitor's first move. */
  started: boolean;
  t: number;
  robotTime: number;
  /** Pose at the last decision, and the move being carried out since. */
  base: Pose;
  move: readonly [number, number];
  since: number;
  you: Pose;
  trail: { robot: Pt[]; you: Pt[] };
};

const push = (trail: Pt[], s: Pose) => {
  const last = trail[trail.length - 1];
  if (!last || dist(s, last) > 0.04) trail.push([s.x, s.y]);
};

/** Runs the room: one animation loop that sleeps when nothing moves or the panel is off screen. */
export function useRoom(canvas: RefObject<HTMLCanvasElement | null>) {
  const [mode, setMode] = useState<Mode>("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [extraWalls, setExtraWalls] = useState(0);

  const modeRef = useRef<Mode>("idle");
  const robot = useRef<Pose>(HOME);
  const goal = useRef<Pt>(FIRST_GOAL);
  const added = useRef<Wall[]>([]);
  const draft = useRef<Wall | null>(null);
  const route = useRef<Pt[] | null>(null);
  const corner = useRef(1);
  const race = useRef<Race | null>(null);
  const held = useRef(new Set<Steer>());
  const frame = useRef(0);
  const visible = useRef(true);
  const finished = useRef(false);
  const alive = useRef(true);

  const walls = () => [...ROOM, ...added.current];

  const draw = useCallback(() => {
    const cv = canvas.current;
    if (!cv) return;
    const r = race.current;
    let scene: Scene;
    if (modeRef.current === "race" && r) {
      const [v, w] = r.move;
      scene = {
        walls: r.walls,
        goal: r.goal,
        robot: drive(r.base, v, w, r.since),
        you: r.you,
        trails: r.trail,
      };
    } else {
      scene = {
        walls: [...ROOM, ...added.current],
        goal: goal.current,
        robot: robot.current,
        route: route.current && [
          [robot.current.x, robot.current.y],
          ...route.current.slice(corner.current),
        ],
        draft: draft.current,
      };
    }
    drawScene(cv, scene);
  }, [canvas]);

  /** Advance by real seconds. Returns true while something still moves. */
  const advance = useCallback((real: number) => {
    if (modeRef.current === "explore") {
      if (!route.current) return false;
      let left = real * EXPLORE_RATE;
      while (left > 0) {
        const dt = Math.min(left, 0.04);
        left -= dt;
        [robot.current, corner.current] = follow(robot.current, route.current, corner.current, dt);
        if (dist(robot.current, goal.current) < 0.06) {
          route.current = null;
          setMessage("Arrived. Click anywhere to send it somewhere else.");
          return false;
        }
      }
      return true;
    }
    const r = race.current;
    if (modeRef.current !== "race" || !r) return false;
    const keys = held.current;
    if (!r.started) return false;
    let left = real * RACE_RATE;
    while (left > 0) {
      const dt = Math.min(left, 0.03);
      left -= dt;
      r.t += dt;
      if (r.t < r.robotTime) {
        r.since += dt;
        if (r.since >= STEP) {
          r.base = drive(r.base, r.move[0], r.move[1], STEP);
          r.since -= STEP;
          r.move = choose(r.net, r.base, r.goal, r.walls);
        }
        push(r.trail.robot, r.base);
      } else if (r.move !== STILL) {
        r.base = drive(r.base, r.move[0], r.move[1], STEP);
        r.since = 0;
        r.move = STILL;
        setMessage("The robot got there first. You can still finish.");
      }
      const turn = +keys.has("left") - +keys.has("right");
      const [v, w] = keys.has("forward")
        ? turn
          ? [MOVES[3][0], MOVES[3][1] * turn]
          : MOVES[0]
        : turn
          ? [MOVES[5][0], MOVES[5][1] * turn]
          : STILL;
      r.you = drive(r.you, v, w, dt);
      push(r.trail.you, r.you);
      if (clearance(r.you.x, r.you.y, r.walls) <= CRASH) {
        r.you = { ...r.start };
        r.trail.you = [];
        setMessage("Crashed. You are back at the start and the clock is still running.");
      }
      if (dist(r.you, r.goal) <= REACH) {
        const you = r.t / RACE_RATE;
        const bot = r.robotTime / RACE_RATE;
        setResult({ won: you < bot, you, robot: bot });
        held.current.clear();
        finished.current = true; // the finished race stays on screen
        return false;
      }
    }
    return true;
  }, []);

  /** Wake the loop; it stops by itself when `advance` says nothing moves. */
  const wake = useCallback(() => {
    if (frame.current || !alive.current) return;
    let last = performance.now();
    const loop = (now: number) => {
      frame.current = 0;
      if (!alive.current) return;
      const moving =
        !finished.current && visible.current && advance(Math.min((now - last) / 1000, 0.1));
      last = now;
      draw();
      if (moving) frame.current = requestAnimationFrame(loop);
    };
    frame.current = requestAnimationFrame(loop);
  }, [advance, draw]);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    alive.current = true;
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(cv);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const seen = new IntersectionObserver(([entry]) => {
      visible.current = entry?.isIntersecting ?? true;
      if (visible.current) wake();
    });
    seen.observe(cv);
    return () => {
      alive.current = false;
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      resize.disconnect();
      theme.disconnect();
      seen.disconnect();
    };
  }, [canvas, draw, wake]);

  const replan = useCallback(() => {
    route.current = plan(robot.current, goal.current, walls());
    corner.current = 1;
    setMessage(
      route.current
        ? "Planning around the walls and driving."
        : "No way through. Clear a wall or move the goal.",
    );
    wake();
  }, [wake]);

  const go = (next: Mode) => {
    modeRef.current = next;
    finished.current = false;
    setMode(next);
    setResult(null);
  };

  const explore = useCallback(() => {
    race.current = null;
    go("explore");
    replan();
  }, [replan]);

  const startRace = useCallback(async () => {
    route.current = null;
    setMessage("Setting up a course.");
    go("race");
    race.current = null;
    const net: Net = (await import("./policy.json")).default;
    if (!alive.current || modeRef.current !== "race") return;
    const course = makeCourse(net);
    race.current = {
      ...course,
      net,
      started: false,
      t: 0,
      robotTime: finishTime(net, course.start, course.goal, course.walls) ?? 60,
      base: course.start,
      move: choose(net, course.start, course.goal, course.walls),
      since: 0,
      you: course.start,
      trail: { robot: [], you: [] },
    };
    held.current.clear();
    setMessage("Reach the ring first. The clock starts when you move.");
    draw();
  }, [draw]);

  const steer = useCallback(
    (key: Steer, down: boolean) => {
      const r = race.current;
      if (down && r && !r.started) {
        r.started = true;
        setMessage("Go!");
      }
      if (down) held.current.add(key);
      else held.current.delete(key);
      if (down) wake();
    },
    [wake],
  );

  const setGoal = useCallback(
    (p: Pt) => {
      const at: Pt = [Math.max(-HALF, Math.min(HALF, p[0])), Math.max(-HALF, Math.min(HALF, p[1]))];
      if (clearance(at[0], at[1], walls()) < 0.16) {
        setMessage("Too close to a wall. Pick an open spot.");
        return;
      }
      goal.current = at;
      replan();
    },
    [replan],
  );

  const setDraft = useCallback(
    (w: Wall | null) => {
      draft.current = w;
      if (!frame.current) draw();
    },
    [draw],
  );

  const addWall = useCallback(
    (w: Wall) => {
      const { x, y } = robot.current;
      if (clearance(x, y, [w]) < 0.2 || clearance(goal.current[0], goal.current[1], [w]) < 0.16) {
        setMessage("That wall would cover the robot or the goal.");
        draw();
        return;
      }
      added.current = [...added.current, w];
      setExtraWalls(added.current.length);
      replan();
    },
    [draw, replan],
  );

  const clearWalls = useCallback(() => {
    added.current = [];
    setExtraWalls(0);
    replan();
  }, [replan]);

  const nudgeGoal = useCallback(
    (dx: number, dy: number) => setGoal([goal.current[0] + dx, goal.current[1] + dy]),
    [setGoal],
  );

  return {
    mode,
    message,
    result,
    extraWalls,
    explore,
    startRace,
    steer,
    setGoal,
    nudgeGoal,
    setDraft,
    addWall,
    clearWalls,
  };
}

const STILL = [0, 0] as const;

export const shareText = (r: Result) =>
  `${
    r.won
      ? `I beat Shahdath's robot by ${(r.robot - r.you).toFixed(1)} s`
      : `Shahdath's robot beat me by ${(r.you - r.robot).toFixed(1)} s`
  }: ${r.you.toFixed(1)} s against ${r.robot.toFixed(1)} s. Your turn: ${SITE_URL}/#lab`;
