import { CV72_ANIMATION_COLORS, CV72_ANIMATION_GLOW, CV72_ANIMATION_MATERIALS, CV72_ANIMATION_STROKES, cv72Rgba } from '../../config/animationStyle';
import { dot, line, linearGradient, perspective, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const M = CV72_ANIMATION_MATERIALS;
const S = CV72_ANIMATION_STROKES;
const G = CV72_ANIMATION_GLOW;
const TAU = Math.PI * 2;
const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', '9', 'E'];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const ambientNodes = Array.from({ length: 30 }, (_, i) => ({
  x: rnd(i + 41),
  y: rnd(i + 137),
  depth: rnd(i + 233),
  phase: rnd(i + 329) * TAU,
}));
const ambientEdges = [];
for (let i = 0; i < ambientNodes.length; i += 1) {
  for (let j = i + 1; j < ambientNodes.length; j += 1) {
    if ((i * 3 + j * 7) % 13 === 0) ambientEdges.push({ a: i, b: j, phase: rnd(i * 17 + j * 11) * TAU });
  }
}

const mapNodes = [
  { label: 'WHOAMI', angle: -Math.PI / 2, radius: 0.94, depth: 0.2 },
  { label: 'INTENT', angle: -Math.PI / 6, radius: 1.02, depth: 0.45 },
  { label: 'FOCUS', angle: Math.PI / 6, radius: 0.94, depth: 0.7 },
  { label: 'LABS', angle: Math.PI / 2, radius: 1.04, depth: 0.35 },
  { label: 'NETWORK', angle: (Math.PI * 5) / 6, radius: 0.96, depth: 0.8 },
  { label: 'WEB', angle: (-Math.PI * 5) / 6, radius: 1.0, depth: 0.55 },
];

const learningStops = ['FUNDAMENTALS', 'NETWORK BASICS', 'WEB SECURITY', 'PEN TEST', 'WIRESHARK'];

const undergroundNodes = Array.from({ length: 26 }, (_, i) => ({
  x: rnd(i + 61),
  y: rnd(i + 181),
  depth: rnd(i + 301),
  phase: rnd(i + 421) * TAU,
}));
const undergroundEdges = [];
for (let i = 0; i < undergroundNodes.length; i += 1) {
  for (let j = i + 1; j < undergroundNodes.length; j += 1) {
    if ((i * 5 + j * 3) % 11 === 0) undergroundEdges.push({ a: i, b: j, phase: rnd(i * 23 + j * 13) * TAU });
  }
}

