import {
  CV72_AMBIENT_TOKENS,
  CV72_ANIMATION_COLORS,
  CV72_ANIMATION_GLOW,
  CV72_ANIMATION_MATERIALS,
  CV72_ANIMATION_MOTION,
  CV72_ANIMATION_STROKES,
  cv72Rgba,
} from '../../config/animationStyle';
import { dot, line, polygon, prepareCanvas } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const MATERIAL = CV72_ANIMATION_MATERIALS;
const GLOW = CV72_ANIMATION_GLOW;
const MOTION = CV72_ANIMATION_MOTION;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', 'E'];
const fragments = Array.from({ length: 72 }, (_, i) => ({
  x: rnd(i + 41),
  y: rnd(i + 173),
  depth: i % 4,
  phase: rnd(i + 317) * TAU,
  glyph: i % GLYPHS.length,
}));
const relayEdges = Array.from({ length: 16 }, (_, i) => ({
  a: i,
  b: (i + 5) % 16,
  depth: i % 3,
  phase: rnd(i + 907) * TAU,
}));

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

function label(g, value, x, y, { color = C.steel, alpha = 0.6, size = 9, align = 'left' } = {}) {
  g.font = `${size}px monospace`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(value, x, y);
  g.textAlign = 'left';
}

function backdrop(g, w, h, x, y, radius, intensity) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, cv72Rgba(C.emerald, intensity));
  glow.addColorStop(0.6, cv72Rgba(C.mintDeep, intensity * 0.34));
  glow.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

function brokenLine(g, from, to, color, width, gap = 0.24) {
  const segments = [[0, 0.5 - gap / 2], [0.5 + gap / 2, 1]];
  segments.forEach(([start, end]) => {
    line(g, [
      from[0] + (to[0] - from[0]) * start,
      from[1] + (to[1] - from[1]) * start,
    ], [
      from[0] + (to[0] - from[0]) * end,
      from[1] + (to[1] - from[1]) * end,
    ], color, width);
  });
  const breakPoint = [
    from[0] + (to[0] - from[0]) * 0.5,
    from[1] + (to[1] - from[1]) * 0.5,
  ];
  line(g, [breakPoint[0] - 3, breakPoint[1] - 3], [breakPoint[0] + 3, breakPoint[1] + 3], color, width);
  line(g, [breakPoint[0] + 3, breakPoint[1] - 3], [breakPoint[0] - 3, breakPoint[1] + 3], color, width);
}

function arc(g, cx, cy, radius, start, end, color, width) {
  g.beginPath();
  g.arc(cx, cy, radius, start, end);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke();
}

function hexRing(g, cx, cy, radius, rotation, color, width, gaps = [0.12, 0.1, 0.14, 0.1, 0.12, 0.1]) {
  for (let i = 0; i < 6; i += 1) {
    const start = rotation + (i / 6) * TAU + gaps[i] / 2;
    const end = rotation + ((i + 1) / 6) * TAU - gaps[(i + 1) % 6] / 2;
    arc(g, cx, cy, radius, start, end, color, width);
  }
}

