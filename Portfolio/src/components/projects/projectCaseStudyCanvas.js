import { CV72_ANIMATION_COLORS, CV72_ANIMATION_STROKES, cv72Rgba } from '../../config/animationStyle';
import { dot, line, perspective, polygon, prepareCanvas, ring } from '../home/cv72Canvas';
import {
  drawCipherForge,
  drawDarkLeafForensics,
  drawFraudDetection,
  drawImageEncryption,
  drawPortScanner,
  drawRagAssistant,
  drawUniShield,
} from './projectsCanvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', '9', 'E'];
const ambientNodes = Array.from({ length: 28 }, (_, i) => ({
  x: rnd(i + 53),
  y: rnd(i + 149),
  depth: rnd(i + 251),
  phase: rnd(i + 347) * TAU,
}));
const ambientEdges = [];
for (let i = 0; i < ambientNodes.length; i += 1) {
  for (let j = i + 1; j < ambientNodes.length; j += 1) {
    if ((i * 5 + j * 3) % 11 === 0) ambientEdges.push({ a: i, b: j, phase: rnd(i * 17 + j * 11) * TAU });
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

function drawBackdrop(g, w, h, cx, cy, radius, glowAlpha = 0.24) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const bg = g.createRadialGradient(cx, cy, 0, cx, cy, radius);
  bg.addColorStop(0, cv72Rgba(C.mintDeep, glowAlpha));
  bg.addColorStop(0.46, cv72Rgba(C.emerald, glowAlpha * 0.62));
  bg.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
}

function drawText(g, text, x, y, { color = C.steel, alpha = 0.64, size = 9, align = 'left' } = {}) {
  g.font = `${size}px monospace`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}

function frame(args, glow = 0.24) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return null;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const X = w * 0.52 + sx * 10;
  const Y = h * 0.5 + sy * 8;
  const R = Math.min(w, h) * 0.28;
  const P = perspective(X, Y, R, sx, sy, sx * 0.14 + (p.dragX || 0) * 0.1 * active, sy * 0.1 + (p.dragY || 0) * 0.1 * active);
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  drawBackdrop(g, w, h, w * 0.64 + sx * 12, h * 0.4 + sy * 8, Math.max(w, h) * 0.84, glow + hover * 0.04);
  return { g, w, h, p, active, X, Y, R, P, pointerX, pointerY, sx, sy, hover, t };
}

export function drawProjectCaseAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = 0.38, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [pointerX, pointerY] = pointerPercent(p, w, h);
  const px = active * (clamp(p.x || 0, -1.2, 1.2) * 20 + clamp(p.dragX || 0, -1.4, 1.4) * 11);
  const py = active * (clamp(p.y || 0, -1.2, 1.2) * 15 + clamp(p.dragY || 0, -1.4, 1.4) * 9);
  const interact = active * Math.max(p.hover || 0, Math.min(1, Math.abs(p.x || 0) + Math.abs(p.y || 0)) * 0.4);
  const scrollShift = active * Math.sin(scroll * 0.00035) * 10;

  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const upper = g.createRadialGradient(w * 0.72 + px, h * 0.24 + py, 0, w * 0.72 + px, h * 0.24 + py, Math.max(w, h) * 0.82);
  upper.addColorStop(0, cv72Rgba(C.mintDeep, intensity * 0.28));
  upper.addColorStop(0.45, cv72Rgba(C.emerald, intensity * 0.16));
  upper.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = upper;
  g.fillRect(0, 0, w, h);

  for (let i = 0; i < 9; i += 1) {
    const y = (i / 8) * h + Math.sin(t * 0.15 + i) * 10 + py * (0.2 + (i % 3) * 0.1) + scrollShift * 0.2;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y + Math.cos(t * 0.1 + i) * 18 + px * 0.2);
    g.strokeStyle = cv72Rgba(C.mint, intensity * 0.05);
    g.lineWidth = S.hairline;
    g.stroke();
  }

  const nodes = ambientNodes.map((node, i) => {
    let x = node.x * w + Math.sin(t * node.phase * 0.07 + i) * (8 + node.depth * 12) + px * (0.3 + node.depth * 0.8);
    let y = node.y * h + Math.cos(t * 0.1 + node.phase) * (6 + node.depth * 10) + py * (0.25 + node.depth * 0.7) + scrollShift * node.depth * 0.15;
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.2));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * 16;
      y += Math.sin(angle) * proximity * 12;
    }
    return [x, y, node.depth];
  });

  ambientEdges.forEach((edge, i) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    const alpha = intensity * (0.06 + (0.5 + 0.5 * Math.sin(t * 0.18 + edge.phase)) * 0.08);
    line(g, from, to, cv72Rgba(C.mint, alpha), S.hairline);
    const u = (active * t * (0.08 + (i % 4) * 0.02) + edge.phase / TAU) % 1;
    dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1.2, cv72Rgba(C.mintBright, intensity * 0.42));
  });
  nodes.forEach((node, i) => {
    dot(g, node, i % 6 === 0 ? 2 : 1.1, cv72Rgba(i % 6 === 0 ? C.mintBright : C.mint, intensity * (0.18 + node[2] * 0.18)));
  });

  for (let i = 0; i < 52; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 607) * w + px * (0.12 + depth * 0.22) + Math.sin(t * 0.12 + i) * 4;
    const y = ((rnd(i + 709) * (h + 110) + t * (12 + depth * 8) + scrollShift * 0.4) % (h + 110)) - 45;
    drawText(g, GLYPHS[(i + Math.floor(t * 4)) % GLYPHS.length], x, y, {
      color: depth > 1 ? C.mint : C.mintDeep,
      alpha: intensity * (0.1 + depth * 0.05),
      size: 7 + depth * 1.5,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    g.beginPath();
    g.arc(pointerX, pointerY, 10 + (1 - p.pulse) * 72, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mintBright, p.pulse * 0.2);
    g.lineWidth = S.hairline;
    g.stroke();
  }
}

