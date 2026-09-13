// Procedural SVG shape generator for the "Formas y prompts" exercise.
// Every shape is drawn on a 0..100 viewBox and returned as one or more
// stroke paths, so it reads like a simple line drawing to copy on paper.
// Each call is randomised, so no two shapes look the same — and the
// "nivel de locura" (chaos level, 1–5) controls how wild they get.

export type GeneratedShape = {
  name: string; // human label, e.g. "espiral"
  level: number; // 1 (tranquila) .. 5 (locura total)
  paths: string[]; // SVG path "d" strings, drawn as strokes
};

export type ChaosMode = 'tranqui' | 'normal' | 'caos';

const TAU = Math.PI * 2;

const rnd = (min: number, max: number) => min + Math.random() * (max - min);
const rndInt = (min: number, max: number) => Math.floor(rnd(min, max + 1));
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const chance = (p: number) => Math.random() < p;
const n = (v: number) => Math.round(v * 10) / 10;

type Pt = [number, number];

// Smooth closed path through points (Catmull-Rom -> cubic bezier).
function smoothClosed(pts: Pt[]): string {
  const p = pts;
  const len = p.length;
  let d = `M ${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < len; i++) {
    const p0 = p[(i - 1 + len) % len];
    const p1 = p[i];
    const p2 = p[(i + 1) % len];
    const p3 = p[(i + 2) % len];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${n(c1x)} ${n(c1y)}, ${n(c2x)} ${n(c2y)}, ${n(p2[0])} ${n(p2[1])}`;
  }
  return d + ' Z';
}

// Smooth open path through points (clamped Catmull-Rom).
function smoothOpen(pts: Pt[]): string {
  const p = pts;
  const len = p.length;
  if (len < 2) return '';
  let d = `M ${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < len - 1; i++) {
    const p0 = p[i - 1 < 0 ? 0 : i - 1];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2 > len - 1 ? len - 1 : i + 2];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${n(c1x)} ${n(c1y)}, ${n(c2x)} ${n(c2y)}, ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

const polyline = (pts: Pt[], close = false): string => {
  let d = `M ${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++)
    d += ` L ${n(pts[i][0])} ${n(pts[i][1])}`;
  return close ? d + ' Z' : d;
};

const CX = 50;
const CY = 50;

// --- Shape families -------------------------------------------------------

// Wobbly circle / oval — the calm baseline.
function round(level: number): GeneratedShape {
  const oval = chance(0.5);
  const rx = rnd(30, 38);
  const ry = oval ? rx * rnd(0.55, 0.8) : rx;
  const rot = oval ? rnd(0, Math.PI) : 0;
  const wobble = 0.6 + level * 0.4;
  const count = 14;
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const wx = Math.cos(a) * (rx + rnd(-wobble, wobble));
    const wy = Math.sin(a) * (ry + rnd(-wobble, wobble));
    pts.push([
      CX + wx * Math.cos(rot) - wy * Math.sin(rot),
      CY + wx * Math.sin(rot) + wy * Math.cos(rot),
    ]);
  }
  return {
    name: oval ? 'óvalo' : 'círculo',
    level,
    paths: [smoothClosed(pts)],
  };
}

// Rounded square / squircle.
function squircle(level: number): GeneratedShape {
  const s = rnd(30, 36);
  const exp = rnd(2.6, 4.2); // superellipse exponent -> squircle
  const rot = chance(0.4) ? rnd(-0.4, 0.4) : 0;
  const count = 28;
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * s;
    const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * s;
    pts.push([
      CX + x * Math.cos(rot) - y * Math.sin(rot),
      CY + x * Math.sin(rot) + y * Math.cos(rot),
    ]);
  }
  return { name: 'redondeada', level, paths: [smoothClosed(pts)] };
}

// Angular polygon — straight edges, gets jittery at higher levels.
function polygon(level: number): GeneratedShape {
  const sides = rndInt(3, 4 + level);
  const r = rnd(32, 38);
  const jitter = level * 2.4;
  const start = rnd(0, TAU);
  const pts: Pt[] = [];
  for (let i = 0; i < sides; i++) {
    const a = start + (i / sides) * TAU;
    const rr = r + rnd(-jitter, jitter);
    pts.push([CX + Math.cos(a) * rr, CY + Math.sin(a) * rr]);
  }
  return { name: 'angular', level, paths: [polyline(pts, true)] };
}

// Teardrop / gota.
function drop(level: number): GeneratedShape {
  const w = rnd(22, 30);
  const h = rnd(30, 40);
  const lean = rnd(-6, 6) * (level / 3);
  const top: Pt = [CX + lean, CY - h];
  const d = [
    `M ${n(top[0])} ${n(top[1])}`,
    `C ${n(CX + w)} ${n(CY - h * 0.2)}, ${n(CX + w)} ${n(CY + h * 0.7)}, ${n(
      CX,
    )} ${n(CY + h * 0.7)}`,
    `C ${n(CX - w)} ${n(CY + h * 0.7)}, ${n(CX - w)} ${n(CY - h * 0.2)}, ${n(
      top[0],
    )} ${n(top[1])}`,
    'Z',
  ].join(' ');
  return { name: 'gota', level, paths: [d] };
}

// Wave / curve — an open flowing line.
function wave(level: number): GeneratedShape {
  const cycles = rnd(1.2, 1.6 + level * 0.5);
  const amp = rnd(8, 12 + level * 3);
  const steps = 40;
  const phase = rnd(0, TAU);
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push([12 + t * 76, CY + Math.sin(phase + t * TAU * cycles) * amp]);
  }
  return { name: 'curva', level, paths: [smoothOpen(pts)] };
}

