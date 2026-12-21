import {
  CV72_ANIMATION_COLORS,
  CV72_ANIMATION_GLOW,
  CV72_ANIMATION_MATERIALS,
  CV72_ANIMATION_STROKES,
  cv72Rgba,
} from '../../config/animationStyle';
import { dot, line, linearGradient, perspective, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const M = CV72_ANIMATION_MATERIALS;
const S = CV72_ANIMATION_STROKES;
const G = CV72_ANIMATION_GLOW;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', '9', 'E'];
const PORTS = ['21', '22', '23', '25', '53', '80', '110', '143', '443', '445', '3306', '3389', '8080', '8443', '9000', '27017'];
const CUBE_VERTICES = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
];
const CUBE_FACES = [
  [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
  [2, 3, 7, 6], [0, 3, 7, 4], [1, 2, 6, 5],
];

const ambientNodes = Array.from({ length: 34 }, (_, i) => ({
  x: rnd(i + 53),
  y: rnd(i + 149),
  depth: rnd(i + 251),
  phase: rnd(i + 347) * TAU,
}));
const ambientEdges = [];
for (let i = 0; i < ambientNodes.length; i += 1) {
  for (let j = i + 1; j < ambientNodes.length; j += 1) {
    if ((i * 3 + j * 7) % 12 === 0) ambientEdges.push({ a: i, b: j, phase: rnd(i * 17 + j * 11) * TAU });
  }
}

function getPointer(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

function pointerPercent(p, w, h) {
  return [
    ((clamp(p.x || 0, -1.2, 1.2) + 1) / 2) * w,
    ((clamp(p.y || 0, -1.2, 1.2) + 1) / 2) * h,
  ];
}

function drawBackdrop(g, w, h, cx, cy, radius, glowAlpha = 0.22) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const bg = g.createRadialGradient(cx, cy, 0, cx, cy, radius);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, glowAlpha));
  bg.addColorStop(0.48, cv72Rgba(C.emerald, glowAlpha * 0.62));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
}

function drawEvidenceCube(g, P, { x = 0, y = 0, z = 0, size = 0.6, spin = 0, tilt = 0.3, alpha = 0.68 }) {
  const cs = Math.cos(spin);
  const ss = Math.sin(spin);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const points = CUBE_VERTICES.map(([vx, vy, vz]) => {
    const nx = vx * cs + vz * ss;
    let nz = vz * cs - vx * ss;
    const ny = vy * ct - nz * st;
    nz = vy * st + nz * ct;
    return P(x + nx * size, y + ny * size, z + nz * size);
  });
  const fills = [M.facet[0], M.facet[2], M.mask[2], M.mask[0], M.facet[1], M.mask[3]];
  CUBE_FACES.forEach((face, index) => {
    polygon(
      g,
      face.map((vertex) => points[vertex]),
      cv72Rgba(fills[index], alpha * (index % 2 ? 0.5 : 0.68)),
      cv72Rgba(C.mint, 0.24 + alpha * 0.24),
      S.hairline,
    );
  });
  points.forEach((point, index) => {
    if (index % 2 === 0 || index === 6) dot(g, point, 1.4, cv72Rgba(C.mintBright, 0.52));
  });
  return points;
}

function drawText(g, text, x, y, { color = C.steel, alpha = 0.64, size = 9, align = 'left' } = {}) {
  g.font = `${size}px monospace`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}

function cardBackdrop(g, w, h, sx, sy, glowAlpha = 0.22) {
  drawBackdrop(g, w, h, w * 0.68 + sx * 9, h * 0.42 + sy * 7, Math.max(w, h) * 0.82, glowAlpha);
  const floor = h * 0.82 + sy * 4;
  for (let i = 0; i < 4; i += 1) {
    const y = floor - i * (h * 0.12);
    g.strokeStyle = cv72Rgba(C.mint, 0.025 + i * 0.012);
    g.lineWidth = S.hairline;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y + sx * (1 + i * 0.6));
    g.stroke();
  }
}

