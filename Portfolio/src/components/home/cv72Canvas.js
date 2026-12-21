import {
  CV72_AMBIENT_TOKENS,
  CV72_ANIMATION_COLORS,
  CV72_ANIMATION_GLOW,
  CV72_ANIMATION_MATERIALS,
  CV72_ANIMATION_MOTION,
  CV72_ANIMATION_STROKES,
  cv72Rgba,
} from '../../config/animationStyle';

const COLOR = CV72_ANIMATION_COLORS;
const MATERIAL = CV72_ANIMATION_MATERIALS;
const STROKE = CV72_ANIMATION_STROKES;
const GLOW = CV72_ANIMATION_GLOW;
const MOTION = CV72_ANIMATION_MOTION;
const AMBIENT = CV72_AMBIENT_TOKENS;
const TAU = 6.28318530718;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const rnd = (i) => Math.sin(i * 127.1 + 31.7) * 0.5 + 0.5;
const stars = Array.from({ length: 160 }, (_, i) => [rnd(i), rnd(i + 199), rnd(i + 511)]);
const streams = Array.from({ length: AMBIENT.streamCount }, (_, i) => ({
  x: rnd(i + 1400),
  y: rnd(i + 600),
  depth: i % AMBIENT.streamSpeeds.length,
  phase: rnd(i + 900) * TAU,
  glyph: i % AMBIENT.streamGlyphs.length,
}));
const relayNodes = Array.from({ length: AMBIENT.networkNodeCount }, (_, i) => ({
  x: rnd(i + 40),
  y: rnd(i + 110),
  phase: rnd(i + 220) * TAU,
  speed: 0.16 + rnd(i + 310) * 0.26,
  depth: rnd(i + 410),
}));
const relayEdges = [];
for (let i = 0; i < relayNodes.length; i += 1) {
  for (let j = i + 1; j < relayNodes.length; j += 1) {
    if ((i * 3 + j * 5) % 11 === 0) {
      relayEdges.push({ a: i, b: j, phase: rnd(i * 19 + j * 7) * TAU, speed: 0.12 + rnd(i + j * 13) * 0.18 });
    }
  }
}
const fogParticles = Array.from({ length: AMBIENT.particleCount }, (_, i) => ({
  x: rnd(i + 1700),
  y: rnd(i + 1800),
  depth: rnd(i + 1900),
  speed: 0.2 + rnd(i + 2000) * 0.5,
  phase: rnd(i + 2100) * TAU,
}));

export function prepareCanvas(c, dprCap = 1.5) {
  const w = c.clientWidth;
  const h = c.clientHeight;
  const d = Math.min(window.devicePixelRatio || 1, dprCap);
  if (!w || !h) return null;
  const nw = Math.round(w * d);
  const nh = Math.round(h * d);
  if (c.width !== nw || c.height !== nh) {
    c.width = nw;
    c.height = nh;
  }
  const g = c.getContext('2d');
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  return [g, w, h];
}

export function line(g, from, to, color = STROKE.secondary, width = STROKE.fine) {
  g.beginPath();
  g.moveTo(from[0], from[1]);
  g.lineTo(to[0], to[1]);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke();
}

export function dot(g, point, radius, color) {
  g.beginPath();
  g.arc(point[0], point[1], radius, 0, TAU);
  g.fillStyle = color;
  g.fill();
}

export function polygon(g, points, fill, stroke, width = STROKE.fine) {
  g.beginPath();
  points.forEach((point, index) => {
    if (index) g.lineTo(point[0], point[1]);
    else g.moveTo(point[0], point[1]);
  });
  g.closePath();
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (stroke) {
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.stroke();
  }
}

export function linearGradient(g, x0, y0, x1, y1, stops) {
  const value = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([offset, color]) => value.addColorStop(offset, color));
  return value;
}

export function perspective(X, Y, R, sx, sy, baseA, baseB) {
  return (x, y, z = 0, a = baseA, b = baseB) => {
    const xx = x * Math.cos(a) + z * Math.sin(a);
    let zz = z * Math.cos(a) - x * Math.sin(a);
    const yy = y * Math.cos(b) - zz * Math.sin(b);
    zz = y * Math.sin(b) + zz * Math.cos(b);
    const k = MOTION.perspectiveStrength / (MOTION.perspectiveStrength - zz);
    return [X + xx * R * k, Y + yy * R * k];
  };
}

