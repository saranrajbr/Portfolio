import {
  CV72_AMBIENT_TOKENS,
  CV72_ANIMATION_COLORS,
  CV72_ANIMATION_GLOW,
  CV72_ANIMATION_MATERIALS,
  CV72_ANIMATION_MOTION,
  CV72_ANIMATION_STROKES,
  cv72Rgba,
} from '../../config/animationStyle';
import { dot, line, linearGradient, perspective, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const MATERIAL = CV72_ANIMATION_MATERIALS;
const GLOW = CV72_ANIMATION_GLOW;
const MOTION = CV72_ANIMATION_MOTION;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', 'E', 'S', 'H'];
const PACKETS = ['0101', '0xAF', 'ENC', '1010', 'RELAY', '0C7D'];
const relayNodes = Array.from({ length: 26 }, (_, i) => ({
  x: rnd(i + 21),
  y: rnd(i + 117),
  depth: i % 4,
  phase: rnd(i + 233) * TAU,
}));
const relayEdges = [];
for (let i = 0; i < relayNodes.length; i += 1) {
  relayEdges.push({ a: i, b: (i + 4) % relayNodes.length, depth: i % 4 });
  if (i % 3 === 0) relayEdges.push({ a: i, b: (i + 11) % relayNodes.length, depth: (i + 2) % 4 });
}

function pointerOf(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

function offsets(args, scale = 1) {
  const p = pointerOf(args);
  const active = args.paused ? 0 : 1;
  return [
    active * (clamp(p.x || 0, -1.3, 1.3) * 15 * scale + clamp(p.dragX || 0, -1.4, 1.4) * 8 * scale),
    active * (clamp(p.y || 0, -1.3, 1.3) * 11 * scale + clamp(p.dragY || 0, -1.4, 1.4) * 5 * scale),
  ];
}

function text(g, value, x, y, { color = C.steel, alpha = 0.6, size = 9, align = 'left' } = {}) {
  g.font = `${size}px monospace`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(value, x, y);
  g.textAlign = 'left';
}

function backdrop(g, w, h, x, y, radius, intensity = 0.22) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, cv72Rgba(C.mintDeep, intensity));
  glow.addColorStop(0.55, cv72Rgba(C.emerald, intensity * 0.62));
  glow.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

function hexPoints(project, radius, rotation, depth) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = rotation + (i / 6) * TAU;
    return project(Math.cos(angle) * radius, Math.sin(angle) * radius, depth);
  });
}

function drawRelayWeb(g, w, h, t, px, py, hover, intensity, active) {
  const nodes = relayNodes.map((node) => {
    const x = node.x * w + Math.sin(t * (0.06 + node.depth * 0.02) + node.phase) * (3 + node.depth * 4) + px * (0.08 + node.depth * 0.14);
    const y = node.y * h + Math.cos(t * 0.07 + node.phase) * (2 + node.depth * 3) + py * (0.07 + node.depth * 0.12);
    return [x, y, node.depth];
  });

  relayEdges.forEach((edge, i) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    line(g, from, to, cv72Rgba(C.mintDeep, intensity * (0.035 + edge.depth * 0.018 + hover * 0.012)), S.hairline);
    const u = (active * t * (0.09 + edge.depth * 0.025) + i * 0.17) % 1;
    dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1 + edge.depth * 0.25, cv72Rgba(C.mintBright, intensity * (0.2 + hover * 0.1)));
  });

  nodes.forEach((node, i) => {
    dot(g, node, i % 5 === 0 ? 1.8 : 1, cv72Rgba(i % 5 === 0 ? C.mintBright : C.mint, intensity * (0.08 + node[2] * 0.05)));
  });

  return nodes;
}