export function drawRelayAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = 0.42, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const px = active * (clamp(p.x || 0, -1.2, 1.2) * 22 + clamp(p.dragX || 0, -1.4, 1.4) * 13);
  const py = active * (clamp(p.y || 0, -1.2, 1.2) * 17 + clamp(p.dragY || 0, -1.4, 1.4) * 10);
  const interact = active * Math.max(p.hover || 0, Math.min(1, Math.abs(p.x || 0) + Math.abs(p.y || 0)) * 0.42);
  const scrollShift = active * Math.sin(scroll * 0.00035) * 12;

  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);

  const upper = g.createRadialGradient(w * 0.68 + px, h * 0.3 + py, 0, w * 0.68 + px, h * 0.3 + py, Math.max(w, h) * 0.86);
  upper.addColorStop(0, cv72Rgba(C.mintDeep, intensity * 0.3));
  upper.addColorStop(0.46, cv72Rgba(C.emerald, intensity * 0.16));
  upper.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = upper;
  g.fillRect(0, 0, w, h);

  const lower = g.createRadialGradient(w * 0.25 + px * 0.6, h * 0.84 + py * 0.6, 0, w * 0.25 + px * 0.6, h * 0.84 + py * 0.6, Math.max(w, h) * 0.7);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.22));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  const tunnelX = w * 0.54 + px * 2.2;
  const tunnelY = h * 0.48 + py * 1.8;
  for (let layer = 0; layer < 7; layer += 1) {
    const u = ((layer / 7 + active * t * 0.018) % 1);
    const rx = w * (0.06 + u * 0.48);
    const ry = h * (0.04 + u * 0.37);
    g.beginPath();
    for (let i = 0; i <= 12; i += 1) {
      const angle = (i / 12) * TAU + u * 0.55;
      const wobble = 1 + Math.sin(angle * 3 + t * 0.2 + layer) * 0.06;
      const x = tunnelX + Math.cos(angle) * rx * wobble + px * u * 4;
      const y = tunnelY + Math.sin(angle) * ry * wobble + py * u * 3;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.strokeStyle = cv72Rgba(layer % 2 ? C.mintDeep : C.mint, intensity * (0.035 + (1 - u) * 0.035));
    g.lineWidth = S.hairline;
    g.stroke();
  }
  for (let i = 0; i < 14; i += 1) {
    const angle = (i / 14) * TAU + active * t * 0.012;
    const inner = [
      tunnelX + Math.cos(angle) * w * 0.075 + px * 0.4,
      tunnelY + Math.sin(angle) * h * 0.055 + py * 0.4,
    ];
    const outer = [
      tunnelX + Math.cos(angle) * w * 0.55 + px * 4,
      tunnelY + Math.sin(angle) * h * 0.42 + py * 3,
    ];
    line(g, inner, outer, cv72Rgba(C.mint, intensity * 0.028), S.hairline);
  }

  const nodes = ambientNodes.map((node, i) => {
    let x = node.x * w + Math.sin(t * node.phase * 0.06 + i) * (9 + node.depth * 15) + px * (0.32 + node.depth * 0.9);
    let y = node.y * h + Math.cos(t * 0.1 + node.phase) * (7 + node.depth * 12) + py * (0.26 + node.depth * 0.8) + scrollShift * node.depth * 0.2;
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.19));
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
    const alpha = intensity * (0.08 + (0.5 + 0.5 * Math.sin(t * 0.2 + edge.phase)) * 0.09);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2;
    const bend = interact * Math.max(0, 1 - Math.hypot(midX - pointerX, midY - pointerY) / (w * 0.22));
    const controlX = midX + (midX - pointerX) * 0.36 * bend;
    const controlY = midY + (midY - pointerY) * 0.36 * bend;
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.quadraticCurveTo(controlX, controlY, to[0], to[1]);
    g.strokeStyle = cv72Rgba(C.mint, alpha);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (t * (0.1 + (i % 4) * 0.03) + edge.phase / TAU) % 1;
    const inv = 1 - u;
    const packet = [
      inv * inv * from[0] + 2 * inv * u * controlX + u * u * to[0],
      inv * inv * from[1] + 2 * inv * u * controlY + u * u * to[1],
    ];
    dot(g, packet, 1.4 + alpha * 3.2, cv72Rgba(C.mintBright, intensity * 0.46));
  });

  nodes.forEach((node, i) => {
    dot(g, node, i % 6 === 0 ? 2.2 : 1.2, cv72Rgba(i % 6 === 0 ? C.mintBright : C.mint, intensity * (0.2 + node[2] * 0.2)));
    if (i % 6 === 0) {
      const pulse = (t * 0.18 + i * 0.11) % 1;
      g.beginPath();
      g.arc(node[0], node[1], 4 + pulse * 13, 0, TAU);
      g.strokeStyle = cv72Rgba(C.mint, intensity * 0.14 * (1 - pulse));
      g.lineWidth = S.hairline;
      g.stroke();
      drawText(g, `RELAY-${String(i + 1).padStart(2, '0')}`, node[0] + 8, node[1] - 7, {
        color: C.mintDeep,
        alpha: intensity * (0.42 + node[2] * 0.2),
        size: 8,
      });
    }
  });

  for (let i = 0; i < 58; i += 1) {
    const depth = i % 4;
    const speed = 14 + depth * 9;
    let x = rnd(i + 607) * w + px * (0.13 + depth * 0.25) + Math.sin(t * 0.13 + i) * 5;
    let y = ((rnd(i + 709) * (h + 110) + t * speed + scrollShift * 0.4) % (h + 110)) - 45 + py * (0.1 + depth * 0.18);
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.17));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * 14;
      y += Math.sin(angle) * proximity * 11;
    }
    const glyphIndex = (i + Math.floor(t * 5)) % GLYPHS.length;
    drawText(g, GLYPHS[glyphIndex], x, y, {
      color: depth > 1 ? C.mint : C.mintDeep,
      alpha: intensity * (0.12 + depth * 0.065),
      size: 7 + depth * 1.7,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    g.beginPath();
    g.arc(pointerX, pointerY, 10 + (1 - p.pulse) * 80, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, p.pulse * 0.22);
    g.lineWidth = S.hairline;
    g.stroke();
  }
}