function getPointer(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

export function drawIdentityAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = 0.42, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.2, 1.2) * 20 + clamp(p.dragX || 0, -1.4, 1.4) * 12);
  const py = active * (clamp(p.y || 0, -1.2, 1.2) * 16 + clamp(p.dragY || 0, -1.4, 1.4) * 9);
  const pointerX = ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w;
  const pointerY = ((clamp(p.y || 0, -1.2, 1.2) + 1) / 2) * h;
  const interact = active * Math.max(p.hover || 0, Math.min(1, Math.abs(p.x || 0) + Math.abs(p.y || 0)) * 0.42);
  const scrollShift = active * Math.sin(scroll * 0.00035) * 12;

  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);

  const upper = g.createRadialGradient(w * 0.72 + px, h * 0.28 + py, 0, w * 0.72 + px, h * 0.28 + py, Math.max(w, h) * 0.84);
  upper.addColorStop(0, cv72Rgba(C.mintDeep, intensity * 0.3));
  upper.addColorStop(0.46, cv72Rgba(C.emerald, intensity * 0.17));
  upper.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = upper;
  g.fillRect(0, 0, w, h);

  const lower = g.createRadialGradient(w * 0.22 + px * 0.55, h * 0.84 + py * 0.6, 0, w * 0.22 + px * 0.55, h * 0.84 + py * 0.6, Math.max(w, h) * 0.7);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.22));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  const cols = Math.max(9, Math.floor(w / 108));
  const rows = Math.max(7, Math.floor(h / 108));
  g.textBaseline = 'middle';
  for (let iy = 0; iy <= rows; iy += 1) {
    for (let ix = 0; ix <= cols; ix += 1) {
      const depth = ((ix % 3) + (iy % 2)) / 4;
      const x = (ix / cols) * w + px * (0.18 + depth * 0.46) + Math.sin(t * 0.18 + iy * 0.62) * (2 + depth * 5);
      const y = (iy / rows) * h + py * (0.16 + depth * 0.44) + Math.cos(t * 0.16 + ix * 0.48) * (2 + depth * 4) + scrollShift * depth * 0.3;
      const radius = 8 + depth * 9;
      g.strokeStyle = cv72Rgba(C.mint, intensity * (0.028 + depth * 0.05));
      g.lineWidth = S.hairline;
      g.beginPath();
      g.arc(x, y, radius, Math.PI * 0.12, Math.PI * 1.36);
      g.stroke();
      g.beginPath();
      g.arc(x, y, radius * 0.64, Math.PI * 1.18, Math.PI * 2.32);
      g.stroke();
      if ((ix + iy) % 4 === 0) {
        g.font = `${(7 + depth * 3).toFixed(1)}px monospace`;
        g.fillStyle = cv72Rgba(C.mintDeep, intensity * (0.12 + depth * 0.1));
        g.fillText(GLYPHS[(ix * 3 + iy * 5) % GLYPHS.length], x + radius * 0.9, y - radius * 0.7);
      }
    }
  }

  for (let i = 0; i < 8; i += 1) {
    const x = (i / 7) * w + px * (0.18 + (i % 3) * 0.14) + Math.sin(t * 0.12 + i) * 7;
    g.strokeStyle = cv72Rgba(C.mint, intensity * (0.035 + (i % 2) * 0.02));
    g.lineWidth = S.hairline;
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + py * 0.2, h);
    g.stroke();
    const y = ((t * (28 + i * 5) + i * 97 + scroll * 0.03) % (h + 80)) - 40 + py * (0.25 + (i % 3) * 0.16);
    g.fillStyle = cv72Rgba(C.mintBright, intensity * (0.18 + (i % 3) * 0.06));
    g.fillRect(x - 1, y, 2, 16 + (i % 4) * 5);
  }

  const nodes = ambientNodes.map((node, i) => {
    let x = node.x * w + Math.sin(t * node.phase * 0.08 + i) * (8 + node.depth * 14) + px * (0.3 + node.depth * 0.9);
    let y = node.y * h + Math.cos(t * 0.11 + node.phase) * (6 + node.depth * 12) + py * (0.26 + node.depth * 0.8) + scrollShift * node.depth * 0.2;
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.2));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * 18;
      y += Math.sin(angle) * proximity * 14;
    }
    return [x, y, node.depth];
  });
  ambientEdges.forEach((edge, i) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    const alpha = intensity * (0.045 + (0.5 + 0.5 * Math.sin(t * 0.2 + edge.phase)) * 0.08);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2;
    const bend = interact * Math.max(0, 1 - Math.hypot(midX - pointerX, midY - pointerY) / (w * 0.24));
    if (bend > 0.01) {
      g.beginPath();
      g.moveTo(from[0], from[1]);
      g.quadraticCurveTo(midX + (midX - pointerX) * 0.34 * bend, midY + (midY - pointerY) * 0.34 * bend, to[0], to[1]);
      g.strokeStyle = cv72Rgba(C.mint, alpha);
      g.lineWidth = S.hairline;
      g.stroke();
    } else {
      line(g, from, to, cv72Rgba(C.mint, alpha), S.hairline);
    }
    const u = (t * (0.1 + (i % 4) * 0.03) + edge.phase / TAU) % 1;
    dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1 + alpha * 3, cv72Rgba(C.mintBright, intensity * 0.4));
  });
  nodes.forEach((node, i) => {
    dot(g, node, 0.8 + node[2] * 1.4, cv72Rgba(C.mint, intensity * (0.16 + node[2] * 0.18)));
    if (i % 7 === 0) {
      const pulse = (t * 0.18 + i * 0.17) % 1;
      g.beginPath();
      g.arc(node[0], node[1], 3 + pulse * 12, 0, TAU);
      g.strokeStyle = cv72Rgba(C.mint, intensity * 0.13 * (1 - pulse));
      g.lineWidth = S.hairline;
      g.stroke();
    }
  });

  for (let i = 0; i < 62; i += 1) {
    const depth = i % 4;
    let x = rnd(i + 707) * w + px * (0.14 + depth * 0.26) + Math.sin(t * 0.13 + i) * 4;
    let y = ((rnd(i + 809) * (h + 90) + t * (8 + depth * 8) + scrollShift * 0.4) % (h + 90)) - 45 + py * (0.1 + depth * 0.18);
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.17));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * 14;
      y += Math.sin(angle) * proximity * 11;
    }
    g.font = `${(7 + depth * 1.7).toFixed(1)}px monospace`;
    g.fillStyle = cv72Rgba(depth > 1 ? C.mint : C.mintDeep, intensity * (0.09 + depth * 0.045));
    g.fillText(GLYPHS[(i + Math.floor(t * 5)) % GLYPHS.length], x, y);
  }

  const biometricCenters = [
    [w * 0.24 + px * 0.36, h * 0.3 + py * 0.42, 0.24],
    [w * 0.79 + px * 0.62, h * 0.67 + py * 0.58, 0.3],
  ];
  biometricCenters.forEach(([cx, cy, scale], index) => {
    for (let k = 0; k < 5; k += 1) {
      const radius = Math.min(w, h) * (scale + k * 0.045);
      const start = t * (index % 2 ? -0.05 : 0.06) + k * 0.7 + sxOffset(args);
      g.setLineDash([5 + k, 11 + k]);
      g.lineDashOffset = t * 7 * (index % 2 ? -1 : 1);
      g.beginPath();
      g.arc(cx, cy, radius, start, start + Math.PI * (1.1 + (k % 2) * 0.35));
      g.strokeStyle = cv72Rgba(C.mintDeep, intensity * (0.1 - k * 0.012));
      g.lineWidth = S.hairline;
      g.stroke();
      g.setLineDash([]);
    }
  });

  const scanY = ((t * 42 + scroll * 0.04) % (h + 140)) - 70 + py * 0.38;
  const wash = linearGradient(g, 0, scanY - 70, 0, scanY + 70, [
    [0, cv72Rgba(C.mint, 0)],
    [0.5, cv72Rgba(C.mint, intensity * (0.045 + (p.pulse || 0) * 0.05))],
    [1, cv72Rgba(C.mint, 0)],
  ]);
  g.fillStyle = wash;
  g.fillRect(0, scanY - 70, w, 140);

  if ((p.pulse || 0) > 0.01 && active) {
    g.beginPath();
    g.arc(pointerX, pointerY, 8 + (1 - p.pulse) * 76, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, p.pulse * 0.22);
    g.lineWidth = S.hairline;
    g.stroke();
  }
  g.textBaseline = 'alphabetic';
}