export function drawContactAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = CV72_AMBIENT_TOKENS.intensity, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.3, 1.3) * 26 + clamp(p.dragX || 0, -1.4, 1.4) * 12);
  const py = active * (clamp(p.y || 0, -1.3, 1.3) * 18 + clamp(p.dragY || 0, -1.4, 1.4) * 9);
  const hover = active * (p.hover || 0);
  const pointerX = ((clamp(p.x || 0, -1.3, 1.3) + 1.3) / 2.6) * w;
  const pointerY = ((clamp(p.y || 0, -1.3, 1.3) + 1.3) / 2.6) * h;
  const drift = active * Math.sin(scroll * 0.00042) * 16;

  backdrop(g, w, h, w * 0.74 + px, h * 0.24 + py, Math.max(w, h) * 0.92, intensity * 0.32);
  const lower = g.createRadialGradient(w * 0.18 + px * 0.45, h * 0.86 + py * 0.3, 0, w * 0.18 + px * 0.45, h * 0.86 + py * 0.3, Math.max(w, h) * 0.62);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.2));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  for (let layer = 0; layer < 4; layer += 1) {
    const depth = layer / 3;
    const baseY = h * (0.26 + depth * 0.17) + py * (0.08 + depth * 0.18) + drift * (0.06 + depth * 0.06);
    for (let i = 0; i <= 90; i += 1) {
      const x0 = (i / 90) * w;
      const x1 = ((i + 1) / 90) * w;
      const wave0 = Math.sin(x0 * 0.007 + active * t * (0.32 + depth * 0.14) + layer * 1.2) * (8 + depth * 16);
      const wave1 = Math.sin(x1 * 0.007 + active * t * (0.32 + depth * 0.14) + layer * 1.2) * (8 + depth * 16);
      line(g, [x0 + px * (0.03 + depth * 0.08), baseY + wave0], [x1 + px * (0.03 + depth * 0.08), baseY + wave1], cv72Rgba(C.mint, intensity * (0.03 + depth * 0.018 + hover * 0.012)), S.hairline);
    }
  }

  drawRelayWeb(g, w, h, t, px, py, hover, intensity, active);

  for (let i = 0; i < 58; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 421) * w + px * (0.04 + depth * 0.12);
    const y = ((rnd(i + 531) * (h + 80) + active * t * (6 + depth * 5) + drift * 0.4) % (h + 80)) - 40 + py * (0.03 + depth * 0.08);
    const d = Math.hypot(x - pointerX, y - pointerY);
    const near = active * Math.max(0, 1 - d / (w * 0.12)) * (0.4 + hover * 0.6);
    text(g, GLYPHS[(i + Math.floor(t * 1.8)) % GLYPHS.length], x, y, {
      color: depth > 1 ? C.mintDeep : C.mint,
      alpha: intensity * (0.055 + depth * 0.025 + near * 0.18),
      size: 7 + depth,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [pointerX + x, pointerY + y], 8 + (1 - p.pulse) * 92, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.18), S.hairline);
  }
}