export function drawForensicEngine(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pulse = args.pulse ?? p.pulse ?? 0;
  const active = args.paused ? 0 : 1;
  const compact = w < 430 || h < 360;
  const X = w * 0.5 + sx * 9;
  const Y = h * 0.5 + sy * 8;
  const R = Math.min(w * 0.32, h * 0.39);
  const P = perspective(
    X,
    Y,
    R,
    sx,
    sy,
    sx * 0.15 + (p.dragX || 0) * 0.12 * active,
    sy * 0.11 + (p.dragY || 0) * 0.11 * active,
  );
  const [pointerX, pointerY] = pointerPercent(p, w, h);

  drawBackdrop(g, w, h, X, Y, R * 2.8, 0.28 + hover * 0.05);

  const streamCount = compact ? 5 : 8;
  for (let i = 0; i < streamCount; i += 1) {
    const y = h * (0.15 + (i / Math.max(1, streamCount - 1)) * 0.7) + sy * (4 + i);
    const from = [-10, y + Math.sin(i * 1.7 + t * 0.25) * 12];
    const to = [w + 10, y + Math.sin(i * 1.7 + t * 0.25 + 2.1) * 16 + (i % 2 ? 16 : -12)];
    const ctrl = [w * (0.42 + (i % 3) * 0.08) + sx * 8, y + Math.cos(t * 0.22 + i) * 22 + sy * 8];
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.quadraticCurveTo(ctrl[0], ctrl[1], to[0], to[1]);
    g.strokeStyle = cv72Rgba(C.mint, 0.07 + (i % 3) * 0.022 + hover * 0.02);
    g.lineWidth = S.hairline;
    g.stroke();
    for (let k = 0; k < (compact ? 1 : 2); k += 1) {
      const u = (active * t * (0.16 + (i % 4) * 0.035) + i * 0.13 + k * 0.45) % 1;
      const inv = 1 - u;
      const px = inv * inv * from[0] + 2 * inv * u * ctrl[0] + u * u * to[0];
      const py = inv * inv * from[1] + 2 * inv * u * ctrl[1] + u * u * to[1];
      dot(g, [px, py], 1.3 + hover * 0.5, cv72Rgba(C.mintBright, 0.34 + (i % 3) * 0.08));
      line(g, [px - 10, py], [px, py], cv72Rgba(C.mint, 0.16), S.hairline);
    }
  }

  const networkCount = compact ? 10 : 16;
  const centerPoint = P(0, 0, 0.02);
  for (let i = 0; i < networkCount; i += 1) {
    const angle = (i / networkCount) * TAU + t * (i % 2 ? -0.07 : 0.07) + sx * 0.12;
    const radius = 1.12 + (i % 3) * 0.15;
    let point = P(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.84, Math.sin(angle * 2) * 0.22);
    const distance = Math.hypot(point[0] - pointerX, point[1] - pointerY);
    const proximity = Math.max(0, p.hover || 0) * Math.max(0, 1 - distance / (w * 0.16));
    if (proximity > 0.01) {
      const repel = Math.atan2(point[1] - pointerY, point[0] - pointerX);
      point = [point[0] + Math.cos(repel) * proximity * 17, point[1] + Math.sin(repel) * proximity * 13];
    }
    line(g, centerPoint, point, cv72Rgba(C.mint, 0.12 + (i % 3) * 0.04), S.hairline);
    dot(g, point, i % 4 === 0 ? 2.5 : 1.5, cv72Rgba(i % 4 === 0 ? C.mintBright : C.mint, 0.46 + hover * 0.16));
    const u = (active * t * (0.15 + (i % 3) * 0.025) + i * 0.07) % 1;
    dot(g, [centerPoint[0] + (point[0] - centerPoint[0]) * u, centerPoint[1] + (point[1] - centerPoint[1]) * u], 1.3, cv72Rgba(C.mintBright, 0.56));
    if (i % 4 === 0) {
      const record = ['PCAP', 'AUTH.LOG', 'DISK.IMG', 'SHA256'][(i / 4) % 4];
      drawText(g, record, point[0] + (point[0] < X ? -8 : 8), point[1] + (point[1] < Y ? -9 : 13), {
        color: C.mintDeep,
        alpha: 0.65,
        size: compact ? 7 : 9,
        align: point[0] < X ? 'right' : 'left',
      });
    }
  }

  const sideAlpha = 0.52 + hover * 0.1;
  drawEvidenceCube(g, P, { x: -0.86, y: 0.18, z: -0.35, size: 0.25, spin: -t * 0.12 + 0.6, tilt: 0.34, alpha: sideAlpha });
  drawEvidenceCube(g, P, { x: 0.84, y: -0.16, z: -0.28, size: 0.24, spin: t * 0.11 + 1.2, tilt: 0.3, alpha: sideAlpha });
  drawEvidenceCube(g, P, {
    x: 0,
    y: 0,
    z: 0,
    size: 0.66,
    spin: active * t * 0.13 + (p.dragX || 0) * 0.32,
    tilt: 0.34 + sy * 0.1,
    alpha: 0.72 + hover * 0.08,
  });

  g.shadowBlur = G.coreBlur * (0.68 + hover * 0.35);
  g.shadowColor = G.brightColor;
  dot(g, centerPoint, 3 + hover * 0.8, cv72Rgba(C.mintBright, 0.88));
  g.shadowBlur = 0;

  for (let i = 0; i < (compact ? 3 : 5); i += 1) {
    const y = h * 0.79 + i * 12 + sy * 2;
    drawText(g, `EVIDENCE/${String(i + 1).padStart(2, '0')}`, w * 0.06 + sx * 2, y, {
      color: i === 0 ? C.mint : C.mintDeep,
      alpha: 0.52 - i * 0.06,
      size: compact ? 7 : 8,
    });
  }
  drawText(g, 'FORENSIC EVIDENCE ENGINE', w * 0.06, h * 0.12, { color: C.mint, alpha: 0.64 + hover * 0.12, size: compact ? 7 : 9 });
  drawText(g, 'SIMULATED ARTIFACTS', w * 0.06, h * 0.12 + 15, { color: C.steel, alpha: 0.5, size: compact ? 7 : 9 });

  if (pulse > 0.01) {
    g.beginPath();
    g.arc(X, Y, R * (0.5 + (1 - pulse) * 1.18), 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, pulse * 0.42);
    g.lineWidth = S.fine;
    g.stroke();
    ring(g, P, 1.02 + (1 - pulse) * 0.35, t * 0.1, 0.22, cv72Rgba(C.mintBright, pulse * 0.26), S.hairline);
  }
}

