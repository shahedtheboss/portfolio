/**
 * The lab's room, laser and planners. Pure functions, no DOM.
 * Room, laser, moves and thresholds follow the walled world of the turtle-bot-research study,
 * with simplified physics: the robot follows each velocity command exactly.
 */
export type Pt = readonly [x: number, y: number];
export type Pose = { x: number; y: number; a: number };
/** Axis-aligned wall: x0, y0, x1, y1 in metres. */
export type Wall = readonly [number, number, number, number];

export const HALF = 2.345;
export const BEAMS = 50;
export const MAX_RANGE = 3.5;
/** Seconds between two decisions of the trained network. */
export const STEP = 0.5;
/** Closer than this to anything is a crash. */
export const CRASH = 0.15;
export const REACH = 0.2;
export const BODY = 0.105;

export const ROOM: Wall[] = [
  [-2.5, -1.575, -1.5, -1.425],
  [-0.575, -2.5, -0.425, -1.5],
  [0.925, -1.5, 1.075, -0.5],
  [1.125, 1.4, 1.275, 2.4],
  [1.4, 0.325, 2.4, 0.475],
  [-1, 1.425, 0, 1.575],
  [-1.275, -0.41, -1.125, 0.59],
];

/** The seven velocity commands: [m/s, rad/s]. Racers share them, so neither side is faster. */
export const MOVES = [
  [0.15, 0],
  [0.11, 0.4],
  [0.11, -0.4],
  [0.08, 0.8],
  [0.08, -0.8],
  [0.02, 1],
  [0.02, -1],
] as const;

export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export const dist = (a: { x: number; y: number }, g: Pt) => Math.hypot(g[0] - a.x, g[1] - a.y);

function ray(x: number, y: number, a: number, walls: readonly Wall[]) {
  const dx = Math.cos(a) || 1e-9;
  const dy = Math.sin(a) || 1e-9;
  let t = Math.min(
    MAX_RANGE,
    ((dx > 0 ? HALF : -HALF) - x) / dx,
    ((dy > 0 ? HALF : -HALF) - y) / dy,
  );
  for (const [x0, y0, x1, y1] of walls) {
    const ax = (x0 - x) / dx;
    const bx = (x1 - x) / dx;
    const ay = (y0 - y) / dy;
    const by = (y1 - y) / dy;
    const near = Math.max(Math.min(ax, bx), Math.min(ay, by));
    const far = Math.min(Math.max(ax, bx), Math.max(ay, by));
    if (near <= far && far > 0 && near < t) t = Math.max(near, 0);
  }
  return t;
}

/** One laser sweep: 50 distances, counter-clockwise from the robot's heading. */
export const scan = (s: Pose, walls: readonly Wall[]) =>
  Array.from({ length: BEAMS }, (_, i) =>
    ray(s.x, s.y, s.a + ((i + 0.5) * 2 * Math.PI) / BEAMS, walls),
  );

/** Distance from a point to the nearest wall. */
export function clearance(x: number, y: number, walls: readonly Wall[]) {
  let d = Math.min(HALF - Math.abs(x), HALF - Math.abs(y));
  for (const [x0, y0, x1, y1] of walls)
    d = Math.min(d, Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)));
  return d;
}

export function drive(s: Pose, v: number, w: number, dt: number): Pose {
  const mid = s.a + (w * dt) / 2;
  return {
    x: s.x + v * dt * Math.cos(mid),
    y: s.y + v * dt * Math.sin(mid),
    a: wrap(s.a + w * dt),
  };
}

/* ───────── Trained network: 52 inputs, two hidden layers of 64, 7 moves ───────── */

/** [W1, b1, W2, b2, W3, b3], weights stored row by row. */
export type Net = number[][];

export function choose(net: Net, s: Pose, goal: Pt, walls: readonly Wall[]) {
  let h = [
    ...scan(s, walls).map((d) => d / MAX_RANGE),
    Math.min(dist(s, goal) / 5, 1),
    wrap(Math.atan2(goal[1] - s.y, goal[0] - s.x) - s.a) / Math.PI,
  ];
  for (let layer = 0; layer < 3; layer++) {
    const w = net[layer * 2] ?? [];
    const b = net[layer * 2 + 1] ?? [];
    const last = layer === 2;
    h = b.map((bias, i) => {
      let z = bias;
      for (let j = 0; j < h.length; j++) z += (w[i * h.length + j] ?? 0) * (h[j] ?? 0);
      return !last && z < 0 ? 0 : z;
    });
  }
  return MOVES[h.indexOf(Math.max(...h))] ?? MOVES[0];
}

/** Seconds the network needs from `start` to `goal`, or null if it crashes or wanders too long. */
export function finishTime(net: Net, start: Pose, goal: Pt, walls: readonly Wall[], limit = 90) {
  let s = start;
  for (let t = 0; t < limit; t += STEP) {
    const [v, w] = choose(net, s, goal, walls);
    s = drive(s, v, w, STEP);
    if (clearance(s.x, s.y, walls) <= CRASH) return null;
    if (dist(s, goal) <= REACH) return t + STEP;
  }
  return null;
}

export type Course = { start: Pose; goal: Pt; walls: Wall[] };