export function drawNotFoundAmbient(args) {
  const { canvas, t = 0, intensity = CV72_AMBIENT_TOKENS.intensity, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.3, 1.3) * 24 + clamp(p.dragX || 0, -1.4, 1.4) * 10);
  const py = active * (clamp(p.y || 0, -1.3, 1.3) * 16 + clamp(p.dragY || 0, -1.4, 1.4) * 7);
  const hover = active * (p.hover || 0);

  backdrop(g, w, h, w * 0.72 + px, h * 0.28 + py, Math.max(w, h) * 0.86, intensity * 0.3);

  for (let layer = 0; layer < 3; layer += 1) {
    const depth = layer / 2;
    for (let i = 0; i < 24; i += 1) {
      const angle = (i / 24) * TAU + active * t * (0.012 + depth * 0.01) + layer * 0.7;
      const radius = Math.min(w, h) * (0.18 + depth * 0.16) + Math.sin(i * 1.7 + t * 0.2) * 18;
      const x = w * 0.72 + px * (0.2 + depth * 0.3) + Math.cos(angle) * radius;
      const y = h * 0.34 + py * (0.2 + depth * 0.3) + Math.sin(angle) * radius * 0.62;
      line(g, [x - 6 - depth * 5, y], [x + 5 + depth * 5, y], cv72Rgba(C.mintDeep, intensity * (0.03 + depth * 0.02 + hover * 0.01)), S.hairline);
      if (i % 4 === 0) {
        dot(g, [x, y], 1 + depth, cv72Rgba(C.mint, intensity * (0.08 + hover * 0.04)));
      }
    }
  }

  const nodes = Array.from({ length: relayEdges.length }, (_, i) => {
    const fragment = fragments[i + 8];
    return [
      fragment.x * w + px * (0.05 + (i % 3) * 0.1),
      fragment.y * h + py * (0.05 + (i % 3) * 0.08),
      i % 3,
    ];
  });

  relayEdges.forEach((edge, i) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    brokenLine(g, from, to, cv72Rgba(C.mintDeep, intensity * (0.05 + edge.depth * 0.015 + hover * 0.012)), S.hairline, 0.34);
    const u = (active * t * (0.07 + edge.depth * 0.02) + i * 0.14) % 1;
    if (u < 0.34 || u > 0.66) {
      dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1.1, cv72Rgba(C.mint, intensity * (0.18 + hover * 0.08)));
    }
  });

  nodes.forEach((node, i) => {
    dot(g, node, i % 5 === 0 ? 1.7 : 1, cv72Rgba(C.mint, intensity * (0.08 + node[2] * 0.04)));
  });

  fragments.forEach((fragment) => {
    const depth = fragment.depth;
    const x = fragment.x * w + px * (0.04 + depth * 0.12);
    const y = ((fragment.y * (h + 60) + active * t * (5 + depth * 6)) % (h + 60)) - 30 + py * (0.03 + depth * 0.08);
    const value = GLYPHS[(fragment.glyph + Math.floor(active * t * 1.2)) % GLYPHS.length];
    label(g, value, x, y, { color: depth > 1 ? C.mintDeep : C.mint, alpha: intensity * (0.05 + depth * 0.025 + hover * 0.02), size: 7 + depth });
  });
}