export function drawDarkLeafForensics(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const pulse = args.pulse ?? p.pulse ?? 0;
  const active = args.paused ? 0 : 1;
  const compact = w < 560 || h < 420;
  const X = w * 0.52 + sx * 8;
  const Y = h * 0.47 + sy * 7;
  const R = Math.min(w * 0.25, h * 0.32);
  const P = perspective(
    X,
    Y,
    R,
    sx,
    sy,
    sx * 0.14 + (p.dragX || 0) * 0.1 * active,
    sy * 0.11 + (p.dragY || 0) * 0.1 * active,
  );
  const [pointerX, pointerY] = pointerPercent(p, w, h);

  drawBackdrop(g, w, h, w * 0.68 + sx * 9, h * 0.36 + sy * 8, Math.max(w, h) * 0.78, 0.3 + hover * 0.05);

  const waveY = h * 0.16 + sy * 6;
  g.beginPath();
  for (let i = 0; i <= 90; i += 1) {
    const u = i / 90;
    const x = w * 0.08 + u * w * 0.84;
    const near = Math.max(0, 1 - Math.abs(u - (pointerX / w)) * 4) * (p.hover || 0);
    const y = waveY + Math.sin(u * 46 + t * (1.4 + active)) * 9 * Math.sin(u * Math.PI) - near * 10 + sy * 2;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.strokeStyle = cv72Rgba(C.mint, 0.38 + hover * 0.1);
  g.lineWidth = S.fine;
  g.stroke();
  drawText(g, 'PCAP STREAM / SIMULATED BREACH', w * 0.08, waveY - 18, { color: C.mint, alpha: 0.55, size: compact ? 7 : 9 });

  for (let i = 0; i < 5; i += 1) {
    const y = waveY + 28 + i * 4;
    const packetX = w * 0.08 + (((active * t * (0.08 + i * 0.012) + i * 0.19) % 1) * w * 0.84);
    line(g, [packetX - 12, y], [packetX, y], cv72Rgba(C.mint, 0.1), S.hairline);
    dot(g, [packetX, y], 1.1, cv72Rgba(C.mintBright, 0.46));
  }

  const artifacts = [
    { label: 'PCAP', x: -1.16, y: -0.54, z: -0.18 },
    { label: 'AUTH LOG', x: 1.14, y: -0.42, z: -0.14 },
    { label: 'DISK IMAGE', x: -1.12, y: 0.56, z: -0.16 },
    { label: 'MITRE ATT&CK', x: 1.14, y: 0.54, z: -0.12 },
  ];
  const centerPoint = P(0, 0, 0.02);
  artifacts.forEach((artifact, index) => {
    let point = P(artifact.x, artifact.y, artifact.z);
    const distance = Math.hypot(point[0] - pointerX, point[1] - pointerY);
    const proximity = Math.max(0, p.hover || 0) * Math.max(0, 1 - distance / (w * 0.16));
    if (proximity > 0.01) {
      const angle = Math.atan2(point[1] - pointerY, point[0] - pointerX);
      point = [point[0] + Math.cos(angle) * proximity * 15, point[1] + Math.sin(angle) * proximity * 12];
    }
    g.beginPath();
    g.moveTo(centerPoint[0], centerPoint[1]);
    g.lineTo(point[0], point[1]);
    g.strokeStyle = cv72Rgba(C.mint, 0.2 + hover * 0.05);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (active * t * (0.14 + index * 0.02) + index * 0.21) % 1;
    dot(g, [centerPoint[0] + (point[0] - centerPoint[0]) * u, centerPoint[1] + (point[1] - centerPoint[1]) * u], 1.6, cv72Rgba(C.mintBright, 0.66));
    const pulseSize = 5 + ((t * 0.2 + index * 0.16) % 1) * 12;
    g.beginPath();
    g.arc(point[0], point[1], pulseSize, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mint, 0.16);
    g.lineWidth = S.hairline;
    g.stroke();
    dot(g, point, 2.6, cv72Rgba(C.mintBright, 0.7));
    drawText(g, artifact.label, clamp(point[0] + (point[0] < X ? -9 : 9), 12, w - 12), point[1] + (point[1] < Y ? -10 : 15), {
      color: C.steel,
      alpha: 0.68,
      size: compact ? 7 : 9,
      align: point[0] < X ? 'right' : 'left',
    });
  });

  drawEvidenceCube(g, P, { x: -0.64, y: 0.52, z: -0.45, size: 0.2, spin: -t * 0.11 + 0.8, tilt: 0.32, alpha: 0.48 });
  drawEvidenceCube(g, P, {
    x: 0,
    y: 0,
    z: 0,
    size: 0.78,
    spin: active * t * 0.11 + (p.dragX || 0) * 0.26,
    tilt: 0.33 + sy * 0.08,
    alpha: 0.74 + hover * 0.06,
  });

  g.shadowBlur = G.coreBlur * 0.9;
  g.shadowColor = G.brightColor;
  dot(g, centerPoint, 3.4, cv72Rgba(C.mintBright, 0.9));
  g.shadowBlur = 0;

  const phases = compact
    ? ['RECON', 'CREDS', 'SSH', 'PRIV', 'PERSIST/C2']
    : ['RECON', 'CREDENTIALS', 'SSH SPRAY', 'PRIVILEGE', 'PERSISTENCE / C2'];
  const timelineY = h * 0.88 + sy * 3;
  line(g, [w * 0.08, timelineY], [w * 0.92, timelineY], cv72Rgba(C.mint, 0.22), S.fine);
  phases.forEach((phase, index) => {
    const x = w * 0.08 + (index / (phases.length - 1)) * w * 0.84;
    const near = Math.max(0, 1 - Math.abs(x - pointerX) / (w * 0.14)) * (p.hover || 0);
    const y = timelineY - near * 5;
    const stagePulse = (active * t * 0.16 + index * 0.17) % 1;
    g.beginPath();
    g.arc(x, y, 5 + stagePulse * 12, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mint, 0.18 * (1 - stagePulse));
    g.lineWidth = S.hairline;
    g.stroke();
    dot(g, [x, y], index === 4 ? 3.4 : 2.5, cv72Rgba(index === 4 ? C.mintBright : C.mint, 0.66 + near * 0.25));
    drawText(g, phase, clamp(x, 34, w - 34), y + (index % 2 ? 23 : 22), {
      color: index === 4 ? C.mint : C.steel,
      alpha: compact ? 0.62 : 0.72,
      size: compact ? 6.5 : 8.5,
      align: 'center',
    });
  });

  drawText(g, 'SIMULATED INCIDENT / NOT A COMMERCIAL BREACH', w * 0.08, h * 0.11, {
    color: C.steel,
    alpha: 0.52,
    size: compact ? 6.5 : 8.5,
  });

  if (pulse > 0.01) {
    g.beginPath();
    g.arc(X, Y, R * (0.5 + (1 - pulse) * 1.2), 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, pulse * 0.4);
    g.lineWidth = S.fine;
    g.stroke();
  }
}

export function drawPortScanner(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const compact = w < 420 || h < 260;

  cardBackdrop(g, w, h, sx, sy, 0.22);
  const cols = 4;
  const rows = 4;
  const left = w * 0.14;
  const top = h * 0.22;
  const gridW = w * 0.72;
  const gridH = h * 0.56;
  const cellW = gridW / cols;
  const cellH = gridH / rows;
  const scanU = active ? (t * 0.32) % 1 : 0.4;
  const scanX = left + scanU * gridW + sx * 3;
  const openPorts = new Set([1, 5, 8, 12]);

  const beam = linearGradient(g, scanX - w * 0.14, 0, scanX + w * 0.14, 0, [
    [0, cv72Rgba(C.mint, 0)],
    [0.5, cv72Rgba(C.mintBright, 0.16 + hover * 0.06)],
    [1, cv72Rgba(C.mint, 0)],
  ]);
  g.fillStyle = beam;
  g.fillRect(scanX - w * 0.14, top - h * 0.05, w * 0.28, gridH + h * 0.1);

  for (let index = 0; index < PORTS.length; index += 1) {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = left + col * cellW;
    const y = top + row * cellH;
    const open = openPorts.has(index);
    const centerX = x + cellW * 0.5;
    const centerY = y + cellH * 0.5;
    const nearScan = Math.max(0, 1 - Math.abs(centerX - scanX) / (cellW * 0.9));
    const nearPointer = Math.max(0, 1 - Math.hypot(centerX - pointerX, centerY - pointerY) / (w * 0.22)) * (p.hover || 0);
    const glow = Math.max(nearScan * 0.3, nearPointer * 0.7);

    g.fillStyle = cv72Rgba(open ? C.mint : C.mintDeep, 0.05 + glow * 0.12 + (open ? 0.1 : 0));
    g.strokeStyle = cv72Rgba(open ? C.mintBright : C.mint, 0.18 + glow * 0.22 + (open ? 0.2 : 0));
    g.lineWidth = S.hairline;
    g.fillRect(x + 2, y + 2, cellW - 4, cellH - 4);
    g.strokeRect(x + 2, y + 2, cellW - 4, cellH - 4);
    drawText(g, PORTS[index], centerX, centerY + 3, {
      color: open ? C.mintBright : C.steel,
      alpha: (open ? 0.9 : 0.52) + glow * 0.14,
      size: compact ? 8 : 9.5,
      align: 'center',
    });
    if (open) {
      const ping = (active * t * 0.42 + index * 0.13) % 1;
      g.beginPath();
      g.arc(centerX, centerY, cellW * 0.2 + ping * cellW * 0.36, 0, TAU);
      g.strokeStyle = cv72Rgba(C.mintBright, 0.24 * (1 - ping));
      g.lineWidth = S.hairline;
      g.stroke();
    }
  }

  const handshakeY = h * 0.87 + sy * 2;
  line(g, [left, handshakeY], [left + gridW, handshakeY], cv72Rgba(C.mint, 0.2), S.hairline);
  for (let i = 0; i < 4; i += 1) {
    const u = (active * t * 0.2 + i * 0.24) % 1;
    dot(g, [left + u * gridW, handshakeY], 1.5, cv72Rgba(C.mintBright, 0.52));
  }
  drawText(g, 'TCP PORT MAP / SIMULATED SCAN', left, top - 16, { color: C.mint, alpha: 0.6 + hover * 0.12, size: compact ? 7 : 8.5 });
  drawText(g, 'MULTI-THREADED / BANNER GRAB', left, handshakeY + 17, { color: C.steel, alpha: 0.5, size: compact ? 6.5 : 8 });
}

export function drawFraudDetection(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const compact = w < 420 || h < 260;

  cardBackdrop(g, w, h, sx, sy, 0.22);
  const left = w * 0.1;
  const right = w * 0.9;
  const baseY = h * 0.76 + sy * 3;
  const bars = 11;
  const anomaly = 7;
  const points = [];
  for (let i = 0; i < bars; i += 1) {
    const x = left + (i / (bars - 1)) * (right - left);
    const height = h * (0.12 + rnd(i + 21) * 0.28) + (i === anomaly ? h * 0.14 : 0);
    let y = baseY - height + Math.sin(active * t * 0.6 + i * 0.7) * 3;
    const near = Math.max(0, 1 - Math.abs(x - pointerX) / (w * 0.18)) * (p.hover || 0);
    y -= near * 14;
    points.push([x, y, i === anomaly]);
    const barW = Math.max(4, (right - left) / bars * 0.4);
    g.fillStyle = cv72Rgba(i === anomaly ? C.mintBright : C.mintDeep, i === anomaly ? 0.66 + hover * 0.16 : 0.24 + near * 0.2);
    g.fillRect(x - barW * 0.5, y, barW, baseY - y);
    dot(g, [x, y], i === anomaly ? 3.5 : 2, cv72Rgba(i === anomaly ? C.mintBright : C.mint, i === anomaly ? 0.94 : 0.58));
  }

  g.beginPath();
  points.forEach((point, index) => {
    if (index === 0) g.moveTo(point[0], point[1]);
    else {
      const prev = points[index - 1];
      const midX = (prev[0] + point[0]) / 2;
      g.bezierCurveTo(midX, prev[1], midX, point[1], point[0], point[1]);
    }
  });
  g.strokeStyle = cv72Rgba(C.mintBright, 0.44 + hover * 0.12);
  g.lineWidth = S.fine;
  g.stroke();

  const target = points[anomaly];
  const ping = (active * t * 0.32) % 1;
  g.beginPath();
  g.arc(target[0], target[1], 9 + ping * 24, 0, TAU);
  g.strokeStyle = cv72Rgba(C.mintBright, 0.34 * (1 - ping));
  g.lineWidth = S.hairline;
  g.stroke();
  line(g, [target[0], target[1]], [target[0], h * 0.87], cv72Rgba(C.mint, 0.24), S.hairline);
  line(g, [left, baseY], [right, baseY], cv72Rgba(C.mint, 0.2), S.hairline);
  drawText(g, 'ANOMALY SCORE', clamp(target[0], 60, w - 60), h * 0.18 + (pointerY - h * 0.5) * 0.02, {
    color: C.mint,
    alpha: 0.66 + hover * 0.12,
    size: compact ? 7 : 8.5,
    align: 'center',
  });
  drawText(g, 'TRANSACTION SIGNAL', left, h * 0.13 + sy * 2, { color: C.mint, alpha: 0.6, size: compact ? 7 : 8.5 });
  drawText(g, 'FEATURE ENGINEERING / scikit-learn', left, h * 0.92 + sy * 2, { color: C.steel, alpha: 0.5, size: compact ? 6.5 : 8 });
}

export function drawRagAssistant(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const compact = w < 420 || h < 260;
  const X = w * 0.5 + sx * 7;
  const Y = h * 0.48 + sy * 6;

  cardBackdrop(g, w, h, sx, sy, 0.22);

  const docs = [
    [w * 0.11, h * 0.27],
    [w * 0.16, h * 0.46],
    [w * 0.1, h * 0.65],
  ];
  docs.forEach(([x, y], index) => {
    const near = Math.max(0, 1 - Math.hypot(x - pointerX, y - pointerY) / (w * 0.2)) * (p.hover || 0);
    const ww = w * 0.15;
    const hh = h * 0.13;
    g.fillStyle = cv72Rgba(C.mintDeep, 0.16 + near * 0.12);
    g.strokeStyle = cv72Rgba(C.mint, 0.34 + near * 0.22);
    g.lineWidth = S.hairline;
    g.fillRect(x, y - hh * 0.5, ww, hh);
    g.strokeRect(x, y - hh * 0.5, ww, hh);
    for (let l = 0; l < 3; l += 1) {
      line(g, [x + ww * 0.16, y - hh * 0.24 + l * hh * 0.22], [x + ww * 0.8, y - hh * 0.24 + l * hh * 0.22], cv72Rgba(C.mint, 0.26), S.hairline);
    }
    const curve = [w * 0.34 + sx * 3, h * (0.3 + index * 0.18) + sy * 2];
    g.beginPath();
    g.moveTo(x + ww, y);
    g.quadraticCurveTo(curve[0], curve[1], X - w * 0.13, Y + (index - 1) * h * 0.08);
    g.strokeStyle = cv72Rgba(C.mint, 0.2 + hover * 0.05);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (active * t * (0.16 + index * 0.02) + index * 0.25) % 1;
    const point = [
      (1 - u) * (1 - u) * (x + ww) + 2 * (1 - u) * u * curve[0] + u * u * (X - w * 0.13),
      (1 - u) * (1 - u) * y + 2 * (1 - u) * u * curve[1] + u * u * (Y + (index - 1) * h * 0.08),
    ];
    dot(g, point, 1.6, cv72Rgba(C.mintBright, 0.62));
  });

  for (let layer = 0; layer < 3; layer += 1) {
    const radius = Math.min(w, h) * (0.11 + layer * 0.045);
    const points = Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * TAU + active * t * (layer % 2 ? -0.07 : 0.07) + layer * 0.28;
      return [X + Math.cos(angle) * radius * 1.24, Y + Math.sin(angle) * radius * 0.82];
    });
    polygon(g, points, cv72Rgba(layer === 0 ? M.facet[1] : C.mintDeep, layer === 0 ? 0.36 : 0.12), cv72Rgba(C.mint, 0.36 + hover * 0.12), S.hairline);
    points.forEach((point, i) => dot(g, point, i % 2 ? 1.6 : 2.2, cv72Rgba(C.mint, 0.56)));
  }
  dot(g, [X, Y], 3.6 + hover * 0.7, cv72Rgba(C.mintBright, 0.88));

  const answer = [w * 0.86 + sx * 2, Y + sy * 2];
  line(g, [X + w * 0.13, Y], answer, cv72Rgba(C.mint, 0.28 + hover * 0.06), S.fine);
  g.beginPath();
  g.arc(answer[0], answer[1], Math.min(w, h) * 0.075, 0, TAU);
  g.fillStyle = cv72Rgba(C.mintDeep, 0.22);
  g.fill();
  g.strokeStyle = cv72Rgba(C.mintBright, 0.5 + hover * 0.2);
  g.lineWidth = S.fine;
  g.stroke();
  const travel = (active * t * 0.22) % 1;
  dot(g, [X + w * 0.13 + (answer[0] - X - w * 0.13) * travel, Y + (answer[1] - Y) * travel], 2, cv72Rgba(C.mintBright, 0.8));

  drawText(g, 'DOCUMENTS', w * 0.1, h * 0.12, { color: C.mint, alpha: 0.62, size: compact ? 7 : 8.5 });
  drawText(g, 'EMBED', X, h * 0.12, { color: C.mint, alpha: 0.62, size: compact ? 7 : 8.5, align: 'center' });
  drawText(g, 'ANSWER', answer[0], h * 0.12, { color: C.mint, alpha: 0.62, size: compact ? 7 : 8.5, align: 'right' });
  drawText(g, 'RETRIEVAL / AUGMENTED GENERATION', w * 0.1, h * 0.92, { color: C.steel, alpha: 0.5, size: compact ? 6.5 : 8 });
}

