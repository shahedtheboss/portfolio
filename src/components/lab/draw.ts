import { BODY, HALF, REACH, scan, type Pose, type Pt, type Wall } from "./world";

export type Scene = {
  walls: readonly Wall[];
  goal: Pt | null;
  /** The robot, with its laser. */
  robot: Pose | null;
  /** The visitor's robot in a race. */
  you?: Pose | null;
  route?: readonly Pt[] | null;
  trails?: { robot: readonly Pt[]; you: readonly Pt[] };
  draft?: Wall | null;
};

/** Draw the room from above. Colours come from the page's theme tokens. */
export function drawScene(cv: HTMLCanvasElement, scene: Scene) {
  const ctx = cv.getContext("2d");
  const size = cv.clientWidth;
  if (!ctx || !size) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(size * dpr)) cv.width = cv.height = Math.round(size * dpr);
  const css = getComputedStyle(cv);
  const c = (name: string) => css.getPropertyValue(name).trim();
  const live = c("--primary");
  const ink = c("--n-5");
  const k = size / (HALF * 2 + 0.1);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);
  // Metres, y up, origin in the middle.
  ctx.setTransform(dpr * k, 0, 0, -dpr * k, (dpr * size) / 2, (dpr * size) / 2);
  const px = 1 / k;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const line = (pts: readonly Pt[], color: string, width: number, alpha = 1) => {
    if (pts.length < 2) return;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width * px;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  if (scene.robot) {
    const s = scene.robot;
    const hits = scan(s, scene.walls).map((d, i, all): Pt => {
      const a = s.a + ((i + 0.5) * 2 * Math.PI) / all.length;
      return [s.x + d * Math.cos(a), s.y + d * Math.sin(a)];
    });
    for (const h of hits) line([[s.x, s.y], h], live, 1, 0.16);
    ctx.fillStyle = live;
    for (const [x, y] of hits) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6 * px, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = c("--n-3");
  for (const [x0, y0, x1, y1] of scene.walls) {
    const left = Math.max(x0, -HALF);
    const low = Math.max(y0, -HALF);
    ctx.fillRect(left, low, Math.min(x1, HALF) - left, Math.min(y1, HALF) - low);
  }
  if (scene.draft) {
    const [x0, y0, x1, y1] = scene.draft;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.globalAlpha = 1;
  }
  ctx.strokeStyle = c("--n-3");
  ctx.lineWidth = 2 * px;
  ctx.strokeRect(-HALF, -HALF, HALF * 2, HALF * 2);

  if (scene.route) {
    ctx.setLineDash([4 * px, 5 * px]);
    line(scene.route, live, 1.5, 0.7);
    ctx.setLineDash([]);
  }
  if (scene.trails) {
    line(scene.trails.you, ink, 1.5, 0.45);
    line(scene.trails.robot, live, 1.5, 0.45);
  }

  if (scene.goal) {
    const [x, y] = scene.goal;
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = 1.5 * px;
    ctx.beginPath();
    ctx.arc(x, y, REACH, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 0.045, 0, Math.PI * 2);
    ctx.fill();
  }

  const bot = (s: Pose, color: string) => {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.a);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, BODY, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c("--background");
    ctx.beginPath();
    ctx.moveTo(BODY * 0.75, 0);
    ctx.lineTo(-BODY * 0.4, BODY * 0.5);
    ctx.lineTo(-BODY * 0.4, -BODY * 0.5);
    ctx.fill();
    ctx.restore();
  };
  if (scene.robot) bot(scene.robot, live);
  if (scene.you) bot(scene.you, ink);
}