/** A new race: same room, 0 to 2 extra blocks, start and goal far apart, and one the robot can finish. */
export function makeCourse(net: Net, random: () => number = Math.random): Course {
  const point = (gap: number, walls: readonly Wall[]): Pt => {
    for (let i = 0; i < 400; i++) {
      const x = (random() * 2 - 1) * 2.05;
      const y = (random() * 2 - 1) * 2.05;
      if (clearance(x, y, walls) > gap) return [x, y];
    }
    return [0, 0];
  };
  for (let tries = 0; tries < 120; tries++) {
    const walls = [...ROOM];
    for (let n = Math.floor(random() * 3); n > 0; n--) {
      const [x, y] = point(0.45, walls);
      walls.push([x - 0.14, y - 0.14, x + 0.14, y + 0.14]);
    }
    const [x, y] = point(0.3, walls);
    const goal = point(0.3, walls);
    if (dist({ x, y }, goal) < 2.4) continue;
    const start = { x, y, a: Math.round(random() * 4) * (Math.PI / 2) };
    const time = finishTime(net, start, goal, walls);
    if (time !== null && time > 16 && time < 60) return { start, goal, walls };
  }
  return { start: { x: 0, y: 0, a: 0 }, goal: [1.75, -1], walls: [...ROOM] };
}

/* ───────── A* route planner for the free-play room ───────── */

const N = 60;
const CELL = (HALF * 2) / N;
/** Planned routes keep a little more room than the crash distance. */
const MARGIN = CRASH + 0.04;

const toCell = (v: number) => Math.min(N - 1, Math.max(0, Math.floor((v + HALF) / CELL)));
const center = (i: number): Pt => [
  -HALF + ((i % N) + 0.5) * CELL,
  -HALF + (Math.floor(i / N) + 0.5) * CELL,
];

function clearLine(a: Pt, b: Pt, walls: readonly Wall[]) {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.04);
  for (let i = 1; i < n; i++) {
    const t = i / n;
    if (clearance(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, walls) < MARGIN) return false;
  }
  return true;
}

/** Shortest safe route as corner points (start first, goal last), or null when walled off. */
export function plan(
  from: { x: number; y: number },
  goal: Pt,
  walls: readonly Wall[],
): Pt[] | null {
  const start = toCell(from.y) * N + toCell(from.x);
  const end = toCell(goal[1]) * N + toCell(goal[0]);
  const free = Array.from({ length: N * N }, (_, i) => {
    const [x, y] = center(i);
    return i === start || i === end || clearance(x, y, walls) >= MARGIN;
  });
  const cost = new Float64Array(N * N).fill(Infinity);
  const parent = new Int32Array(N * N).fill(-1);
  const done = new Uint8Array(N * N);
  const guess = (i: number) => {
    const dx = Math.abs((i % N) - (end % N));
    const dy = Math.abs(Math.floor(i / N) - Math.floor(end / N));
    return dx + dy + (Math.SQRT2 - 2) * Math.min(dx, dy);
  };
  cost[start] = 0;
  const open = new Set([start]);
  while (open.size) {
    let cur = -1;
    let best = Infinity;
    for (const i of open) {
      const f = (cost[i] ?? Infinity) + guess(i);
      if (f < best) [best, cur] = [f, i];
    }
    if (cur === end) break;
    open.delete(cur);
    done[cur] = 1;
    const cx = cur % N;
    const cy = Math.floor(cur / N);
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = cx + dx;
        const ny = cy + dy;
        const next = ny * N + nx;
        if ((!dx && !dy) || nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        if (done[next] || !free[next]) continue;
        // No cutting corners: both side cells must be free for a diagonal move.
        if (dx && dy && (!free[cy * N + nx] || !free[ny * N + cx])) continue;
        const c = (cost[cur] ?? 0) + (dx && dy ? Math.SQRT2 : 1);
        if (c < (cost[next] ?? Infinity)) {
          cost[next] = c;
          parent[next] = cur;
          open.add(next);
        }
      }
  }
  if (cost[end] === Infinity) return null;

  const cells: Pt[] = [];
  for (let i = parent[end] ?? -1; i > -1 && i !== start; i = parent[i] ?? -1) cells.push(center(i));
  const raw: Pt[] = [[from.x, from.y], ...cells.reverse(), goal];
  const route: Pt[] = [raw[0]!];
  for (let i = 0; i < raw.length - 1;) {
    let j = raw.length - 1;
    while (j > i + 1 && !clearLine(raw[i]!, raw[j]!, walls)) j--;
    route.push(raw[j]!);
    i = j;
  }
  return route;
}

/** Steer along a route. Returns the new pose and the index of the corner being driven to. */
export function follow(s: Pose, route: readonly Pt[], at: number, dt: number): [Pose, number] {
  let i = at;
  while (i < route.length - 1 && dist(s, route[i]!) < 0.05) i++;
  const [tx, ty] = route[i] ?? [s.x, s.y];
  const err = wrap(Math.atan2(ty - s.y, tx - s.x) - s.a);
  // Turn on the spot for big errors so corners are never cut into a wall.
  const v = Math.abs(err) > 0.25 ? 0 : MOVES[0][0];
  return [drive(s, v, Math.max(-1.6, Math.min(1.6, err * 5)), dt), i];
}