export function drawCipherForge(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const active = args.paused ? 0 : 1;
  const compact = w < 420 || h < 260;
  const X = w * 0.5 + sx * 7;
  const Y = h * 0.5 + sy * 6;
  const R = Math.min(w, h) * 0.22;

  cardBackdrop(g, w, h, sx, sy, 0.23);

  const ringCount = 5;
  for (let i = 0; i < ringCount; i += 1) {
    const radius = R * (0.55 + i * 0.28);
    const direction = i % 2 ? -1 : 1;
    g.setLineDash(i % 2 ? [4, 7] : []);
    g.lineDashOffset = active * t * 8 * direction;
    g.beginPath();
    g.arc(X, Y, radius, 0, TAU);
    g.strokeStyle = cv72Rgba(i === 0 ? C.mintBright : C.mint, 0.22 + (i === 0 ? hover * 0.14 : 0));
    g.lineWidth = i === 0 ? S.fine : S.hairline;
    g.stroke();
    g.setLineDash([]);
  }
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * TAU + active * t * 0.18;
    const point = [X + Math.cos(angle) * R * 1.24, Y + Math.sin(angle) * R * 1.24];
    dot(g, point, 1.5, cv72Rgba(C.mint, 0.42));
  }

  const left = w * 0.1 + sx * 2;
  const right = w * 0.74 + sx * 2;
  const blockTop = Y - h * 0.12;
  const blockH = h * 0.24;
  const blockW = w * 0.16;
  g.fillStyle = cv72Rgba(C.mintDeep, 0.14 + hover * 0.06);
  g.strokeStyle = cv72Rgba(C.mint, 0.36 + hover * 0.1);
  g.lineWidth = S.hairline;
  g.fillRect(left, blockTop, blockW, blockH);
  g.strokeRect(left, blockTop, blockW, blockH);
  g.fillStyle = cv72Rgba(C.mintBright, 0.18 + hover * 0.06);
  g.fillRect(right, blockTop, blockW, blockH);
  g.strokeStyle = cv72Rgba(C.mintBright, 0.42 + hover * 0.12);
  g.strokeRect(right, blockTop, blockW, blockH);
  for (let i = 0; i < (compact ? 2 : 3); i += 1) {
    const y = blockTop + blockH * (0.28 + i * 0.22);
    line(g, [left + blockW * 0.18, y], [left + blockW * 0.72, y], cv72Rgba(C.mint, 0.34), S.hairline);
    for (let k = 0; k < 3; k += 1) {
      drawText(g, GLYPHS[(i * 3 + k + Math.floor(active * t * 3)) % GLYPHS.length], right + blockW * (0.22 + k * 0.24), y + 2, {
        color: C.mintBright,
        alpha: 0.64,
        size: compact ? 6 : 7.5,
      });
    }
  }
  line(g, [left + blockW, Y], [X - R * 0.72, Y], cv72Rgba(C.mint, 0.3), S.hairline);
  line(g, [X + R * 0.72, Y], [right, Y], cv72Rgba(C.mintBright, 0.36), S.hairline);
  const travel = (active * t * 0.22) % 1;
  dot(g, [left + blockW + (right - left - blockW) * travel, Y], 1.7, cv72Rgba(C.mintBright, 0.7));

  const hex = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * TAU + active * t * 0.14 + sx * 0.12;
    return [X + Math.cos(angle) * R * 0.66, Y + Math.sin(angle) * R * 0.58];
  });
  polygon(g, hex, cv72Rgba(M.facet[1], 0.62), cv72Rgba(C.mintBright, 0.62 + hover * 0.2), S.fine);
  dot(g, [X, Y], 3.2 + hover * 0.5, cv72Rgba(C.mintBright, 0.9));

  drawText(g, 'CIPHERFORGE', w * 0.1, h * 0.14 + sy * 2, { color: C.mint, alpha: 0.62, size: compact ? 7 : 8.5 });
  drawText(g, 'PLAINTEXT', left + blockW * 0.5, blockTop - 10, { color: C.steel, alpha: 0.6, size: compact ? 6.5 : 8, align: 'center' });
  drawText(g, 'CIPHERTEXT', right + blockW * 0.5, blockTop - 10, { color: C.mint, alpha: 0.68, size: compact ? 6.5 : 8, align: 'center' });
  drawText(g, 'AUTHENTICATED ENCRYPTION / FIXED KEY ROUNDS', w * 0.1, h * 0.9, { color: C.steel, alpha: 0.5, size: compact ? 6 : 7.5 });
}