function sxOffset(args) {
  const p = getPointer(args);
  return (p.x || 0) * 0.32 + (p.dragX || 0) * 0.2;
}

export function drawIdentityScanner(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pulse = args.pulse ?? p.pulse ?? 0;
  const scanBoost = pulse * 2.2;
  const X = w * 0.51 + sx * 11;
  const Y = h * 0.51 + sy * 8;
  const R = Math.min(w * 0.36, h * 0.42);
  const a = sx * 0.19;
  const b = sy * 0.15;
  const P = perspective(X, Y, R, sx, sy, a, b);

  const bg = g.createRadialGradient(X, Y, R * 0.08, X, Y, R * 1.9);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, 0.26 + hover * 0.05));
  bg.addColorStop(0.48, cv72Rgba(C.emerald, 0.16));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  const plate = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * TAU + t * 0.018;
    return P(Math.cos(angle) * 1.2, Math.sin(angle) * 1.16, Math.sin(angle * 2) * 0.05);
  });
  const plateFill = linearGradient(g, X - R, Y - R, X + R, Y + R, [0, 0.28, 0.56, 0.82, 1].map((offset, i) => [offset, i % 2 ? M.facet[i % 3] : M.mask[i % M.mask.length]]));
  polygon(g, plate, plateFill, cv72Rgba(C.mint, 0.3 + hover * 0.1), S.standard);
  for (let i = 0; i < plate.length; i += 1) {
    const next = (i + 1) % plate.length;
    const facet = [plate[i], plate[next], [X + (plate[next][0] - X) * 0.58, Y + (plate[next][1] - Y) * 0.58], [X + (plate[i][0] - X) * 0.58, Y + (plate[i][1] - Y) * 0.58]];
    polygon(g, facet, cv72Rgba(i % 2 ? M.facet[0] : M.facet[2], 0.25), cv72Rgba(C.mint, 0.1), S.hairline);
  }

  for (let i = 0; i < 7; i += 1) {
    const radius = 1.04 + i * 0.08;
    const direction = i % 2 ? -1 : 1;
    ring(g, P, radius, t * 0.11 * direction + sx * 0.06 + i, b * 0.55, cv72Rgba(i % 3 === 0 ? C.mintBright : C.mint, 0.24 - i * 0.018 + hover * 0.04), S.hairline, i % 2 ? [4, 9] : null, t * 9 * direction);
  }

  const corners = [[-1.34, -1.3], [1.34, -1.3], [1.34, 1.3], [-1.34, 1.3]];
  corners.forEach(([cx, cy], index) => {
    const point = P(cx, cy, 0);
    const size = R * 0.16;
    const sxSign = index === 0 || index === 3 ? 1 : -1;
    const sySign = index < 2 ? 1 : -1;
    g.strokeStyle = cv72Rgba(C.mintBright, 0.42 + hover * 0.18);
    g.lineWidth = S.fine;
    g.beginPath();
    g.moveTo(point[0], point[1] + sySign * size);
    g.lineTo(point[0], point[1]);
    g.lineTo(point[0] + sxSign * size, point[1]);
    g.stroke();
  });

  for (let i = 0; i < 21; i += 1) {
    const f = i / 20;
    const rx = (0.1 + f * 0.86) * R;
    const ry = (0.12 + f * 0.9) * R;
    const wobble = Math.sin(t * 0.5 + i * 0.36) * 0.024;
    g.beginPath();
    for (let k = 0; k <= 84; k += 1) {
      const angle = (k / 84) * TAU;
      const pinch = 1 - Math.pow(Math.abs(Math.sin(angle)), 1.7) * (0.16 + f * 0.2);
      const x = Math.cos(angle + wobble) * rx * pinch;
      const y = Math.sin(angle) * ry * (0.94 + Math.cos(angle * 2) * 0.045) - R * 0.04;
      const point = P(x / R, y / R, Math.sin(angle * 3 + i * 0.22) * 0.045);
      if (k === 0) g.moveTo(point[0], point[1]);
      else g.lineTo(point[0], point[1]);
    }
    g.closePath();
    g.strokeStyle = cv72Rgba(i % 4 === 0 ? C.mintBright : C.mint, 0.12 + (i % 3 === 0 ? 0.05 : 0) + hover * 0.05);
    g.lineWidth = i % 4 === 0 ? S.fine : S.hairline;
    g.stroke();
  }

  for (let i = 0; i < 20; i += 1) {
    const angle = (i / 20) * TAU + t * 0.07 + sx * 0.1;
    const radius = 0.96 + (i % 3) * 0.09;
    const from = P(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.84, Math.sin(angle * 2) * 0.08);
    const to = P(Math.cos(angle) * (radius - 0.16), Math.sin(angle) * (radius - 0.16) * 0.84, Math.sin(angle * 2) * 0.05);
    line(g, from, to, cv72Rgba(C.mint, 0.2 + hover * 0.06), S.hairline);
    dot(g, from, i % 5 === 0 ? 2.6 : 1.6, cv72Rgba(i % 5 === 0 ? C.mintBright : C.mint, 0.55));
    if (i % 5 === 0) {
      g.font = '8px monospace';
      g.fillStyle = cv72Rgba(C.mintDeep, 0.7);
      g.fillText(GLYPHS[i % GLYPHS.length] + GLYPHS[(i + 3) % GLYPHS.length], from[0] + 5, from[1] - 5);
    }
  }

  const beamY = Y + (Math.sin(t * 0.72 + scanBoost) * 0.68 + sy * 0.42) * R;
  const beam = linearGradient(g, X - R * 1.24, beamY, X + R * 1.24, beamY, [
    [0, cv72Rgba(C.mint, 0)],
    [0.22, cv72Rgba(C.mint, 0.12)],
    [0.5, cv72Rgba(C.mintBright, 0.58 + hover * 0.22 + pulse * 0.18)],
    [0.78, cv72Rgba(C.mint, 0.12)],
    [1, cv72Rgba(C.mint, 0)],
  ]);
  g.fillStyle = beam;
  g.fillRect(X - R * 1.24, beamY - 1.5, R * 2.48, 3);
  const wash = linearGradient(g, 0, beamY - R * 0.14, 0, beamY + R * 0.14, [
    [0, cv72Rgba(C.mint, 0)],
    [0.5, cv72Rgba(C.mint, 0.045 + pulse * 0.06)],
    [1, cv72Rgba(C.mint, 0)],
  ]);
  g.fillStyle = wash;
  g.fillRect(X - R * 1.1, beamY - R * 0.14, R * 2.2, R * 0.28);

  if (pulse > 0.01) {
    const radius = R * (0.28 + (1 - pulse) * 1.18);
    g.beginPath();
    g.arc(X, Y, radius, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, pulse * 0.46);
    g.lineWidth = S.fine;
    g.stroke();
  }

  g.shadowBlur = G.coreBlur * (0.6 + hover * 0.3);
  g.shadowColor = G.color;
  dot(g, [X, Y + R * 0.02], 3.4, cv72Rgba(C.mintBright, 0.9));
  g.shadowBlur = 0;

  g.font = '9px monospace';
  g.fillStyle = cv72Rgba(C.mint, 0.62);
  g.fillText('BIOMETRIC HASH // VERIFIED', Math.max(12, X - R * 0.66), Math.max(14, Y - R * 1.34));
  g.fillStyle = cv72Rgba(C.steel, 0.72);
  g.fillText('IDENTITY SIGNATURE', Math.max(12, X - R * 0.45), Math.min(h - 10, Y + R * 1.36));
}