export function ring(g, project, radius, a, b, color, width = STROKE.hairline, dash = null, dashOffset = 0) {
  let previous;
  g.setLineDash(dash || []);
  g.lineDashOffset = dashOffset;
  for (let i = 0; i <= 96; i += 1) {
    const u = (i / 96) * TAU;
    const point = project(radius * Math.cos(u), radius * Math.sin(u), 0, a, b);
    if (previous) line(g, previous, point, color, width);
    previous = point;
  }
  g.setLineDash([]);
  g.lineDashOffset = 0;
}

function terrainStructure(g, cx, cy, size, t, alpha, px, py) {
  const turn = t * MOTION.slowRotation * 0.7;
  const vertices = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  ];
  const projectPoint = ([x, y, z]) => {
    const xx = x * Math.cos(turn) + z * Math.sin(turn);
    const zz = z * Math.cos(turn) - x * Math.sin(turn);
    const tilt = 0.22 + Math.sin(t * 0.08) * 0.02;
    const yy = y * Math.cos(tilt) - zz * Math.sin(tilt);
    const depth = y * Math.sin(tilt) + zz * Math.cos(tilt);
    const k = 5 / (5 - depth);
    return [cx + px * 12 + xx * size * k, cy + py * 8 + yy * size * k];
  };
  const points = vertices.map(projectPoint);
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  edges.forEach(([a, b], i) => {
    line(g, points[a], points[b], cv72Rgba(COLOR.mint, alpha * (i < 8 ? 1 : 0.65)), STROKE.hairline);
  });
}