export function drawImageEncryption(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const compact = w < 420 || h < 260;

  cardBackdrop(g, w, h, sx, sy, 0.22);
  const cols = 7;
  const rows = 5;
  const left = w * 0.11;
  const top = h * 0.22;
  const gridW = w * 0.78;
  const gridH = h * 0.56;
  const cellW = gridW / cols;
  const cellH = gridH / rows;
  const split = 0.5 + Math.sin(active * t * 0.28) * 0.2 + sx * 0.04;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const plainIndex = row * cols + col;
      const scrambled = (plainIndex * 5 + row * 3 + Math.floor(col + active * t * 1.4)) % (cols * rows);
      const encrypted = col / cols > split;
      const value = rnd(plainIndex + 33);
      const x = left + col * cellW;
      const y = top + row * cellH;
      const centerX = x + cellW * 0.5;
      const centerY = y + cellH * 0.5;
      const near = Math.max(0, 1 - Math.hypot(centerX - pointerX, centerY - pointerY) / (w * 0.16)) * (p.hover || 0);
      const alpha = encrypted ? 0.18 + (scrambled % 5) * 0.08 + near * 0.2 : 0.14 + value * 0.22;
      g.fillStyle = cv72Rgba(encrypted && (scrambled % 3 === 0) ? C.mintBright : C.mintDeep, alpha);
      g.strokeStyle = cv72Rgba(C.mint, 0.18 + near * 0.16);
      g.lineWidth = S.hairline;
      g.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
      g.strokeRect(x + 1, y + 1, cellW - 2, cellH - 2);
      if (encrypted && (scrambled % 4 === 0)) {
        drawText(g, GLYPHS[scrambled % GLYPHS.length], centerX, centerY + 2, {
          color: C.mintBright,
          alpha: 0.5,
          size: compact ? 6 : 7,
          align: 'center',
        });
      }
    }
  }

  const boundaryX = left + gridW * split + sx * 3;
  line(g, [boundaryX, top - 8], [boundaryX, top + gridH + 8], cv72Rgba(C.mintBright, 0.56 + hover * 0.16), S.fine);
  drawText(g, 'AES', left + gridW * (compact ? 0.35 : 0.5), top + gridH * 0.5, {
    color: C.mintBright,
    alpha: 0.32 + hover * 0.1,
    size: compact ? 18 : 25,
    align: 'center',
  });
  drawText(g, 'IMAGE BLOCKS', left, top - 16, { color: C.mint, alpha: 0.6, size: compact ? 7 : 8.5 });
  drawText(g, 'PLAIN', left, top + gridH + 18, { color: C.steel, alpha: 0.54, size: compact ? 6.5 : 8 });
  drawText(g, 'ENCRYPTED', left + gridW, top + gridH + 18, { color: C.mint, alpha: 0.64, size: compact ? 6.5 : 8, align: 'right' });
}

