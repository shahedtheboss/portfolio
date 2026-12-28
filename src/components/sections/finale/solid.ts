/** Just enough 3D to draw clean outlines: convex solids, spheres and wires. Y is up. */
export type V3 = readonly [number, number, number];
/** Moves a point from a part's own space into its parent's. */
export type Move = (p: V3) => V3;

export type Item =
  /** A convex solid: `faces` index into `points`, wound anticlockwise seen from outside. */
  | { kind: "solid"; points: V3[]; faces: readonly (readonly number[])[]; bias?: number }
  | { kind: "ball"; at: V3; r: number; lit?: number }
  | { kind: "wire"; from: V3; to: V3; ink: number };

export const mv =
  (x: number, y: number, z: number): Move =>
  (p) => [p[0] + x, p[1] + y, p[2] + z];
export const rx = (a: number): Move => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return (p) => [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
};
export const ry = (a: number): Move => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return (p) => [p[0] * c + p[2] * s, p[1], p[2] * c - p[0] * s];
};
export const rz = (a: number): Move => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return (p) => [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
};
/** Applies the last move first, so a chain reads from parent to child. */
export const chain =
  (...moves: Move[]): Move =>
  (p) =>
    moves.reduceRight((q, m) => m(q), p);

const BOX_FACES = [
  [1, 3, 7, 5],
  [0, 4, 6, 2],
  [2, 6, 7, 3],
  [0, 1, 5, 4],
  [4, 5, 7, 6],
  [0, 2, 3, 1],
] as const;

/** A box centred on the origin of `m`. `taper` scales its top. */
export function box(m: Move, w: number, h: number, d: number, taper = 1, bias = 0): Item {
  const points = Array.from({ length: 8 }, (_, i) => {
    const k = i & 2 ? taper : 1;
    return m([
      ((i & 1 ? 1 : -1) * w * k) / 2,
      ((i & 2 ? 1 : -1) * h) / 2,
      ((i & 4 ? 1 : -1) * d * k) / 2,
    ]);
  });
  return { kind: "solid", points, faces: BOX_FACES, bias };
}

const SIDES = 28;
const FOOT = Array.from({ length: SIDES }, (_, i) => i);
const HEAD = FOOT.map((i) => SIDES * 2 - 1 - i);
const HUB_FOOT = [0, 1, 2, 3].map((i) => SIDES * 2 + i);
const HUB_HEAD = [7, 6, 5, 4].map((i) => SIDES * 2 + i);
const CAN = [FOOT, HEAD] as const;
const WHEEL = [FOOT, HEAD, HUB_FOOT, HUB_HEAD] as const;

/** A cylinder along `m`'s y axis, centred on its origin. `hub` draws a square on each end. */
export function can(m: Move, r: number, h: number, hub = 0, bias = 0): Item {
  const points: V3[] = [];
  for (const y of [-h / 2, h / 2])
    for (let i = 0; i < SIDES; i++) {
      const a = (i / SIDES) * Math.PI * 2;
      points.push(m([Math.cos(a) * r, y, Math.sin(a) * r]));
    }
  if (hub)
    for (const y of [-h / 2, h / 2])
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        points.push(m([Math.cos(a) * hub, y, Math.sin(a) * hub]));
      }
  return { kind: "solid", points, faces: hub ? WHEEL : CAN, bias };
}