export function drawContactPortalExpanded(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 1.1);
  const X = w * 0.53 + dx + sx * 10;
  const Y = h * 0.5 + dy + sy * 8;
  const R = Math.min(w * 0.42, h * 0.44);
  const angleA = t * MOTION.rotationSpeed + sx * 0.1;
  const angleB = 0.28 + sy * 0.1;
  const P = perspective(X, Y, R, sx * 1.2, sy * 1.2, angleA, angleB);
  const pulse = (p.pulse || 0) * active;

  backdrop(g, w, h, X, Y, Math.max(w, h) * 0.84, 0.26 + hover * 0.05);

  for (let i = 0; i < 160; i += 1) {
    const star = rnd(i + 900);
    const y = ((rnd(i + 300) + active * t * 0.008 * (star + 0.1)) % 1) * h;
    dot(g, [rnd(i) * w + dx * 0.2, y], 0.4 + star, cv72Rgba(C.mint, 0.1 + star * 0.07));
    if (i % 26 === 0) {
      text(g, PACKETS[i % PACKETS.length], rnd(i) * w + dx * 0.2, y, { color: C.mint, alpha: 0.18, size: 8 });
    }
  }

  for (let k = 0; k < 9; k += 1) {
    const side = k % 2 ? -1 : 1;
    const from = [side < 0 ? 0 : w, Y + (k - 4) * R * 0.2 + dy * 0.3];
    const to = [X + side * R * 0.46, Y + Math.sin(k) * R * 0.18];
    const mid = [(from[0] + to[0]) / 2, Y + Math.cos(k * 1.7 + active * t * 0.32) * R * 0.42];
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.quadraticCurveTo(mid[0], mid[1], to[0], to[1]);
    g.strokeStyle = cv72Rgba(C.mint, 0.16 + (k % 3) * 0.035 + hover * 0.06);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (active * t * 0.2 + k * 0.13) % 1;
    const inv = 1 - u;
    const packet = [
      inv * inv * from[0] + 2 * inv * u * mid[0] + u * u * to[0],
      inv * inv * from[1] + 2 * inv * u * mid[1] + u * u * to[1],
    ];
    g.shadowBlur = GLOW.signalBlur;
    g.shadowColor = GLOW.color;
    dot(g, packet, 1.8 + hover * 0.9, cv72Rgba(C.mintBright, 0.72 + hover * 0.2));
    g.shadowBlur = 0;
  }

  for (let k = 0; k < 15; k += 1) {
    const radius = 0.13 + k * 0.079;
    const direction = k % 3 === 0 ? -1 : 1;
    const rotation = active * t * MOTION.rotationSpeed * direction + k * 0.21 + sx * 0.08;
    const tilt = 0.34 + (k % 4) * 0.13 + sy * 0.06;
    ring(g, P, radius, rotation, tilt, cv72Rgba(k % 4 === 0 ? C.mintBright : C.mint, (k % 4 === 0 ? 0.3 : 0.19) + hover * 0.08), S.hairline, [2, 8], active * t * 8 * direction);
  }

  for (let i = 0; i < 54; i += 1) {
    const u = (i / 54) * TAU + active * t * 0.046;
    const inner = P(Math.cos(u) * 1.3, Math.sin(u) * 1.3, 0, 0, 0.3);
    const outerRadius = i % 4 === 0 ? 1.43 : 1.37;
    const outer = P(Math.cos(u) * outerRadius, Math.sin(u) * outerRadius, 0, 0, 0.3);
    line(g, inner, outer, cv72Rgba(C.mint, i % 4 === 0 ? 0.36 : 0.16), i % 4 === 0 ? S.fine : S.hairline);
  }

  for (let i = 0; i < 14; i += 1) {
    const relayAngle = active * t * 0.46 + i * (TAU / 14);
    const point = P(Math.cos(relayAngle) * 1.42, Math.sin(relayAngle) * 1.42, Math.sin(relayAngle * 3) * 0.12);
    line(g, [X, Y], point, cv72Rgba(C.mint, 0.13 + hover * 0.04), S.hairline);
    dot(g, point, i % 3 === 0 ? 2.4 : 1.7, cv72Rgba(C.mint, 0.42 + hover * 0.12));
    const u = (active * t * 0.28 + i * 0.07) % 1;
    dot(g, [X + (point[0] - X) * u, Y + (point[1] - Y) * u], 1.5, cv72Rgba(C.mintBright, 0.58));
  }

  const onionLayers = [
    { radius: 0.78, depth: -0.24, rotation: -active * t * 0.22, fill: MATERIAL.portal[1], stroke: 0.2 },
    { radius: 0.58, depth: 0, rotation: active * t * 0.2, fill: MATERIAL.portal[2], stroke: 0.32 },
    { radius: 0.38, depth: 0.26, rotation: -active * t * 0.32, fill: MATERIAL.portal[3], stroke: 0.5 },
  ];

  onionLayers.forEach((layer, index) => {
    const back = hexPoints(P, layer.radius, layer.rotation - 0.18, layer.depth - 0.22);
    const front = hexPoints(P, layer.radius, layer.rotation, layer.depth);
    polygon(g, back, cv72Rgba(layer.fill, 0.7), cv72Rgba(C.mint, 0.14), S.fine);
    for (let i = 0; i < 6; i += 1) line(g, back[i], front[i], cv72Rgba(C.mint, 0.2 + hover * 0.06), S.hairline);
    const fill = linearGradient(g, X - R * 0.5, Y - R * 0.5, X + R * 0.5, Y + R * 0.5, [
      [0, MATERIAL.portal[index % MATERIAL.portal.length]],
      [0.54, MATERIAL.portal[(index + 2) % MATERIAL.portal.length]],
      [1, MATERIAL.portal[(index + 1) % MATERIAL.portal.length]],
    ]);
    polygon(g, front, fill, cv72Rgba(C.mint, layer.stroke + hover * 0.08), index === 2 ? S.standard : S.fine);
    for (let i = 0; i < 6; i += 1) {
      const next = (i + 1) % 6;
      const facet = [front[i], front[next], [X + (front[next][0] - X) * 0.52, Y + (front[next][1] - Y) * 0.52], [X + (front[i][0] - X) * 0.52, Y + (front[i][1] - Y) * 0.52]];
      polygon(g, facet, cv72Rgba(i % 2 ? MATERIAL.facet[0] : MATERIAL.facet[2], 0.24), cv72Rgba(C.mint, 0.12), S.hairline);
    }
  });

  g.shadowBlur = GLOW.coreBlur;
  g.shadowColor = GLOW.brightColor;
  const core = g.createRadialGradient(X, Y, 0, X, Y, R * 0.2);
  core.addColorStop(0, cv72Rgba(C.mintBright, 0.9 + hover * 0.08 + pulse * 0.08));
  core.addColorStop(0.38, cv72Rgba(C.mint, 0.5 + hover * 0.08));
  core.addColorStop(1, cv72Rgba(C.emerald, 0));
  g.fillStyle = core;
  g.beginPath();
  g.arc(X, Y, R * 0.2, 0, TAU);
  g.fill();
  g.shadowBlur = 0;
  dot(g, [X, Y], R * 0.035, cv72Rgba(C.mintBright, 0.9));

  if (pulse > 0.01) {
    const pulseRadius = 0.38 + (1 - pulse) * 1.5;
    ring(g, P, pulseRadius, active * t * 0.2, angleB, cv72Rgba(C.mintBright, pulse * 0.46), S.standard);
    ring(g, P, pulseRadius * 0.82, -active * t * 0.24, 0.34 + sy * 0.1, cv72Rgba(C.mint, pulse * 0.26), S.fine, [3, 7], active * t * 12);
  }

  text(g, 'SECURE CHANNEL / CONNECT', X - R * 1.15, Y - R * 1.38, { color: C.mint, alpha: 0.5 + hover * 0.1, size: 9 });
  text(g, 'ONION-LAYERED VISUAL / DECORATIVE', X - R * 1.15, Y + R * 1.48, { color: C.steel, alpha: 0.56, size: 8 });
}