export function drawUniShield(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const compact = w < 420 || h < 260;
  const X = w * 0.54 + sx * 7;
  const Y = h * 0.5 + sy * 6;
  const R = Math.min(w, h) * 0.16;

  cardBackdrop(g, w, h, sx, sy, 0.24);

  const flows = compact ? 4 : 6;
  for (let i = 0; i < flows; i += 1) {
    const y = h * (0.26 + (i / Math.max(1, flows - 1)) * 0.48) + sy * (1 + (i % 2) * 2);
    const from = [w * 0.06, y + Math.sin(i) * 8];
    const mid = [w * 0.3 + sx * 4, y + Math.cos(active * t * 0.35 + i) * 13 + sy * 3];
    const to = [X - R * 0.72, Y + (i - (flows - 1) / 2) * h * 0.06];
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.quadraticCurveTo(mid[0], mid[1], to[0], to[1]);
    g.strokeStyle = cv72Rgba(C.mint, 0.16 + (i % 2) * 0.05 + hover * 0.04);
    g.lineWidth = S.hairline;
    g.stroke();
    const u = (active * t * (0.17 + i * 0.018) + i * 0.16) % 1;
    const inv = 1 - u;
    const px = inv * inv * from[0] + 2 * inv * u * mid[0] + u * u * to[0];
    const py = inv * inv * from[1] + 2 * inv * u * mid[1] + u * u * to[1];
    dot(g, [px, py], 1.4, cv72Rgba(C.mintBright, 0.64));
  }
  line(g, [w * 0.08, h * 0.19], [w * 0.3, h * 0.19], cv72Rgba(C.mint, 0.34), S.hairline);
  dot(g, [w * 0.3, h * 0.19], 2.1, cv72Rgba(C.mintBright, 0.68));

  const lens = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * TAU + 0.28;
    return [X + Math.cos(angle) * R * 1.08, Y + Math.sin(angle) * R * 0.94];
  });
  polygon(g, lens, cv72Rgba(M.facet[1], 0.6), cv72Rgba(C.mintBright, 0.64 + hover * 0.2), S.fine);
  g.beginPath();
  g.arc(X, Y, R * 0.56, 0, TAU);
  g.strokeStyle = cv72Rgba(C.mint, 0.42 + hover * 0.12);
  g.lineWidth = S.hairline;
  g.stroke();
  g.beginPath();
  g.arc(X, Y, R * 0.28 + ((active * t * 0.22) % 1) * R * 0.7, 0, TAU);
  g.strokeStyle = cv72Rgba(C.mintBright, 0.22);
  g.lineWidth = S.hairline;
  g.stroke();
  dot(g, [X, Y], 3.3 + hover * 0.5, cv72Rgba(C.mintBright, 0.9));

  const alertLabels = compact ? ['DDoS', 'C2', 'DNS'] : ['DDoS', 'C2', 'DNS TUNNEL', 'PORT SCAN', 'EXFIL'];
  const alertTop = h * 0.27;
  alertLabels.forEach((label, index) => {
    const y = alertTop + (index / Math.max(1, alertLabels.length - 1)) * h * 0.5;
    const x = w * 0.82 + sx * 2;
    const near = Math.max(0, 1 - Math.hypot(x - pointerX, y - pointerY) / (w * 0.17)) * (p.hover || 0);
    line(g, [X + R * 0.68, Y + (index - (alertLabels.length - 1) / 2) * h * 0.045], [x - 8, y], cv72Rgba(C.mint, 0.16 + near * 0.12), S.hairline);
    dot(g, [x, y], 1.8 + near * 1.5, cv72Rgba(C.mintBright, 0.48 + near * 0.34));
    drawText(g, label, x + 7, y + 2, { color: C.steel, alpha: 0.54 + near * 0.26, size: compact ? 6 : 7.5 });
  });

  drawText(g, 'UNIDIRECTIONAL TRAFFIC', w * 0.08, h * 0.13 + sy * 2, { color: C.mint, alpha: 0.64, size: compact ? 7 : 8.5 });
  drawText(g, 'PASSIVE AI MONITOR / NO RETURN PATH', w * 0.08, h * 0.92 + sy * 2, { color: C.steel, alpha: 0.5, size: compact ? 6 : 7.5 });
  if ((p.pulse || 0) > 0.01) {
    g.beginPath();
    g.arc(X, Y, R * (1.1 + (1 - p.pulse) * 0.8), 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, p.pulse * 0.36);
    g.lineWidth = S.fine;
    g.stroke();
  }
}

export const PROJECT_VISUALS = {
  1: (args) => drawPortScanner(args),
  2: (args) => drawFraudDetection(args),
  3: (args) => drawRagAssistant(args),
  4: (args) => drawCipherForge(args),
  5: (args) => drawImageEncryption(args),
  6: (args) => drawUniShield(args),
};