export function drawRelayFailure(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointerOf(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 1.05);
  const X = w * 0.52 + dx;
  const Y = h * 0.5 + dy;
  const R = Math.min(w * 0.4, h * 0.42);
  const pulse = (p.pulse || 0) * active;
  const rotation = active * t * MOTION.slowRotation + sx * 0.06;

  backdrop(g, w, h, X, Y, Math.max(w, h) * 0.8, 0.26 + hover * 0.04);

  for (let i = 0; i < 110; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 511) * w + dx * 0.2;
    const y = ((rnd(i + 631) + active * t * 0.004 * (depth + 0.4)) % 1) * h + pyOffset(pyFrom(args, dy), depth);
    dot(g, [x, y], 0.4 + depth * 0.2, cv72Rgba(C.mint, 0.08 + depth * 0.025));
    if (i % 24 === 0) {
      label(g, GLYPHS[i % GLYPHS.length], x, y, { color: C.mint, alpha: 0.18, size: 8 });
    }
  }

  for (let ringIndex = 0; ringIndex < 8; ringIndex += 1) {
    const radius = 0.42 + ringIndex * 0.14;
    const direction = ringIndex % 3 === 0 ? -1 : 1;
    const start = rotation * direction + ringIndex * 0.23;
    const color = cv72Rgba(ringIndex % 3 === 0 ? C.mintBright : C.mint, 0.12 + (ringIndex % 3) * 0.04 + hover * 0.04);
    arc(g, X, Y, R * radius, start, start + Math.PI * (0.64 + (ringIndex % 2) * 0.2), color, S.hairline);
    arc(g, X, Y, R * radius, start + Math.PI * 1.08, start + Math.PI * 1.54, color, S.hairline);
  }

  const relays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * TAU - rotation * 0.7;
    return [
      X + Math.cos(angle) * R * 1.22 + sx * 3,
      Y + Math.sin(angle) * R * 0.84 + sy * 3,
      angle,
    ];
  });

  relays.forEach((relay, i) => {
    const target = [
      X + Math.cos(relay[2]) * R * 0.58,
      Y + Math.sin(relay[2]) * R * 0.4,
    ];
    brokenLine(g, relay, target, cv72Rgba(C.mint, 0.16 + (i % 3) * 0.04 + hover * 0.05), S.hairline, 0.3);
    const u = (active * t * (0.09 + (i % 3) * 0.02) + i * 0.12) % 1;
    if (u < 0.34 || u > 0.66) {
      dot(g, [relay[0] + (target[0] - relay[0]) * u, relay[1] + (target[1] - relay[1]) * u], 1.5, cv72Rgba(C.mintBright, 0.42 + hover * 0.1));
    }
    hexRing(g, relay[0], relay[1], 9 + (i % 3) * 2, active * t * 0.12 + i, cv72Rgba(C.mintDeep, 0.3), S.hairline, [0.3, 0.3, 0.3, 0.3, 0.3, 0.3]);
    dot(g, relay, 2.1, cv72Rgba(i % 4 === 0 ? C.mintBright : C.mint, 0.48 + hover * 0.12));
  });

  const back = Array.from({ length: 6 }, (_, i) => {
    const angle = -rotation * 1.3 + (i / 6) * TAU;
    return [X + Math.cos(angle) * R * 0.56, Y + Math.sin(angle) * R * 0.56];
  });
  const front = Array.from({ length: 6 }, (_, i) => {
    const angle = rotation + (i / 6) * TAU;
    return [X + Math.cos(angle) * R * 0.44, Y + Math.sin(angle) * R * 0.44];
  });
  polygon(g, back, cv72Rgba(MATERIAL.mask[1], 0.65), cv72Rgba(C.mintDeep, 0.3), S.fine);
  for (let i = 0; i < 6; i += 1) {
    if (i !== 2 && i !== 5) line(g, back[i], front[i], cv72Rgba(C.mintDeep, 0.22), S.hairline);
  }

  const fill = g.createRadialGradient(X, Y, 0, X, Y, R * 0.44);
  fill.addColorStop(0, cv72Rgba(C.emerald, 0.76));
  fill.addColorStop(0.72, cv72Rgba(MATERIAL.portal[1], 0.9));
  fill.addColorStop(1, cv72Rgba(C.obsidian, 0.96));
  polygon(g, front, fill, cv72Rgba(C.mint, 0.42 + hover * 0.1), S.standard);

  hexRing(g, X, Y, R * 0.3, -rotation * 1.7, cv72Rgba(C.mintBright, 0.38 + hover * 0.1), S.fine);
  hexRing(g, X, Y, R * 0.21, rotation * 2.1, cv72Rgba(C.mintDeep, 0.42), S.hairline, [0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
  const cross = R * 0.12;
  line(g, [X - cross, Y - cross], [X + cross, Y + cross], cv72Rgba(C.mintBright, 0.72 + hover * 0.14), S.standard);
  line(g, [X + cross, Y - cross], [X - cross, Y + cross], cv72Rgba(C.mintBright, 0.72 + hover * 0.14), S.standard);
  label(g, 'NO SIGNAL', X, Y + R * 0.24, { color: C.mintBright, alpha: 0.72 + hover * 0.12, size: 10, align: 'center' });

  for (let i = 0; i < 26; i += 1) {
    const angle = (i / 26) * TAU + rotation * 2.4;
    const inner = R * 0.72;
    const outer = R * (i % 5 === 0 ? 0.86 : 0.79);
    line(g, [X + Math.cos(angle) * inner, Y + Math.sin(angle) * inner], [X + Math.cos(angle) * outer, Y + Math.sin(angle) * outer], cv72Rgba(C.mint, i % 5 === 0 ? 0.34 : 0.16), i % 5 === 0 ? S.fine : S.hairline);
  }

  g.shadowBlur = GLOW.signalBlur;
  g.shadowColor = GLOW.brightColor;
  dot(g, [X, Y], 2.6 + hover, cv72Rgba(C.mintBright, 0.72));
  g.shadowBlur = 0;

  if (pulse > 0.01) {
    arc(g, X, Y, R * (0.5 + (1 - pulse) * 0.72), 0.2, Math.PI * 1.36, cv72Rgba(C.mintBright, pulse * 0.34), S.fine);
    arc(g, X, Y, R * (0.44 + (1 - pulse) * 0.6), Math.PI * 1.12, Math.PI * 1.94, cv72Rgba(C.mint, pulse * 0.22), S.hairline);
  }

  label(g, 'NETWORK ERROR / 404', Math.max(16, X - R * 1.25), Math.max(18, Y - R * 1.34), { color: C.mint, alpha: 0.58 + hover * 0.08, size: 9 });
  label(g, 'DISCONNECTED RELAY / SIMULATED VIEW', Math.max(16, X - R * 1.25), Math.min(h - 18, Y + R * 1.5), { color: C.steel, alpha: 0.58, size: 8 });
}

function pyFrom(args, dy) {
  const p = pointerOf(args);
  return dy + clamp(p.y || 0, -1.3, 1.3) * 12;
}

function pyOffset(value, depth) {
  return value * (0.04 + depth * 0.08);
}