export function drawCollaborationSignal(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.7);
  const left = [w * 0.2 + dx, h * 0.5 + dy];
  const right = [w * 0.8 + dx, h * 0.5 + dy * 0.7];
  const pulse = (p.pulse || 0) * active;

  backdrop(g, w, h, w * (0.5 + sx * 0.06), h * 0.5 + sy * 0.05, Math.max(w, h) * 0.7, 0.22 + hover * 0.04);
  text(g, 'COLLABORATION SIGNAL / DECORATIVE', Math.max(14, w * 0.05), Math.max(18, h * 0.12), { color: C.mint, alpha: 0.68, size: 8 });
  text(g, 'NO ANONYMITY CLAIM', w - Math.max(14, w * 0.05), Math.max(18, h * 0.12), { color: C.steel, alpha: 0.58, size: 8, align: 'right' });

  for (let layer = 0; layer < 3; layer += 1) {
    const yBase = h * (0.36 + layer * 0.14) + dy * (0.2 + layer * 0.1);
    for (let i = 0; i < 70; i += 1) {
      const x0 = left[0] + ((right[0] - left[0]) * i) / 70;
      const x1 = left[0] + ((right[0] - left[0]) * (i + 1)) / 70;
      const y0 = yBase + Math.sin(i * 0.28 + active * t * (1.1 + layer * 0.2) + sx * 1.4) * (5 + layer * 3);
      const y1 = yBase + Math.sin((i + 1) * 0.28 + active * t * (1.1 + layer * 0.2) + sx * 1.4) * (5 + layer * 3);
      line(g, [x0, y0], [x1, y1], cv72Rgba(C.mint, 0.1 + layer * 0.035 + hover * 0.05), S.hairline);
    }
  }

  for (let i = 0; i < 6; i += 1) {
    const cx = left[0] + ((right[0] - left[0]) * (i + 1)) / 7;
    const cy = h * 0.5 + Math.sin(i * 1.8 + active * t * 0.4) * h * 0.12 + dy * 0.2;
    ring(g, (x, y) => [cx + x, cy + y], 8 + (i % 3) * 3, active * t * 0.4 + i, 0.2, cv72Rgba(C.mint, 0.22 + hover * 0.08), S.hairline, [3, 6]);
    dot(g, [cx, cy], 1.8 + hover, cv72Rgba(C.mintBright, 0.5));
    const u = (active * t * 0.22 + i * 0.16) % 1;
    const from = u < 0.5 ? left : right;
    dot(g, [from[0] + (cx - from[0]) * (u < 0.5 ? u * 2 : (1 - u) * 2), from[1] + (cy - from[1]) * (u < 0.5 ? u * 2 : (1 - u) * 2)], 1.6, cv72Rgba(C.mintBright, 0.56 + hover * 0.14));
  }

  [left, right].forEach((center, index) => {
    ring(g, (x, y) => [center[0] + x, center[1] + y], Math.min(w, h) * 0.13, active * t * (index ? -0.3 : 0.3), 0.25, cv72Rgba(C.mint, 0.34 + hover * 0.1), S.fine, [16, 8]);
    ring(g, (x, y) => [center[0] + x, center[1] + y], Math.min(w, h) * 0.09, -active * t * (index ? 0.42 : 0.36), 0.12, cv72Rgba(C.mintDeep, 0.4), S.hairline, [2, 9]);
    dot(g, center, 4 + hover, cv72Rgba(C.mintBright, 0.72));
  });

  if (pulse > 0.01) {
    ring(g, (x, y) => [right[0] + x, right[1] + y], 10 + (1 - pulse) * 88, 0, 0, cv72Rgba(C.mintBright, pulse * 0.24), S.hairline);
  }
}

