import { box, can, chain, mv, rx, ry, rz, type Item, type Move, type V3 } from "./solid";

/** Every scene has the same number of tracking points, so they can travel to the next one. */
export const POINTS = 8;

export type Scene = {
  /** Middle of the drawing, and how much of the world fits in view. */
  center: V3;
  span: number;
  /** Starting turn, in radians. */
  yaw: number;
  /** How fast it turns, in radians a second. */
  spin: number;
  build: (t: number) => { items: Item[]; points: V3[] };
};

const O: V3 = [0, 0, 0];
const QUARTER = Math.PI / 2;
/** Lies a cylinder along z, like a wheel axle. */
const axle = rx(QUARTER);

/** An industrial arm holding a small cube. */
const arm: Scene = {
  center: [0.1, 1.85, 0],
  span: 5.2,
  yaw: -0.7,
  spin: 0.3,
  build: (t) => {
    const turret = chain(mv(0, 1.15, 0), ry(Math.sin(t * 0.7) * 0.5));
    const upper = chain(turret, rz(0.5 + Math.sin(t * 0.9) * 0.16));
    const elbow = chain(upper, mv(0, 1.7, 0), rz(-1.75 + Math.sin(t * 0.9 + 1) * 0.22));
    const wrist = chain(elbow, mv(0, 1.55, 0), rz(-1.1 + Math.sin(t * 1.1) * 0.25));
    const at = (m: Move, ...p: [number, number, number]) => chain(m, mv(...p));
    return {
      items: [
        can(mv(0, 0.1, 0), 1.05, 0.2, 0, -1),
        can(mv(0, 0.42, 0), 0.68, 0.45, 0, -0.5),
        box(at(turret, 0, -0.25, 0), 0.8, 0.5, 0.95, 0.85),
        can(chain(turret, axle), 0.4, 0.86, 0.14),
        box(at(upper, 0, 0.85, 0), 0.46, 1.15, 0.42, 0.8),
        can(chain(elbow, axle), 0.33, 0.66, 0.12),
        box(at(elbow, 0, 0.8, 0), 0.36, 1.05, 0.34, 0.7),
        can(chain(wrist, axle), 0.2, 0.42, 0.07),
        box(at(wrist, 0, 0.3, 0), 0.62, 0.16, 0.3),
        box(at(wrist, -0.23, 0.6, 0), 0.1, 0.44, 0.2),
        box(at(wrist, 0.23, 0.6, 0), 0.1, 0.44, 0.2),
        box(at(wrist, 0, 0.72, 0), 0.34, 0.34, 0.34),
      ],
      points: [
        [-1.05, 0.1, 0],
        [1.05, 0.1, 0],
        turret([0, 0, 0.45]),
        upper([0, 0.85, 0.2]),
        elbow([0, 0, 0.34]),
        elbow([0, 0.8, 0.15]),
        wrist(O),
        wrist([0, 0.72, 0]),
      ],
    };
  },
};

/** A wheeled robot reading its surroundings with a spinning laser, like the one in my study. */
const RAYS = Array.from({ length: 13 }, (_, i) => ({
  a: (i / 13) * Math.PI * 2,
  // Uneven walls around it, so the scan has a shape.
  d: 1.9 + 0.55 * Math.sin(i * 2.1) + 0.25 * Math.cos(i * 4.7),
}));
const rover: Scene = {
  center: [0, 0.75, 0],
  span: 5.4,
  yaw: -0.75,
  spin: 0.3,
  build: (t) => {
    const eye: V3 = [-0.2, 1.36, 0];
    const wheel = (x: number, z: number) =>
      can(chain(mv(x, 0.42, z), rz(-t * 1.6), axle), 0.42, 0.28, 0.17, z > 0 ? 0.1 : -0.1);
    const ends = RAYS.map(({ a, d }): V3 => [
      eye[0] + Math.cos(a) * d,
      eye[1],
      eye[2] + Math.sin(a) * d,
    ]);
    const sweep = (t * 0.35) % 1;
    return {
      items: [
        wheel(-0.75, -0.86),
        wheel(0.75, -0.86),
        wheel(-0.75, 0.86),
        wheel(0.75, 0.86),
        box(mv(0, 0.62, 0), 2.3, 0.46, 1.36),
        box(mv(-0.1, 0.94, 0), 1.6, 0.14, 1.1, 1, 0.6),
        can(mv(-0.2, 1.18, 0), 0.36, 0.32, 0, 0.9),
        can(mv(-0.2, 1.42, 0), 0.28, 0.14, 0, 1.2),
        box(mv(0.86, 1.0, 0), 0.24, 0.3, 0.62, 1, 0.8),
        ...ends.map((to, i): Item => {
          const behind = (sweep - i / RAYS.length + 1) % 1;
          return { kind: "wire", from: eye, to, ink: 0.12 + 0.75 * (1 - behind) ** 3 };
        }),
        ...ends.map((at): Item => ({ kind: "ball", at, r: 0.045, lit: 1 })),
      ],
      points: [
        [-0.75, 0.42, 1],
        [0.75, 0.42, 1],
        [-0.75, 0.42, -1],
        [0.75, 0.42, -1],
        [-0.2, 1.42, 0],
        [0.98, 1, 0],
        [-1.15, 0.62, 0],
        [0.6, 0.94, 0.4],
      ],
    };
  },
};

