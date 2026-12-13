export const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export function cubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (x: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const dx = sampleX(t) - x;
      if (Math.abs(dx) < 1e-6) return sampleY(t);
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= dx / d;
    }
    let lo = 0;
    let hi = 1;
    t = clamp01(t);
    for (let i = 0; i < 12; i++) {
      const sx = sampleX(t);
      if (Math.abs(sx - x) < 1e-6) break;
      if (x > sx) lo = t;
      else hi = t;
      t = 0.5 * (lo + hi);
    }
    return sampleY(t);
  };
}

export function monotoneCubic(xs: number[], ys: number[]): (x: number) => number {
  const n = xs.length;
  const deltas = new Array<number>(n - 1);
  const m = new Array<number>(n);

  for (let k = 0; k < n - 1; k++) {
    deltas[k] = (ys[k + 1] - ys[k]) / (xs[k + 1] - xs[k]);
  }

  m[0] = deltas[0];
  m[n - 1] = deltas[n - 2];
  for (let k = 1; k < n - 1; k++) {
    m[k] = deltas[k - 1] * deltas[k] <= 0 ? 0 : 0.5 * (deltas[k - 1] + deltas[k]);
  }

  for (let k = 0; k < n - 1; k++) {
    if (deltas[k] === 0) {
      m[k] = 0;
      m[k + 1] = 0;
    } else {
      const alpha = m[k] / deltas[k];
      const beta = m[k + 1] / deltas[k];
      const h = Math.hypot(alpha, beta);
      if (h > 3) {
        const tau = 3 / h;
        m[k] = tau * alpha * deltas[k];
        m[k + 1] = tau * beta * deltas[k];
      }
    }
  }

  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let lo = 0;
    let hi = n - 2;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (x < xs[mid]) hi = mid - 1;
      else if (x > xs[mid + 1]) lo = mid + 1;
      else {
        lo = mid;
        break;
      }
    }
    const k = clamp(lo, 0, n - 2);
    const h = xs[k + 1] - xs[k];
    const t = (x - xs[k]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[k] + h10 * h * m[k] + h01 * ys[k + 1] + h11 * h * m[k + 1];
  };
}

export const ePan = cubicBezier(0.45, 0.6, 0.65, 1);
export const eRise1 = cubicBezier(0.08, 0.9, 0.45, 0.95);
export const eRise2 = cubicBezier(0.45, 0, 0.55, 1);
export const eNav = cubicBezier(0.33, 0, 0.2, 1);
export const eTitle = cubicBezier(0.3, 0.15, 0.2, 1);
export const eCopyIn = cubicBezier(0.25, 0.75, 0.2, 1);
export const eExit = cubicBezier(0.5, 0, 0.75, 0.4);
export const ePush = cubicBezier(0.45, 0, 0.55, 1);
export const eCard = cubicBezier(0.25, 0.75, 0.2, 1);

export const lnSSpline = monotoneCubic(
  [9.0, 9.2, 9.5, 9.8, 10.1, 10.4, 10.63, 10.8, 10.97, 11.1, 11.3],
  [1.93, 1.749, 1.526, 1.253, 0.956, 0.642, 0.358, 0.166, 0.058, 0, 0]
);

export interface InkMetrics {
  inkW: number;
  inkH: number;
  aLeft: number;
  aRight: number;
  aAsc: number;
  aDesc: number;
  fAsc: number;
  fDesc: number;
}

export function measureInk(
  ctx: CanvasRenderingContext2D,
  text: string,
  fontSpec: string
): InkMetrics {
  ctx.font = fontSpec;
  const m = ctx.measureText(text);
  const aLeft = m.actualBoundingBoxLeft !== undefined ? m.actualBoundingBoxLeft : 0;
  const aRight = m.actualBoundingBoxRight !== undefined ? m.actualBoundingBoxRight : m.width;
  const aAsc = m.actualBoundingBoxAscent !== undefined ? m.actualBoundingBoxAscent : 72;
  const aDesc = m.actualBoundingBoxDescent !== undefined ? m.actualBoundingBoxDescent : 18;
  const fAsc = m.fontBoundingBoxAscent !== undefined ? m.fontBoundingBoxAscent : 85;
  const fDesc = m.fontBoundingBoxDescent !== undefined ? m.fontBoundingBoxDescent : 22;
  return {
    inkW: aLeft + aRight,
    inkH: aAsc + aDesc,
    aLeft,
    aRight,
    aAsc,
    aDesc,
    fAsc,
    fDesc,
  };
}