export function drawPortScannerDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, P, sx, t, hover } = ctx;
  drawPortScanner(args);
  ring(g, P, 1.34, active * t * 0.24 + sx * 0.1, 0.24, cv72Rgba(C.mint, 0.28 + hover * 0.1), S.hairline);
  ring(g, P, 1.58, -active * t * 0.16, 0.1, cv72Rgba(C.mintDeep, 0.18), S.hairline);
  drawText(g, 'TARGET SURFACE / ENUMERATION', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
  dot(g, [X, Y - R * 0.02], 0, C.mint);
}

export function drawFraudDetectionDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, P, t, hover } = ctx;
  drawFraudDetection(args);
  for (let i = 0; i < 4; i += 1) {
    const y = h * (0.22 + i * 0.14);
    line(g, [w * 0.08, y], [w * 0.92, y], cv72Rgba(C.mint, 0.05), S.hairline);
  }
  ring(g, P, 1.5, active * t * 0.12, 0.16, cv72Rgba(C.mint, 0.2 + hover * 0.08), S.hairline);
  drawText(g, 'MODEL SIGNAL REVIEW', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
}

export function drawRagAssistantDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover, sx } = ctx;
  drawRagAssistant(args);
  for (let i = 0; i < 3; i += 1) {
    const radius = R * (1.05 + i * 0.18);
    g.beginPath();
    g.arc(X, Y, radius, active * t * 0.1 + i, active * t * 0.1 + i + Math.PI * 1.2);
    g.strokeStyle = cv72Rgba(C.mint, 0.12 + i * 0.04 + hover * 0.04);
    g.lineWidth = S.hairline;
    g.stroke();
  }
  drawText(g, 'CONTEXT RETRIEVAL LOOP', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
  line(g, [w * 0.08, h * 0.14], [w * 0.24 + sx * 4, h * 0.14], cv72Rgba(C.mint, 0.24), S.hairline);
}

export function drawCipherForgeDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, P, t, hover } = ctx;
  drawCipherForge(args);
  ring(g, P, 1.45, active * t * 0.18, 0.22, cv72Rgba(C.mintBright, 0.2 + hover * 0.1), S.hairline);
  ring(g, P, 1.68, -active * t * 0.12, 0.12, cv72Rgba(C.mint, 0.14), S.hairline);
  drawText(g, 'ENCODE / ENCRYPT / HASH', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
}

export function drawImageEncryptionDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover } = ctx;
  drawImageEncryption(args);
  const corners = [
    [X - R * 1.35, Y - R * 0.95],
    [X + R * 1.35, Y - R * 0.95],
    [X + R * 1.35, Y + R * 0.95],
    [X - R * 1.35, Y + R * 0.95],
  ];
  polygon(g, corners, 'transparent', cv72Rgba(C.mint, 0.16 + hover * 0.08), S.hairline);
  line(g, [X - R * 1.35, Y], [X + R * 1.35, Y], cv72Rgba(C.mint, 0.08), S.hairline);
  drawText(g, 'AES IMAGE CONFIDENTIALITY', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
  if (active) {
    dot(g, [X - R * 1.35 + ((t * 55) % (R * 2.7)), Y - R * 0.95], 1.6, cv72Rgba(C.mintBright, 0.42));
  }
}

export function drawUniShieldDetail(args) {
  const ctx = frame(args, 0.24);
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover } = ctx;
  drawUniShield(args);
  for (let i = 0; i < 10; i += 1) {
    const angle = (i / 10) * TAU + active * t * 0.2;
    const inner = [X + Math.cos(angle) * R * 1.25, Y + Math.sin(angle) * R * 1.1];
    const outer = [X + Math.cos(angle) * R * 1.55, Y + Math.sin(angle) * R * 1.34];
    line(g, inner, outer, cv72Rgba(C.mint, 0.18 + hover * 0.06), S.hairline);
  }
  drawText(g, 'PASSIVE ALERT CORRELATION', w * 0.08, h * 0.9, { color: C.steel, alpha: 0.58, size: 8.5 });
}

export function drawDarkLeafDetail(args) {
  const ctx = frame(args, 0.28);
  if (!ctx) return;
  const { g, w, h } = ctx;
  drawDarkLeafForensics(args);
  drawText(g, 'NETWORK / AUTH / DISK EVIDENCE CORRELATION', w * 0.08, h * 0.94, { color: C.steel, alpha: 0.58, size: 8.5 });
}

export const PROJECT_DETAIL_VISUALS = {
  'port-scanner': drawPortScannerDetail,
  'payment-fraud-detection': drawFraudDetectionDetail,
  'rag-assistant-ai': drawRagAssistantDetail,
  'encrypting-app': drawCipherForgeDetail,
  'image-encryption': drawImageEncryptionDetail,
  'unishield-ai': drawUniShieldDetail,
  'operation-darkleaf': drawDarkLeafDetail,
};