/** A four-legged robot at a trot: opposite legs move together. */
const dog: Scene = {
  center: [0.15, 1.05, 0],
  span: 4.3,
  yaw: -0.55,
  spin: 0.3,
  build: (t) => {
    const body = mv(0, Math.sin(t * 7) * 0.025, 0);
    const legs = [
      [0.85, 0.5, 0],
      [-0.85, -0.5, 0],
      [0.85, -0.5, Math.PI],
      [-0.85, 0.5, Math.PI],
    ].map(([x = 0, z = 0, phase = 0]) => {
      const f = t * 3.5 + phase;
      const side = Math.sign(z) * 0.25;
      const hip = chain(body, mv(x, 1.45, z), rz(-0.55 + Math.sin(f) * 0.3));
      const knee = chain(hip, mv(0, -0.75, 0), rz(1.05 + Math.max(0, Math.cos(f)) * 0.4));
      return {
        knee: knee(O),
        items: [
          can(chain(hip, axle), 0.23, 0.26, 0.08, side),
          box(chain(hip, mv(0, -0.42, 0)), 0.24, 0.56, 0.17, 1.2, side),
          box(chain(knee, mv(0, -0.36, 0)), 0.13, 0.72, 0.12, 1.4, side),
          { kind: "ball", at: knee([0, -0.76, 0]), r: 0.09 },
        ] satisfies Item[],
      };
    });
    const at = (x: number, y: number, z = 0) => chain(body, mv(x, y, z));
    return {
      items: [
        ...legs.flatMap((l) => l.items),
        box(at(0, 1.55), 2.1, 0.5, 0.7),
        box(at(-0.1, 1.86), 1.1, 0.12, 0.5, 0.9, 0.4),
        box(chain(at(1.2, 1.72), rz(-0.5)), 0.3, 0.5, 0.34),
        box(at(1.5, 1.92), 0.66, 0.36, 0.46),
        can(chain(at(1.85, 1.94), rz(QUARTER)), 0.12, 0.08, 0, 0.3),
      ],
      points: [
        ...legs.map((l) => l.knee),
        body([1.88, 1.94, 0]),
        body([-1.05, 1.55, 0]),
        body([-0.1, 1.92, 0]),
        body([1.2, 1.72, 0]),
      ],
    };
  },
};

/** A network with its layers standing in a row and a signal running through them. */
function network(layers: readonly number[], yaw: number): Scene {
  const gap = 4.2 / (layers.length - 1);
  const nodes = layers.map((n, l) =>
    Array.from({ length: n }, (_, i): V3 => {
      const a = (i / n) * Math.PI * 2 + l * 0.5;
      const r = n === 1 ? 0 : 0.35 + n * 0.12;
      return [(l - (layers.length - 1) / 2) * gap, Math.sin(a) * r, Math.cos(a) * r];
    }),
  );
  const flat = nodes.flat();
  const points = Array.from(
    { length: POINTS },
    (_, i) => flat[Math.floor((i / POINTS) * flat.length)] ?? O,
  );
  return {
    center: O,
    span: 5.6,
    yaw,
    // Slow, so the layers stay apart instead of lining up behind each other.
    spin: 0.16,
    build: (t) => {
      // Where the signal is, in layers. It rests briefly before the next pass.
      const signal = ((t * 0.55) % 1.25) * layers.length - 0.5;
      const items: Item[] = [];
      nodes.forEach((layer, l) => {
        const next = nodes[l + 1];
        const flow = Math.max(0, 1 - Math.abs(signal - l - 0.5));
        if (next)
          layer.forEach((from, i) =>
            next.forEach((to, j) => {
              const live = (i * 3 + j * 5) % 4 === 0;
              items.push({ kind: "wire", from, to, ink: 0.2 + (live ? 0.7 : 0.08) * flow });
            }),
          );
        const lit = Math.max(0, 1 - Math.abs(signal - l) * 1.6);
        layer.forEach((at) => items.push({ kind: "ball", at, r: 0.13, lit }));
      });
      return { items, points };
    },
  };
}

export const scenes: readonly Scene[] = [
  arm,
  network([4, 8, 8, 3], -0.6),
  rover,
  network([8, 5, 2, 5, 8], -0.35),
  dog,
  network([3, 6, 9, 6, 3], -0.65),
];