export function drawIdentityMap(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const X = w * 0.5 + sx * 9;
  const Y = h * 0.5 + sy * 7;
  const R = Math.min(w * 0.33, h * 0.39);
  const P = perspective(X, Y, R, sx, sy, sx * 0.13, sy * 0.1);
  const pointerX = ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w;
  const pointerY = ((clamp(p.y || 0, -1.2, 1.2) + 1) / 2) * h;

  const bg = g.createRadialGradient(X, Y, 0, X, Y, R * 2);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, 0.2));
  bg.addColorStop(0.6, cv72Rgba(C.emerald, 0.1));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  for (let i = 0; i < 4; i += 1) {
    ring(g, P, 0.34 + i * 0.21, t * (i % 2 ? -0.07 : 0.07) + i, 0.24 + sy * 0.06, cv72Rgba(C.mint, 0.2 - i * 0.03 + hover * 0.03), S.hairline, i % 2 ? [3, 7] : null, t * 6);
  }

  mapNodes.forEach((node, i) => {
    let point = P(Math.cos(node.angle + t * 0.035 * (i % 2 ? -1 : 1)) * node.radius, Math.sin(node.angle + t * 0.035 * (i % 2 ? -1 : 1)) * node.radius * 0.76, node.depth * 0.2);
    const distance = Math.hypot(point[0] - pointerX, point[1] - pointerY);
    const proximity = Math.max(0, 1 - distance / (w * 0.2)) * (p.hover || 0);
    if (proximity > 0.01) {
      const angle = Math.atan2(point[1] - pointerY, point[0] - pointerX);
      point = [point[0] + Math.cos(angle) * proximity * 16, point[1] + Math.sin(angle) * proximity * 12];
    }
    line(g, [X, Y], point, cv72Rgba(C.mint, 0.11 + node.depth * 0.06), S.hairline);
    dot(g, point, 2.4 + node.depth * 1.5, cv72Rgba(i % 2 ? C.mintBright : C.mint, 0.52 + hover * 0.16));
    g.font = '9px monospace';
    g.fillStyle = cv72Rgba(C.steel, 0.7);
    const alignRight = point[0] < X;
    g.textAlign = alignRight ? 'right' : 'left';
    g.fillText(node.label, point[0] + (alignRight ? -8 : 8), point[1] - 8);
  });
  g.textAlign = 'left';

  const core = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * TAU - t * 0.09;
    return P(Math.cos(angle) * 0.32, Math.sin(angle) * 0.32, 0.12, -t * 0.09, sy * 0.06);
  });
  const coreFill = linearGradient(g, X - R * 0.4, Y - R * 0.4, X + R * 0.4, Y + R * 0.4, [
    [0, M.mask[0]],
    [0.5, M.facet[2]],
    [1, M.mask[3]],
  ]);
  polygon(g, core, coreFill, cv72Rgba(C.mintBright, 0.5), S.fine);
  g.font = `700 ${Math.max(20, Math.min(38, R * 0.36)).toFixed(0)}px Arial, sans-serif`;
  g.textAlign = 'center';
  g.fillStyle = cv72Rgba(C.mintBright, 0.9);
  g.fillText('SR', X, Y + R * 0.13);
  g.textAlign = 'left';

  if ((p.pulse || 0) > 0.01) {
    ring(g, P, 0.4 + (1 - p.pulse) * 0.9, t * 0.1, 0.24, cv72Rgba(C.mintBright, p.pulse * 0.4), S.fine, null, 0);
  }
}