export function drawAmbient({ canvas, t, intensity = AMBIENT.intensity, paused = false, sx = 0, sy = 0, pointer = null, scroll = 0 }) {
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
  const pointerX = (clamp(p.x, -1.2, 1.2) * 0.5 + 0.5) * w;
  const pointerY = (clamp(p.y, -1.2, 1.2) * 0.5 + 0.5) * h;
  const interact = paused ? 0 : Math.max(p.hover, Math.min(1, Math.abs(p.x) + Math.abs(p.y)) * 0.35);
  const px = paused ? 0 : sx + p.x * 0.9 + p.dragX * 0.8;
  const py = paused ? 0 : sy + p.y * 0.9 + p.dragY * 0.8;
  const scrollShift = paused ? 0 : Math.sin(scroll * 0.00035) * 12;
  const density = Math.max(0.42, Math.min(1, (w * h) / (1440 * 900)));

  g.fillStyle = COLOR.obsidian;
  g.fillRect(0, 0, w, h);

  const upperGlow = g.createRadialGradient(w * (0.78 + px * 0.02), h * 0.36, 0, w * (0.78 + px * 0.02), h * 0.36, Math.max(w, h) * 0.86);
  upperGlow.addColorStop(0, cv72Rgba(COLOR.mintDeep, intensity * 0.34));
  upperGlow.addColorStop(0.42, cv72Rgba(COLOR.emerald, intensity * 0.16));
  upperGlow.addColorStop(1, cv72Rgba(COLOR.obsidian, 0));
  g.fillStyle = upperGlow;
  g.fillRect(0, 0, w, h);

  const lowerGlow = g.createRadialGradient(w * (0.18 + px * 0.03), h * 0.88, 0, w * (0.18 + px * 0.03), h * 0.88, Math.max(w, h) * 0.68);
  lowerGlow.addColorStop(0, cv72Rgba(COLOR.emerald, intensity * 0.24));
  lowerGlow.addColorStop(1, cv72Rgba(COLOR.obsidian, 0));
  g.fillStyle = lowerGlow;
  g.fillRect(0, 0, w, h);

  const fog = linearGradient(g, 0, h * 0.18, 0, h, [
    [0, cv72Rgba(COLOR.mint, 0)],
    [0.42, cv72Rgba(COLOR.mint, intensity * 0.055)],
    [0.78, cv72Rgba(COLOR.mintDeep, intensity * 0.04)],
    [1, cv72Rgba(COLOR.obsidian, 0)],
  ]);
  g.fillStyle = fog;
  g.fillRect(0, 0, w, h);

  const horizon = h * 0.46 + py * 8 + scrollShift;
  const rows = Math.max(7, Math.round(AMBIENT.terrainRows * density));
  for (let i = 0; i < rows; i += 1) {
    const u = (i / rows + t * 0.032) % 1;
    const y = horizon + Math.pow(u, 2.15) * (h - horizon);
    const alpha = intensity * (0.055 + u * 0.16);
    line(g, [px * 10 - 20, y], [w + px * 10 + 20, y + Math.sin(u * 4) * 3], cv72Rgba(COLOR.mint, alpha), STROKE.hairline);
  }
  const columns = Math.max(9, Math.round(AMBIENT.terrainColumns * density));
  const vanishingX = w * 0.5 + px * 18;
  for (let i = 0; i <= columns; i += 1) {
    const offset = i - columns / 2;
    const bottomX = vanishingX + offset * (w / (columns * 0.46)) + px * 8;
    const alpha = intensity * (0.045 + (1 - Math.abs(offset) / columns) * 0.075);
    line(g, [vanishingX, horizon], [bottomX, h], cv72Rgba(COLOR.mint, alpha), STROKE.hairline);
  }
  terrainStructure(g, w * 0.19, h * 0.74, Math.min(w, h) * 0.035, t + 1.4, intensity * 0.16, px, py);
  terrainStructure(g, w * 0.83, h * 0.7, Math.min(w, h) * 0.028, t + 4.2, intensity * 0.12, px, py);

  const nodeCount = Math.max(10, Math.round(relayNodes.length * density));
  const nodes = relayNodes.slice(0, nodeCount).map((node) => {
    const nx = node.x * w + Math.sin(t * node.speed + node.phase) * (12 + node.depth * 14) + px * (node.depth + 0.4) * 10;
    const ny = node.y * h + Math.cos(t * node.speed * 0.82 + node.phase) * (8 + node.depth * 10) + py * (node.depth + 0.4) * 8;
    const distance = Math.hypot(nx - pointerX, ny - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.18));
    const angle = Math.atan2(ny - pointerY, nx - pointerX);
    return [nx + Math.cos(angle) * proximity * 18, ny + Math.sin(angle) * proximity * 18];
  });
  relayEdges.forEach((edge) => {
    if (edge.a >= nodeCount || edge.b >= nodeCount) return;
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    const alpha = intensity * (0.055 + (0.5 + 0.5 * Math.sin(t * 0.22 + edge.phase)) * 0.085);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2;
    const midDistance = Math.hypot(midX - pointerX, midY - pointerY);
    const bend = interact * Math.max(0, 1 - midDistance / (w * 0.22));
    if (bend > 0.01) {
      g.beginPath();
      g.moveTo(from[0], from[1]);
      g.quadraticCurveTo(midX + (midX - pointerX) * 0.38 * bend, midY + (midY - pointerY) * 0.38 * bend, to[0], to[1]);
      g.strokeStyle = cv72Rgba(COLOR.mint, alpha);
      g.lineWidth = STROKE.hairline;
      g.stroke();
    } else {
      line(g, from, to, cv72Rgba(COLOR.mint, alpha), STROKE.hairline);
    }
    const u = (t * edge.speed + edge.phase / TAU) % 1;
    const packet = [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
    dot(g, packet, 1.1 + alpha * 3, cv72Rgba(COLOR.mintBright, intensity * (0.18 + alpha)));
  });
  nodes.forEach((node, i) => {
    dot(g, node, i % 6 === 0 ? 1.8 : 1.1, cv72Rgba(COLOR.mint, intensity * (i % 6 === 0 ? 0.3 : 0.18)));
    if (i % 6 === 0) {
      const pulse = (t * 0.18 + i * 0.17) % 1;
      g.beginPath();
      g.arc(node[0], node[1], 3 + pulse * 11, 0, TAU);
      g.strokeStyle = cv72Rgba(COLOR.mint, intensity * 0.12 * (1 - pulse));
      g.lineWidth = STROKE.hairline;
      g.stroke();
    }
  });

  const streamCount = Math.max(24, Math.round(streams.length * density));
  g.font = '8px monospace';
  g.textBaseline = 'top';
  for (let i = 0; i < streamCount; i += 1) {
    const stream = streams[i];
    const speed = AMBIENT.streamSpeeds[stream.depth];
    const baseY = (stream.y * (h + 80) + t * speed * h + scrollShift * 0.35) % (h + 80) - 40;
    let x = stream.x * w + px * (stream.depth + 1) * 9 + Math.sin(t * 0.16 + stream.phase) * 5;
    let y = baseY;
    const streamDistance = Math.hypot(x - pointerX, y - pointerY);
    const streamRepel = interact * Math.max(0, 1 - streamDistance / (w * 0.16));
    if (streamRepel > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * streamRepel * 16;
      y += Math.sin(angle) * streamRepel * 12;
    }
    const size = 7 + stream.depth * 1.6;
    g.font = `${size.toFixed(1)}px monospace`;
    for (let k = 0; k < 3; k += 1) {
      const glyphY = y - k * size * 1.32;
      if (glyphY < -18 || glyphY > h + 18) continue;
      const glyphIndex = (stream.glyph + k * 3 + Math.floor(t * speed * 6)) % AMBIENT.streamGlyphs.length;
      const alpha = intensity * (0.15 + stream.depth * 0.055) / (1 + k * 0.65);
      g.fillStyle = cv72Rgba(k === 0 ? COLOR.mint : COLOR.mintDeep, alpha);
      g.fillText(AMBIENT.streamGlyphs[glyphIndex], x, glyphY);
    }
  }

  const particleCount = Math.max(18, Math.round(fogParticles.length * density));
  for (let i = 0; i < particleCount; i += 1) {
    const particle = fogParticles[i];
    let x = (particle.x * w + t * particle.speed * 6 + px * particle.depth * 12 + w) % w;
    let y = (particle.y * h + Math.sin(t * 0.12 + particle.phase) * 16 + py * particle.depth * 8 + scrollShift * 0.2 + h) % h;
    const particleDistance = Math.hypot(x - pointerX, y - pointerY);
    const particleRepel = interact * Math.max(0, 1 - particleDistance / (w * 0.14));
    if (particleRepel > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * particleRepel * 12;
      y += Math.sin(angle) * particleRepel * 9;
    }
    dot(g, [x, y], 0.4 + particle.depth * 0.8, cv72Rgba(COLOR.mint, intensity * (0.09 + particle.depth * 0.13)));
  }
  if (p.pulse > 0.01 && !paused) {
    const radius = 8 + (1 - p.pulse) * 76;
    g.beginPath();
    g.arc(pointerX, pointerY, radius, 0, TAU);
    g.strokeStyle = cv72Rgba(COLOR.mintBright, p.pulse * 0.22);
    g.lineWidth = STROKE.hairline;
    g.stroke();
  }
  g.textBaseline = 'alphabetic';
}

