import { describe, expect, it } from "vitest";

import policy from "@/components/lab/policy.json";
import {
  CRASH,
  REACH,
  ROOM,
  clearance,
  dist,
  finishTime,
  follow,
  makeCourse,
  plan,
  scan,
  type Pose,
  type Pt,
  type Wall,
} from "@/components/lab/world";

const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

describe("robot lab", () => {
  it("measures a wall straight ahead", () => {
    const wall: Wall = [1, -1, 1.2, 1];
    const front = scan({ x: 0, y: 0, a: -Math.PI / 50 }, [wall])[0];
    expect(front).toBeCloseTo(1, 5);
  });

  it("drives planned routes to the goal without touching a wall", () => {
    const random = seeded(7);
    const spot = (): Pt => {
      for (;;) {
        const p: Pt = [(random() * 2 - 1) * 2, (random() * 2 - 1) * 2];
        if (clearance(p[0], p[1], ROOM) > 0.24) return p;
      }
    };
    for (let k = 0; k < 40; k++) {
      const [x, y] = spot();
      const goal = spot();
      let s: Pose = { x, y, a: random() * 6 };
      const route = plan(s, goal, ROOM);
      expect(route).not.toBeNull();
      let at = 1;
      let t = 0;
      for (; dist(s, goal) > 0.06 && t < 200; t += 0.05) {
        [s, at] = follow(s, route!, at, 0.05);
        expect(clearance(s.x, s.y, ROOM)).toBeGreaterThan(CRASH);
      }
      expect(t).toBeLessThan(200);
    }
  });

  it("reports no route when the goal is walled off", () => {
    expect(plan({ x: -2, y: 0 }, [2, -1], [...ROOM, [0.2, -2.345, 0.4, 2.345]])).toBeNull();
  });

  it("only offers races the trained robot can finish", () => {
    const random = seeded(42);
    for (let k = 0; k < 15; k++) {
      const { start, goal, walls } = makeCourse(policy, random);
      expect(finishTime(policy, start, goal, walls)).not.toBeNull();
      expect(dist(start, goal)).toBeGreaterThan(REACH);
    }
  });
});