export function drawLearningPath(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pointerX = ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w;
  const baseY = h * 0.56 + sy * 8;

  const bg = g.createRadialGradient(w * 0.7 + sx * 10, h * 0.4 + sy * 8, 0, w * 0.7, h * 0.4, Math.max(w, h) * 0.8);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, 0.18));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  for (let row = 0; row < 4; row += 1) {
    const y = h * (0.22 + row * 0.19) + sy * (2 + row * 2);
    g.strokeStyle = cv72Rgba(C.mint, 0.05 + row * 0.012);
    g.lineWidth = S.hairline;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(w * 0.3, y - 20 - sx * 5, w * 0.7, y + 20 + sy * 5, w, y);
    g.stroke();
  }

  const points = learningStops.map((label, i) => {
    const u = (i + 0.5) / learningStops.length;
    let x = w * u + sx * (6 + i * 2);
    let y = baseY + Math.sin(u * Math.PI * 2 + t * 0.25) * h * 0.13 + sy * (4 + i);
    const distance = Math.hypot(x - pointerX, y - (pointerYValue(p, h)));
    const proximity = Math.max(0, 1 - distance / (w * 0.2)) * (p.hover || 0);
    y -= proximity * 18;
    x += proximity * 7;
    return { x, y, label, i };
  });

  g.beginPath();
  points.forEach((point, i) => {
    if (i === 0) g.moveTo(point.x, point.y);
    else {
      const previous = points[i - 1];
      g.bezierCurveTo((previous.x + point.x) / 2, previous.y, (previous.x + point.x) / 2, point.y, point.x, point.y);
    }
  });
  g.strokeStyle = cv72Rgba(C.mintBright, 0.34 + hover * 0.12);
  g.lineWidth = S.fine;
  g.stroke();

  points.forEach((point) => {
    const pulse = (t * 0.24 + point.i * 0.19) % 1;
    g.beginPath();
    g.arc(point.x, point.y, 6 + pulse * 13, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mint, 0.16 * (1 - pulse));
    g.lineWidth = S.hairline;
    g.stroke();
    dot(g, [point.x, point.y], point.i % 2 ? 3 : 4, cv72Rgba(point.i % 2 ? C.mint : C.mintBright, 0.7));
    g.font = '9px monospace';
    g.fillStyle = cv72Rgba(C.steel, 0.72);
    g.textAlign = point.i === 0 ? 'left' : point.i === points.length - 1 ? 'right' : 'center';
    g.fillText(point.label, point.x, point.y + 28);
  });
  g.textAlign = 'left';
}