export function drawScene({ canvas, t, sx, sy, scene = 0, layout = {}, hover = 0, pulse = 0 }) {
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const {
    centerX = 0.72,
    centerY = 0.47,
    radiusX = 0.31,
    radiusY = 0.33,
    pointerX = 28,
    pointerY = 22,
  } = layout;
  const X = w * centerX + sx * pointerX;
  const Y = h * centerY + sy * pointerY;
  const R = Math.min(w * radiusX, h * radiusY);
  const a = sx * 0.34 + Math.sin(t * 0.36) * MOTION.floatAmplitude + hover * 0.04;
  const b = sy * 0.24 + Math.cos(t * 0.31) * MOTION.floatAmplitude * 0.6;
  const P = perspective(X, Y, R, sx, sy, a, b);

  const bg = g.createRadialGradient(X, Y, 0, X, Y, R * 2.6);
  bg.addColorStop(0, cv72Rgba(COLOR.mintDeep, 0.24));
  bg.addColorStop(0.5, cv72Rgba(COLOR.emerald, 0.14));
  bg.addColorStop(1, cv72Rgba(COLOR.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  stars.forEach(([x, y, s], i) => {
    const yy = (y + t * 0.008 * (s + 0.1)) % 1 * h;
    dot(g, [x * w, yy], 0.4 + s, cv72Rgba(COLOR.mint, 0.12 + s * 0.08));
    if (i % 14 === 0) {
      g.fillStyle = cv72Rgba(COLOR.mint, 0.16);
      g.font = '8px monospace';
      g.fillText(['01011', '0xAF', 'ENC', 'NODE'][i % 4], x * w, yy);
    }
  });

  if (scene === 0) {
    for (let k = 0; k < 4; k += 1) {
      const radius = 1.16 + k * 0.17;
      const direction = k % 2 ? -1 : 1;
      const angle = t * MOTION.slowRotation * direction + k * 0.8;
      const tilt = 0.5 + k * 0.24;
      ring(g, P, radius, angle, tilt, cv72Rgba(COLOR.mint, 0.14), STROKE.hairline, [3, 9], t * 6 * direction);
      for (let i = 0; i < 12; i += 1) {
        const u = (i / 12) * TAU + angle;
        const point = P(radius * Math.cos(u), radius * Math.sin(u), Math.sin(u * 3) * 0.1, angle, tilt);
        dot(g, point, i % 4 === 0 ? 1.7 : 1.1, cv72Rgba(COLOR.mint, i % 4 === 0 ? 0.42 : 0.24));
        if (i % 3 === 0) line(g, [X, Y], point, cv72Rgba(COLOR.mint, 0.06), STROKE.hairline);
      }
    }

    for (let k = 0; k < 18; k += 1) {
      const z = ((k * 0.24 + t * 0.24) % 4) - 2;
      const radius = 0.78 + Math.abs(z) * 0.3;
      let previous;
      for (let i = 0; i <= 8; i += 1) {
        const u = (i / 8) * TAU;
        const point = P(radius * Math.cos(u), radius * Math.sin(u), z);
        if (previous) line(g, previous, point, cv72Rgba(COLOR.mint, 0.1), STROKE.hairline);
        previous = point;
      }
    }

    const hood = [
      [-1.24, 1.28], [-1.05, -0.18], [-0.92, -0.82], [-0.62, -1.28],
      [-0.22, -1.52], [0.22, -1.52], [0.62, -1.28], [0.92, -0.82],
      [1.05, -0.18], [1.24, 1.28], [0.62, 1.46], [-0.62, 1.46],
    ];
    const opening = [
      [-0.82, 0.86], [-0.72, -0.52], [-0.5, -1.02], [0, -1.22],
      [0.5, -1.02], [0.72, -0.52], [0.82, 0.86], [0, 1.1],
    ];
    const hoodFill = linearGradient(g, X - R, Y - R, X + R, Y + R, [
      [0, MATERIAL.hood[0]], [0.18, MATERIAL.hood[1]], [0.5, MATERIAL.hood[2]],
      [0.78, MATERIAL.hood[3]], [1, MATERIAL.hood[4]],
    ]);
    polygon(g, hood.map((point) => P(point[0], point[1], -0.18)), hoodFill, cv72Rgba(COLOR.mint, 0.34), STROKE.standard);

    for (let i = 0; i < opening.length; i += 1) {
      const outer = hood[Math.min(i + 1, hood.length - 1)];
      const inner = opening[i];
      line(g, P(outer[0], outer[1], -0.12), P(inner[0], inner[1], 0.12), cv72Rgba(COLOR.mint, 0.12), STROKE.hairline);
    }

    const openingFill = linearGradient(g, X - R * 0.7, Y - R, X + R * 0.7, Y + R, [
      [0, cv72Rgba(COLOR.emerald, 0.72)], [0.45, cv72Rgba(COLOR.obsidian, 0.96)], [1, cv72Rgba(COLOR.emerald, 0.62)],
    ]);
    polygon(g, opening.map((point) => P(point[0], point[1], 0.1)), openingFill, cv72Rgba(COLOR.mint, 0.44), STROKE.standard);

    const face = [
      [-0.6, -0.66], [-0.44, -0.98], [0.44, -0.98], [0.6, -0.66],
      [0.54, 0.1], [0.32, 0.62], [0, 0.86], [-0.32, 0.62], [-0.54, 0.1],
    ];
    const faceFill = linearGradient(g, X - R * 0.55, Y - R, X + R * 0.55, Y + R, [
      [0, MATERIAL.mask[0]], [0.4, MATERIAL.mask[1]], [0.78, MATERIAL.mask[2]], [1, MATERIAL.mask[3]],
    ]);
    polygon(g, face.map((point) => P(point[0], point[1], 0.28)), faceFill, cv72Rgba(COLOR.mint, 0.52), STROKE.standard);

    for (const sign of [-1, 1]) {
      const cheek = [[sign * 0.12, -0.18], [sign * 0.52, -0.5], [sign * 0.48, 0.16], [sign * 0.16, 0.5]];
      polygon(g, cheek.map((point) => P(point[0], point[1], 0.34)), cv72Rgba(MATERIAL.facet[0], 0.34), cv72Rgba(COLOR.mint, 0.18), STROKE.fine);
      const temple = [[sign * 0.46, -0.94], [sign * 0.62, -0.64], [sign * 0.54, 0.08], [sign * 0.42, -0.16]];
      polygon(g, temple.map((point) => P(point[0], point[1], 0.36)), cv72Rgba(MATERIAL.facet[2], 0.42), cv72Rgba(COLOR.mint, 0.16), STROKE.fine);
    }

    const brow = [[-0.5, -0.72], [0.5, -0.72], [0.38, -0.5], [-0.38, -0.5]];
    polygon(g, brow.map((point) => P(point[0], point[1], 0.4)), cv72Rgba(MATERIAL.facet[1], 0.82), cv72Rgba(COLOR.mint, 0.22), STROKE.fine);
    const chin = [[-0.32, 0.34], [0.32, 0.34], [0, 0.82]];
    polygon(g, chin.map((point) => P(point[0], point[1], 0.42)), cv72Rgba(MATERIAL.facet[0], 0.28), cv72Rgba(COLOR.mint, 0.16), STROKE.fine);

    for (const sign of [-1, 1]) {
      const eye = [[0.08, -0.34], [0.46, -0.44], [0.34, -0.26], [0.1, -0.22]];
      g.shadowBlur = GLOW.eyeBlur * (0.85 + hover * 0.55);
      g.shadowColor = GLOW.color;
      polygon(g, eye.map((point) => P(sign * point[0], point[1], 0.46)), cv72Rgba(COLOR.mintBright, 0.6 + hover * 0.24), cv72Rgba(COLOR.mintBright, 0.76 + hover * 0.2), STROKE.fine);
      g.shadowBlur = 0;
      const lens = [[0.12, -0.31], [0.34, -0.36], [0.27, -0.28], [0.14, -0.26]];
      polygon(g, lens.map((point) => P(sign * point[0], point[1], 0.48)), cv72Rgba(COLOR.emerald, 0.9), cv72Rgba(COLOR.mintBright, 0.5), STROKE.hairline);
      line(g, P(sign * 0.18, -0.18, 0.46), P(sign * 0.42, 0.2, 0.46), cv72Rgba(COLOR.mint, 0.22), STROKE.hairline);
    }

    for (let i = 0; i < 5; i += 1) {
      const y = 0.22 + i * 0.055;
      line(g, P(-0.24, y, 0.44), P(0.24, y, 0.44), cv72Rgba(COLOR.mint, 0.24 - i * 0.025), STROKE.hairline);
    }
    line(g, P(0, -0.18, 0.48), P(0, 0.16, 0.48), cv72Rgba(COLOR.mint, 0.34), STROKE.fine);
    line(g, P(-1.08, -0.24, -0.1), P(-0.66, -1.02, 0.02), cv72Rgba(COLOR.mintBright, 0.3), STROKE.hairline);
    line(g, P(1.08, -0.24, -0.1), P(0.66, -1.02, 0.02), cv72Rgba(COLOR.mintBright, 0.3), STROKE.hairline);

    const scanY = Y + Math.sin(t * 0.64) * R * 0.72;
    line(g, [X - R * 0.68, scanY], [X + R * 0.68, scanY], cv72Rgba(COLOR.mint, 0.1 + hover * 0.06), STROKE.hairline);
    if (pulse > 0.01) {
      const scanPulseY = Y - R + (1 - pulse) * R * 2;
      line(g, [X - R * 0.8, scanPulseY], [X + R * 0.8, scanPulseY], cv72Rgba(COLOR.mintBright, pulse * 0.42), STROKE.fine);
      ring(g, P, 0.9 + (1 - pulse) * 0.7, t * MOTION.rotationSpeed, 0.5, cv72Rgba(COLOR.mintBright, pulse * 0.28), STROKE.fine, [4, 8], t * 8);
    }

    const labels = ['[ RESEARCH MODE ]', '[ ENCRYPTION ACTIVE ]', '[ SIMULATED NETWORK ]'];
    g.font = '9px monospace';
    labels.forEach((label, i) => {
      g.fillStyle = cv72Rgba(COLOR.mint, 0.4);
      g.fillText(label, X - R * 1.6 + i * R * 0.22, Y + R * 0.85 + i * 11);
    });
  }
}

export function drawContactPortal({ canvas, t = 0, sx = 0, sy = 0, hover = 0, pulse = 0 }) {
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const X = w * 0.5 + sx * 10;
  const Y = h * 0.5 + sy * 8;
  const R = Math.min(w * 0.42, h * 0.44);
  const P = perspective(X, Y, R, sx, sy, t * MOTION.rotationSpeed + sx * 0.1, 0.28 + sy * 0.1);

  const bg = g.createRadialGradient(X, Y, 0, X, Y, R * 2.4);
  bg.addColorStop(0, cv72Rgba(COLOR.mintDeep, 0.24));
  bg.addColorStop(0.5, cv72Rgba(COLOR.emerald, 0.14));
  bg.addColorStop(1, cv72Rgba(COLOR.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  stars.forEach(([x, y, s], i) => {
    const yy = (y + t * 0.008 * (s + 0.1)) % 1 * h;
    dot(g, [x * w, yy], 0.4 + s, cv72Rgba(COLOR.mint, 0.12 + s * 0.07));
    if (i % 16 === 0) {
      g.fillStyle = cv72Rgba(COLOR.mint, 0.18);
      g.font = '8px monospace';
      g.fillText(['0101', '0xAF', 'ENC', 'NODE'][i % 4], x * w, yy);
    }
  });

  for (let k = 0; k < 7; k += 1) {
    const side = k % 2 ? -1 : 1;
    const from = [side < 0 ? 0 : w, Y + (k - 3) * R * 0.22];
    const to = [X + side * R * 0.52, Y + Math.sin(k) * R * 0.2];
    const mid = [(from[0] + to[0]) / 2, Y + Math.cos(k * 1.7 + t * 0.32) * R * 0.42];
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.quadraticCurveTo(mid[0], mid[1], to[0], to[1]);
    g.strokeStyle = cv72Rgba(COLOR.mint, 0.16 + (k % 3) * 0.035 + hover * 0.05);
    g.lineWidth = STROKE.hairline;
    g.stroke();
    const u = (t * 0.2 + k * 0.13) % 1;
    const inv = 1 - u;
    const packet = [
      inv * inv * from[0] + 2 * inv * u * mid[0] + u * u * to[0],
      inv * inv * from[1] + 2 * inv * u * mid[1] + u * u * to[1],
    ];
    g.shadowBlur = GLOW.signalBlur;
    g.shadowColor = GLOW.color;
    dot(g, packet, 1.8 + hover * 0.8, cv72Rgba(COLOR.mintBright, 0.72 + hover * 0.2));
    g.shadowBlur = 0;
  }

  for (let k = 0; k < 13; k += 1) {
    const radius = 0.16 + k * 0.087;
    const direction = k % 3 === 0 ? -1 : 1;
    const angle = t * MOTION.rotationSpeed * direction + k * 0.21;
    const tilt = 0.34 + (k % 4) * 0.13;
    ring(g, P, radius, angle, tilt + hover * 0.06, cv72Rgba(k % 4 === 0 ? COLOR.mintBright : COLOR.mint, (k % 4 === 0 ? 0.32 : 0.2) + hover * 0.07), STROKE.hairline, [2, 8], t * 8 * direction);
  }

  if (pulse > 0.01) {
    const pulseRadius = 0.38 + (1 - pulse) * 1.5;
    ring(g, P, pulseRadius, t * 0.2, 0.28 + sy * 0.1, cv72Rgba(COLOR.mintBright, pulse * 0.46), STROKE.standard, null, 0);
    ring(g, P, pulseRadius * 0.82, -t * 0.24, 0.34 + sy * 0.1, cv72Rgba(COLOR.mint, pulse * 0.26), STROKE.fine, [3, 7], t * 12);
  }

  for (let i = 0; i < 48; i += 1) {
    const u = (i / 48) * TAU + t * 0.046;
    const inner = P(Math.cos(u) * 1.3, Math.sin(u) * 1.3, 0, u * 0, 0.3);
    const outerRadius = i % 4 === 0 ? 1.43 : 1.37;
    const outer = P(Math.cos(u) * outerRadius, Math.sin(u) * outerRadius, 0, u * 0, 0.3);
    line(g, inner, outer, cv72Rgba(COLOR.mint, i % 4 === 0 ? 0.36 : 0.16), i % 4 === 0 ? STROKE.fine : STROKE.hairline);
  }

  for (let i = 0; i < 12; i += 1) {
    const angle = t * 0.46 + i * 0.523;
    const point = P(Math.cos(angle) * 1.42, Math.sin(angle) * 1.42, Math.sin(angle * 3) * 0.12);
    line(g, [X, Y], point, cv72Rgba(COLOR.mint, 0.13), STROKE.hairline);
    dot(g, point, i % 3 === 0 ? 2.4 : 1.7, cv72Rgba(COLOR.mint, 0.42));
    const u = (t * 0.28 + i * 0.07) % 1;
    dot(g, [X + (point[0] - X) * u, Y + (point[1] - Y) * u], 1.5, cv72Rgba(COLOR.mintBright, 0.58));
  }

  const backAngle = -t * 0.22;
  const frontAngle = t * 0.2;
  const back = Array.from({ length: 6 }, (_, i) => {
    const u = (i / 6) * TAU + backAngle;
    return P(Math.cos(u) * 0.52, Math.sin(u) * 0.52, -0.26, backAngle, 0.42);
  });
  const front = Array.from({ length: 6 }, (_, i) => {
    const u = (i / 6) * TAU + frontAngle;
    return P(Math.cos(u) * 0.52, Math.sin(u) * 0.52, 0.26, frontAngle, 0.2);
  });
  polygon(g, back, cv72Rgba(MATERIAL.portal[1], 0.78), cv72Rgba(COLOR.mint, 0.18), STROKE.fine);
  for (let i = 0; i < 6; i += 1) {
    line(g, back[i], front[i], cv72Rgba(COLOR.mint, 0.24), STROKE.hairline);
  }
  const shellFill = linearGradient(g, X - R * 0.5, Y - R * 0.5, X + R * 0.5, Y + R * 0.5, [
    [0, MATERIAL.portal[0]], [0.42, MATERIAL.portal[1]], [0.72, MATERIAL.portal[2]], [1, MATERIAL.portal[3]],
  ]);
  polygon(g, front, shellFill, cv72Rgba(COLOR.mint, 0.58), STROKE.standard);
  for (let i = 0; i < 6; i += 1) {
    const next = (i + 1) % 6;
    const facet = [front[i], front[next], [X + (front[next][0] - X) * 0.48, Y + (front[next][1] - Y) * 0.48], [X + (front[i][0] - X) * 0.48, Y + (front[i][1] - Y) * 0.48]];
    polygon(g, facet, cv72Rgba(i % 2 ? MATERIAL.facet[0] : MATERIAL.facet[2], 0.26), cv72Rgba(COLOR.mint, 0.12), STROKE.hairline);
  }
  const inner = Array.from({ length: 6 }, (_, i) => {
    const u = (i / 6) * TAU - t * 0.32;
    return P(Math.cos(u) * 0.32, Math.sin(u) * 0.32, 0.32, -t * 0.32, 0.16);
  });
  polygon(g, inner, cv72Rgba(MATERIAL.portal[2], 0.7), cv72Rgba(COLOR.mintBright, 0.5), STROKE.fine);

  g.shadowBlur = GLOW.coreBlur;
  g.shadowColor = GLOW.brightColor;
  const core = g.createRadialGradient(X, Y, 0, X, Y, R * 0.2);
  core.addColorStop(0, cv72Rgba(COLOR.mintBright, 0.92));
  core.addColorStop(0.38, cv72Rgba(COLOR.mint, 0.52));
  core.addColorStop(1, cv72Rgba(COLOR.emerald, 0));
  g.fillStyle = core;
  g.beginPath();
  g.arc(X, Y, R * 0.2, 0, TAU);
  g.fill();
  g.shadowBlur = 0;
  dot(g, [X, Y], R * 0.035, cv72Rgba(COLOR.mintBright, 0.9));

  g.font = '9px monospace';
  g.fillStyle = cv72Rgba(COLOR.mint, 0.5);
  g.fillText('SECURE CHANNEL / CONNECT', X - R * 1.15, Y - R * 1.36);

  for (let i = 0; i < 42; i += 1) {
    const x = rnd(i + 900) * w;
    const y = (rnd(i + 300) * h + t * (2 + rnd(i) * 5)) % h;
    if (i % 4 === 0) {
      g.fillStyle = cv72Rgba(COLOR.mint, 0.28);
      g.fillText(['0101', '0xAF', 'ENC', '1010'][i % 4], x, y);
    } else {
      dot(g, [x, y], 0.4 + rnd(i) * 0.7, cv72Rgba(COLOR.mint, 0.2));
    }
  }
}