// Spiky star — sharp points, wilder at higher levels.
function spiky(level: number): GeneratedShape {
  const points = rndInt(5, 5 + level);
  const outer = rnd(36, 40);
  const inner = outer * rnd(0.32, 0.5) - level;
  const start = rnd(0, TAU);
  const jitter = (level - 2) * 1.5;
  const pts: Pt[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = start + (i / (points * 2)) * TAU;
    const r = (i % 2 === 0 ? outer : inner) + rnd(-jitter, jitter);
    pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
  }
  return {
    name: chance(0.5) ? 'picuda' : 'estrella',
    level,
    paths: [polyline(pts, true)],
  };
}

// Organic blob — the wobbly amoeba.
function blob(level: number): GeneratedShape {
  const count = rndInt(6, 6 + level);
  const base = rnd(28, 34);
  const variance = 3 + level * 4;
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const r = base + rnd(-variance, variance);
    pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
  }
  return { name: 'mancha', level, paths: [smoothClosed(pts)] };
}

// Cursive loops — a chain of little bumps along a baseline.
function loops(level: number): GeneratedShape {
  const count = rndInt(3, 3 + level);
  const width = 74;
  const step = width / count;
  const h = rnd(16, 24);
  const dir = chance(0.5) ? 1 : -1;
  let x = 13;
  let d = `M ${n(x)} ${n(CY)}`;
  for (let i = 0; i < count; i++) {
    const cx1 = x + step * 0.15;
    const cx2 = x + step * 0.85;
    const nx = x + step;
    d += ` C ${n(cx1)} ${n(CY - h * dir)}, ${n(cx2)} ${n(CY - h * dir)}, ${n(
      nx,
    )} ${n(CY)}`;
    x = nx;
  }
  return { name: 'bucles', level, paths: [d] };
}

// Rizo / garabato — a wandering scribble that never lifts.
function scribble(level: number): GeneratedShape {
  const segs = rndInt(4 + level, 7 + level * 2);
  let x = rnd(20, 40);
  let y = rnd(20, 40);
  let d = `M ${n(x)} ${n(y)}`;
  const reach = 18 + level * 4;
  for (let i = 0; i < segs; i++) {
    const c1x = clamp(x + rnd(-reach, reach));
    const c1y = clamp(y + rnd(-reach, reach));
    const c2x = clamp(x + rnd(-reach, reach));
    const c2y = clamp(y + rnd(-reach, reach));
    x = clamp(x + rnd(-reach, reach));
    y = clamp(y + rnd(-reach, reach));
    d += ` C ${n(c1x)} ${n(c1y)}, ${n(c2x)} ${n(c2y)}, ${n(x)} ${n(y)}`;
  }
  return { name: chance(0.5) ? 'rizo' : 'garabato', level, paths: [d] };
}

// Spiral — pure locura.
function spiral(level: number): GeneratedShape {
  const turns = rnd(2.2, 2.4 + level * 0.5);
  const maxR = rnd(32, 38);
  const steps = Math.round(turns * 24);
  const dir = chance(0.5) ? 1 : -1;
  const start = rnd(0, TAU);
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = start + dir * t * turns * TAU;
    const r = t * maxR;
    pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
  }
  return { name: 'espiral', level, paths: [smoothOpen(pts)] };
}

// Marañas de líneas — a little nest of straight strokes.
function lines(level: number): GeneratedShape {
  const count = rndInt(3 + level, 4 + level * 2);
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const a: Pt = [rnd(14, 86), rnd(14, 86)];
    const b: Pt = [rnd(14, 86), rnd(14, 86)];
    paths.push(polyline([a, b]));
  }
  return { name: 'líneas', level, paths };
}

function clamp(v: number, min = 10, max = 90) {
  return Math.max(min, Math.min(max, v));
}

// --- Registry -------------------------------------------------------------

type Family = { gen: (level: number) => GeneratedShape; minLevel: number };

const FAMILIES: Family[] = [
  { gen: round, minLevel: 1 },
  { gen: squircle, minLevel: 1 },
  { gen: polygon, minLevel: 2 },
  { gen: drop, minLevel: 2 },
  { gen: wave, minLevel: 2 },
  { gen: spiky, minLevel: 3 },
  { gen: blob, minLevel: 3 },
  { gen: loops, minLevel: 4 },
  { gen: scribble, minLevel: 4 },
  { gen: spiral, minLevel: 5 },
  { gen: lines, minLevel: 5 },
];

// Map how far through the page you are (0..1) to a chaos level, per mode.
function levelForProgress(progress: number, mode: ChaosMode): number {
  if (mode === 'tranqui') return 1 + Math.round(progress * 2); // 1..3
  if (mode === 'caos') return 3 + Math.round(progress * 2); // 3..5
  return 1 + Math.round(progress * 4); // normal: 1..5
}

/**
 * Generate the next shape to draw, given how full the page is.
 * As the page fills up, shapes get progressively crazier.
 */
export function generateShape(
  progress: number,
  mode: ChaosMode,
): GeneratedShape {
  const level = Math.max(1, Math.min(5, levelForProgress(progress, mode)));
  // Prefer families near the current level so craziness ramps but stays varied.
  const inWindow = FAMILIES.filter(
    (f) => f.minLevel <= level && f.minLevel >= level - 2,
  );
  const pool = inWindow.length
    ? inWindow
    : FAMILIES.filter((f) => f.minLevel <= level);
  const family = pick(pool.length ? pool : FAMILIES);
  return family.gen(level);
}

export const LEVEL_LABELS = [
  '',
  'tranqui',
  'suave',
  'animada',
  'salvaje',
  'locura',
];