function pointerYValue(p, h) {
  return ((clamp(p.y || 0, -1.2, 1.2) + 1) / 2) * h;
}

export function drawJourneySignals(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, labels = [] } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pointerX = ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w;
  const pointerY = pointerYValue(p, h);
  const baseY = h * 0.5 + sy * 10;

  const bg = g.createRadialGradient(w * 0.76 + sx * 10, h * 0.42 + sy * 8, 0, w * 0.76, h * 0.42, Math.max(w, h) * 0.78);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, 0.2));
  bg.addColorStop(0.55, cv72Rgba(C.emerald, 0.1));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  for (let layer = 0; layer < 3; layer += 1) {
    g.beginPath();
    for (let i = 0; i <= 120; i += 1) {
      const u = i / 120;
      const x = u * w + sx * (4 + layer * 4);
      const distance = Math.abs(x - pointerX);
      const proximity = Math.max(0, 1 - distance / (w * 0.2)) * (p.hover || 0);
      const y = baseY + Math.sin(u * Math.PI * 8 + t * (0.42 + layer * 0.08) + layer) * (12 + layer * 9) + sy * (3 + layer * 3) - proximity * (14 + layer * 7);
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokeStyle = cv72Rgba(layer === 0 ? C.mintBright : C.mint, 0.16 - layer * 0.035 + hover * 0.04);
    g.lineWidth = layer === 0 ? S.fine : S.hairline;
    g.stroke();
  }

  labels.slice(0, 6).forEach((label, i) => {
    const u = (i + 0.5) / Math.max(1, Math.min(6, labels.length));
    const x = u * w + sx * 5;
    const y = baseY + sy * 6 + (i % 2 ? 30 : -30);
    const pulse = (t * 0.22 + i * 0.16) % 1;
    g.beginPath();
    g.arc(x, y, 4 + pulse * 10, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mint, 0.18 * (1 - pulse));
    g.lineWidth = S.hairline;
    g.stroke();
    dot(g, [x, y], i % 2 ? 2.5 : 3.5, cv72Rgba(C.mintBright, 0.62));
    line(g, [x, y], [x, baseY], cv72Rgba(C.mint, 0.1), S.hairline);
    g.font = '9px monospace';
    g.fillStyle = cv72Rgba(C.steel, 0.68);
    g.textAlign = i === 0 ? 'left' : i === labels.length - 1 ? 'right' : 'center';
    g.fillText(label.toUpperCase(), x, i % 2 ? y + 22 : y - 16);
  });
  g.textAlign = 'left';

  if ((p.pulse || 0) > 0.01) {
    const x = pointerX;
    const y = pointerY;
    g.beginPath();
    g.arc(x, y, 8 + (1 - p.pulse) * 64, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, p.pulse * 0.32);
    g.lineWidth = S.hairline;
    g.stroke();
  }
}