export function drawChannelBoundary(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.55);
  const cx = w * 0.5 + dx;
  const cy = h * 0.5 + dy;
  const radius = Math.min(w, h) * 0.26;

  backdrop(g, w, h, cx, cy, Math.max(w, h) * 0.68, 0.2 + hover * 0.04);
  text(g, 'ORDINARY CHANNELS / DECORATIVE SIGNAL', Math.max(14, w * 0.05), Math.max(18, h * 0.12), { color: C.mint, alpha: 0.66, size: 8 });

  for (let i = 0; i < 4; i += 1) {
    const y = h * (0.32 + i * 0.12) + dy * (0.15 + i * 0.08);
    const amplitude = 7 + i * 2;
    for (let j = 0; j < 80; j += 1) {
      const x0 = (j / 80) * w;
      const x1 = ((j + 1) / 80) * w;
      const wave0 = Math.sin(x0 * 0.012 + active * t * (0.8 + i * 0.15) + i) * amplitude;
      const wave1 = Math.sin(x1 * 0.012 + active * t * (0.8 + i * 0.15) + i) * amplitude;
      line(g, [x0, y + wave0], [x1, y + wave1], cv72Rgba(C.mintDeep, 0.09 + hover * 0.04), S.hairline);
    }
    for (let k = 0; k < 6; k += 1) {
      const x = ((active * t * (16 + i * 4) + k * w * 0.18) % (w + 40)) - 20;
      dot(g, [x, y + Math.sin(x * 0.012 + active * t + i) * amplitude], 1.2, cv72Rgba(C.mintBright, 0.34 + hover * 0.12));
    }
  }

  ring(g, (x, y) => [cx + x, cy + y], radius, active * t * 0.22, 0.28, cv72Rgba(C.mint, 0.32 + hover * 0.1), S.fine, [14, 8]);
  ring(g, (x, y) => [cx + x, cy + y], radius * 0.68, -active * t * 0.3, 0.18, cv72Rgba(C.mintDeep, 0.38), S.hairline, [2, 10]);
  for (let i = 0; i < 12; i += 1) {
    const angle = active * t * 0.16 + i * (TAU / 12);
    dot(g, [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius * 0.58], 1.8, cv72Rgba(C.mintBright, 0.42 + hover * 0.12));
  }
  text(g, 'NO ANONYMITY OR ENCRYPTION CLAIM', cx, cy + radius * 0.16, { color: C.steel, alpha: 0.72, size: 8, align: 'center' });

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [cx + x, cy + y], radius * 0.7 + (1 - p.pulse) * radius * 0.9, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.22), S.hairline);
  }
}