export function drawUndergroundNetwork(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pointerX = ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w;
  const pointerY = pointerYValue(p, h);
  const interact = Math.max(p.hover || 0, Math.min(1, Math.abs(p.x || 0) + Math.abs(p.y || 0)) * 0.4);

  const bg = g.createRadialGradient(w * 0.6 + sx * 10, h * 0.52 + sy * 8, 0, w * 0.6, h * 0.52, Math.max(w, h) * 0.8);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, 0.2));
  bg.addColorStop(0.55, cv72Rgba(C.emerald, 0.12));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  const nodes = undergroundNodes.map((node, i) => {
    let x = node.x * w + Math.sin(t * 0.1 + node.phase) * (8 + node.depth * 12) + sx * (4 + node.depth * 12);
    let y = node.y * h + Math.cos(t * 0.09 + node.phase) * (6 + node.depth * 10) + sy * (3 + node.depth * 9);
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.22));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * 20;
      y += Math.sin(angle) * proximity * 15;
    }
    return { x, y, depth: node.depth, i };
  });

  undergroundEdges.forEach((edge, index) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    const alpha = 0.08 + (0.5 + 0.5 * Math.sin(t * 0.18 + edge.phase)) * 0.1;
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    const bend = interact * Math.max(0, 1 - Math.hypot(midX - pointerX, midY - pointerY) / (w * 0.24));
    g.beginPath();
    g.moveTo(from.x, from.y);
    g.quadraticCurveTo(midX + (midX - pointerX) * 0.34 * bend, midY + (midY - pointerY) * 0.34 * bend, to.x, to.y);
    g.strokeStyle = cv72Rgba(C.mint, alpha + hover * 0.04);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (t * (0.12 + (index % 4) * 0.025) + edge.phase / TAU) % 1;
    const inv = 1 - u;
    const controlX = midX + (midX - pointerX) * 0.34 * bend;
    const controlY = midY + (midY - pointerY) * 0.34 * bend;
    const packetX = inv * inv * from.x + 2 * inv * u * controlX + u * u * to.x;
    const packetY = inv * inv * from.y + 2 * inv * u * controlY + u * u * to.y;
    dot(g, [packetX, packetY], 1.4 + alpha * 3, cv72Rgba(C.mintBright, 0.58));
  });

  nodes.forEach((node) => {
    dot(g, [node.x, node.y], 1.2 + node.depth * 2.2, cv72Rgba(node.i % 5 === 0 ? C.mintBright : C.mint, 0.36 + node.depth * 0.24));
    if (node.i % 5 === 0) {
      g.beginPath();
      g.arc(node.x, node.y, 8 + ((t * 0.2 + node.i * 0.13) % 1) * 16, 0, TAU);
      g.strokeStyle = cv72Rgba(C.mint, 0.14);
      g.lineWidth = S.hairline;
      g.stroke();
    }
  });

  const coreX = w * 0.58 + sx * 10;
  const coreY = h * 0.5 + sy * 8;
  const coreR = Math.min(w, h) * 0.12;
  const core = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * TAU + t * 0.08;
    return [coreX + Math.cos(angle) * coreR, coreY + Math.sin(angle) * coreR * 0.82];
  });
  polygon(g, core, cv72Rgba(M.facet[1], 0.72), cv72Rgba(C.mintBright, 0.48), S.fine);
  const coreGlow = g.createRadialGradient(coreX, coreY, 0, coreX, coreY, coreR * 1.4);
  coreGlow.addColorStop(0, cv72Rgba(C.mintBright, 0.42));
  coreGlow.addColorStop(1, cv72Rgba(C.emerald, 0));
  g.fillStyle = coreGlow;
  g.beginPath();
  g.arc(coreX, coreY, coreR * 1.4, 0, TAU);
  g.fill();

  g.font = '9px monospace';
  g.fillStyle = cv72Rgba(C.mint, 0.5);
  g.fillText('ENCRYPTED RELAY MAP', 18, 22);
  g.fillStyle = cv72Rgba(C.steel, 0.48);
  g.fillText('SIMULATED NETWORK', 18, 38);
}
