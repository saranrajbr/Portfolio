import { CV72_ANIMATION_COLORS, CV72_ANIMATION_STROKES, cv72Rgba } from '../../config/animationStyle';
import { dot, line, perspective, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;
const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', '9', 'E', 'S', 'H'];
const SHELL_LINES = [
  'nmap -sV --open 10.0.0.0/24',
  'capturing packets on eth0',
  'signature match: port scan',
  'reviewing auth anomalies',
  'inspecting disk artifacts',
  'tls handshake observed',
  'rule correlation complete',
];

const circuitNodes = Array.from({ length: 34 }, (_, i) => ({
  x: rnd(i + 11),
  y: rnd(i + 71),
  depth: i % 4,
  phase: rnd(i + 131) * TAU,
}));
const circuitTraces = [];
for (let i = 0; i < circuitNodes.length; i += 1) {
  circuitTraces.push({ a: i, b: (i + 3) % circuitNodes.length, phase: rnd(i + 211) * TAU, depth: i % 4 });
  if (i % 3 === 0) circuitTraces.push({ a: i, b: (i + 11) % circuitNodes.length, phase: rnd(i + 307) * TAU, depth: (i + 2) % 4 });
}

function getPointer(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

function screenOffsets(args, depth = 1) {
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  return [
    active * (clamp(p.x || 0, -1.3, 1.3) * (8 + depth * 7) + clamp(p.dragX || 0, -1.4, 1.4) * (3 + depth * 3)),
    active * (clamp(p.y || 0, -1.3, 1.3) * (6 + depth * 5) + clamp(p.dragY || 0, -1.4, 1.4) * (2 + depth * 2)),
  ];
}

function drawText(g, text, x, y, { color = C.steel, alpha = 0.6, size = 9, align = 'left', weight = '' } = {}) {
  g.font = `${weight} ${size}px monospace`.trim();
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}

function backdrop(g, w, h, x, y, radius, intensity = 0.24) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, cv72Rgba(C.mintDeep, intensity));
  glow.addColorStop(0.48, cv72Rgba(C.emerald, intensity * 0.65));
  glow.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

function screenFrame(g, x, y, w, h, sx, sy, label, active, t, index) {
  polygon(g, [
    [x + sx, y + sy],
    [x + w + sx, y - sy * 0.35 + sy],
    [x + w + sx + sy * 0.2, y + h - sy * 0.2 + sy],
    [x + sx - sy * 0.2, y + h + sx * 0.1 + sy],
  ], cv72Rgba('#07110E', 0.92), cv72Rgba(C.mint, 0.24 + active * 0.06), S.hairline);
  g.fillStyle = cv72Rgba(C.emerald, 0.52);
  g.fillRect(x + sx, y + sy, w, 18);
  drawText(g, label, x + sx + 10, y + sy + 13, { color: C.mint, alpha: 0.75, size: 8 });
  for (let i = 0; i < 3; i += 1) {
    dot(g, [x + sx + w - 12 - i * 10, y + sy + 9], 2, cv72Rgba(C.mint, 0.24 + (i === 0 ? active * 0.08 : 0)));
  }
  for (let i = 0; i < 6; i += 1) {
    const lineY = y + sy + 30 + i * Math.max(12, (h - 38) / 6);
    const width = (0.3 + rnd(index * 17 + i) * 0.56) * (w - 24);
    drawText(g, SHELL_LINES[(index + i + Math.floor(t * 0.35)) % SHELL_LINES.length].slice(0, Math.max(6, Math.floor(width / 5.4))), x + sx + 10, lineY, {
      color: i === 2 + (index % 3) ? C.mintBright : C.steel,
      alpha: 0.3 + rnd(i + index * 7) * 0.28,
      size: 7.4,
    });
  }
  line(g, [x + sx, y + sy + h], [x + w + sx, y + h + sy - 4], cv72Rgba(C.mint, 0.14), S.hairline);
}

export function drawSkillsAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = 0.42, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.3, 1.3) * 22 + clamp(p.dragX || 0, -1.4, 1.4) * 12);
  const py = active * (clamp(p.y || 0, -1.3, 1.3) * 16 + clamp(p.dragY || 0, -1.4, 1.4) * 9);
  const pointerX = ((clamp(p.x || 0, -1.3, 1.3) + 1) / 2) * w;
  const pointerY = ((clamp(p.y || 0, -1.3, 1.3) + 1) / 2) * h;
  const interact = active * Math.max(p.hover || 0, Math.min(1, Math.abs(p.x || 0) + Math.abs(p.y || 0)) * 0.35);
  const shift = active * Math.sin(scroll * 0.0003) * 10;

  backdrop(g, w, h, w * 0.72 + px, h * 0.32 + py, Math.max(w, h) * 0.86, intensity * 0.38);
  const lower = g.createRadialGradient(w * 0.16 + px * 0.4, h * 0.88 + py * 0.3, 0, w * 0.16 + px * 0.4, h * 0.88 + py * 0.3, Math.max(w, h) * 0.62);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.22));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  for (let row = 0; row < 16; row += 1) {
    const y = (row / 15) * h + Math.sin(t * 0.12 + row) * 4 + py * (0.12 + (row % 4) * 0.1) + shift * 0.3;
    line(g, [0, y], [w, y + Math.cos(t * 0.1 + row) * 8 + px * 0.1], cv72Rgba(C.mint, intensity * 0.025), S.hairline);
  }

  const nodes = circuitNodes.map((node) => {
    let x = node.x * w + Math.sin(t * (0.1 + node.depth * 0.03) + node.phase) * (5 + node.depth * 6) + px * (0.18 + node.depth * 0.24);
    let y = node.y * h + Math.cos(t * 0.09 + node.phase) * (4 + node.depth * 5) + py * (0.14 + node.depth * 0.2) + shift * (0.1 + node.depth * 0.08);
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = interact * Math.max(0, 1 - distance / (w * 0.16));
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      x += Math.cos(angle) * proximity * (12 + node.depth * 4);
      y += Math.sin(angle) * proximity * (9 + node.depth * 3);
    }
    return [x, y, node.depth];
  });

  circuitTraces.forEach((trace, i) => {
    const from = nodes[trace.a];
    const to = nodes[trace.b];
    line(g, from, to, cv72Rgba(C.mint, intensity * (0.035 + trace.depth * 0.018)), S.hairline);
    const u = (active * t * (0.09 + trace.depth * 0.035) + trace.phase / TAU) % 1;
    const packet = [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
    dot(g, packet, 1 + trace.depth * 0.25, cv72Rgba(i % 5 === 0 ? C.mintBright : C.mint, intensity * (0.22 + trace.depth * 0.04)));
    if (i % 4 === 0) {
      const mid = [from[0] + (to[0] - from[0]) * 0.5, from[1] + (to[1] - from[1]) * 0.5];
      line(g, mid, [mid[0] + 8 + trace.depth * 4, mid[1]], cv72Rgba(C.mintDeep, intensity * 0.12), S.hairline);
      line(g, [mid[0] + 8 + trace.depth * 4, mid[1]], [mid[0] + 8 + trace.depth * 4, mid[1] + 10 + trace.depth * 3], cv72Rgba(C.mintDeep, intensity * 0.08), S.hairline);
    }
  });

  nodes.forEach((node, i) => {
    dot(g, node, i % 7 === 0 ? 2.2 : 1.2, cv72Rgba(i % 7 === 0 ? C.mintBright : C.mint, intensity * (0.12 + node[2] * 0.07)));
    if (i % 9 === 0) {
      const angle = t * 0.2 + node[2];
      line(g, node, [node[0] + Math.cos(angle) * 14, node[1] + Math.sin(angle) * 14], cv72Rgba(C.mint, intensity * 0.1), S.hairline);
    }
  });

  for (let i = 0; i < 64; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 413) * w + px * (0.08 + depth * 0.18);
    const y = ((rnd(i + 523) * (h + 90) + t * (10 + depth * 8) + shift * 0.4) % (h + 90)) - 40;
    drawText(g, GLYPHS[(i + Math.floor(t * 3)) % GLYPHS.length], x, y, {
      color: depth > 1 ? C.mintDeep : C.mint,
      alpha: intensity * (0.08 + depth * 0.045),
      size: 7 + depth * 1.4,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [pointerX + x, pointerY + y], 8 + (1 - p.pulse) * 74, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.16), S.hairline);
  }
}

export function drawHackingWorkstation(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [dx, dy] = screenOffsets(args, 1.3);
  const centerX = w * 0.56 + dx;
  const centerY = h * 0.48 + dy;
  backdrop(g, w, h, centerX + w * 0.04, centerY, Math.min(w, h) * 0.82, 0.26 + hover * 0.04);

  const perspectiveProjection = perspective(centerX, centerY, Math.min(w, h) * 0.42, sx, sy, sx * 0.24 + (p.dragX || 0) * 0.08 * active, sy * 0.18 + (p.dragY || 0) * 0.08 * active);
  for (let i = 0; i < 4; i += 1) {
    ring(g, perspectiveProjection, 0.72 + i * 0.2, active * t * (0.1 + i * 0.02) + i * 0.4, 0.1, cv72Rgba(C.mint, 0.09 + i * 0.018 + hover * 0.02), S.hairline);
  }

  const panelW = Math.min(w * 0.36, 320);
  const panelH = Math.min(h * 0.24, 190);
  screenFrame(g, w * 0.08, h * 0.18, panelW, panelH, sx * 8 + dx * 0.5, sy * 6 + dy * 0.5, 'nmap@ scanner', active, t, 0);
  screenFrame(g, w * 0.5, h * 0.12, panelW * 0.92, panelH * 0.9, sx * 10 + dx * 0.7, sy * 7 + dy * 0.7, 'wireshark / capture', active, t, 2);
  screenFrame(g, w * 0.16, h * 0.56, panelW * 1.05, panelH * 0.88, sx * 7 + dx * 0.45, sy * 8 + dy * 0.45, 'soc / monitor', active, t, 4);
  screenFrame(g, w * 0.56, h * 0.52, panelW * 0.94, panelH, sx * 12 + dx * 0.75, sy * 7 + dy * 0.75, 'vuln / review', active, t, 6);

  const scanX = w * 0.1 + ((active * t * 0.22 + (p.x || 0) * 0.06 + 1) % 1) * w * 0.74;
  line(g, [scanX, h * 0.12], [scanX, h * 0.88], cv72Rgba(C.mintBright, 0.1 + hover * 0.05), S.hairline);

  const ports = Array.from({ length: 12 }, (_, i) => [w * (0.12 + (i % 6) * 0.13), h * (0.36 + Math.floor(i / 6) * 0.28)]);
  ports.forEach((port, i) => {
    const status = (i + Math.floor(active * t * 0.5)) % 5 === 0;
    const radius = status ? 4 + Math.sin(active * t * 2 + i) * 1.5 : 2.4;
    ring(g, (x, y) => [port[0] + x + sx * 3, port[1] + y + sy * 3], radius, 0, 0, cv72Rgba(status ? C.mintBright : C.mintDeep, status ? 0.5 : 0.22), S.hairline);
    if (status) line(g, port, [centerX, centerY], cv72Rgba(C.mint, 0.08), S.hairline);
  });

  const packetCount = 18;
  for (let i = 0; i < packetCount; i += 1) {
    const phase = (active * t * (0.08 + (i % 3) * 0.03) + rnd(i + 19)) % 1;
    const x = w * 0.1 + phase * w * 0.8 + sx * 4;
    const y = h * (0.22 + rnd(i + 43) * 0.56) + Math.sin(phase * TAU + i) * 8 + sy * 3;
    dot(g, [x, y], i % 4 === 0 ? 2 : 1.2, cv72Rgba(i % 4 === 0 ? C.mintBright : C.mint, 0.2 + hover * 0.08));
    drawText(g, GLYPHS[(i + Math.floor(t * 3)) % GLYPHS.length], x + 5, y - 4, { color: C.mint, alpha: 0.2, size: 7 });
  }

  for (let i = 0; i < 5; i += 1) {
    const y = h * (0.28 + i * 0.11) + sy * 4 + dy * 0.3;
    const severity = (i + Math.floor(active * t * 0.4)) % 3;
    line(g, [w * 0.22 + sx * 5, y], [w * 0.42 + sx * 5, y], cv72Rgba(severity === 0 ? C.mintBright : C.mintDeep, severity === 0 ? 0.32 : 0.16), severity === 0 ? S.fine : S.hairline);
    dot(g, [w * 0.44 + sx * 5, y], severity === 0 ? 3 : 2, cv72Rgba(severity === 0 ? C.mintBright : C.mint, severity === 0 ? 0.5 : 0.24));
  }

  if ((p.pulse || 0) > 0.01 && active) {
    const pulseX = ((clamp(p.x || 0, -1, 1) + 1) / 2) * w;
    const pulseY = ((clamp(p.y || 0, -1, 1) + 1) / 2) * h;
    ring(g, (x, y) => [pulseX + x, pulseY + y], 10 + (1 - p.pulse) * 84, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.24), S.hairline);
  }
}

function baseScene(args, label) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0 } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return null;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  const [dx, dy] = screenOffsets(args, 1);
  const X = w * 0.58 + dx;
  const Y = h * 0.5 + dy;
  const R = Math.min(w, h) * 0.28;
  const projection = perspective(X, Y, R, sx, sy, sx * 0.22 + (p.dragX || 0) * 0.08 * active, sy * 0.16 + (p.dragY || 0) * 0.08 * active);
  backdrop(g, w, h, X, Y, Math.max(w, h) * 0.74, 0.24 + hover * 0.04);
  drawText(g, label, w * 0.08, h * 0.9, { color: C.steel, alpha: 0.6, size: 8.5 });
  return { g, w, h, p, active, X, Y, R, P: projection, t, sx, sy, hover, dx, dy };
}

export function drawNetworkScanner(args) {
  const ctx = baseScene(args, 'SIMULATED NETWORK SCAN');
  if (!ctx) return;
  const { g, active, X, Y, R, P, t, hover } = ctx;
  ring(g, P, 1.16, active * t * 0.22, 0.1, cv72Rgba(C.mint, 0.3 + hover * 0.08), S.hairline);
  ring(g, P, 1.5, -active * t * 0.14, 0.08, cv72Rgba(C.mintDeep, 0.2), S.hairline, [3, 5], active * t * 16);
  const hosts = Array.from({ length: 11 }, (_, i) => [Math.cos((i / 11) * TAU) * R * (0.72 + rnd(i) * 0.6), Math.sin((i / 11) * TAU) * R * (0.66 + rnd(i + 7) * 0.58)]);
  hosts.forEach((host, i) => {
    const point = P(host[0], host[1]);
    const exposed = (i + Math.floor(active * t * 0.6)) % 4 === 0;
    dot(g, point, exposed ? 3 : 1.7, cv72Rgba(exposed ? C.mintBright : C.mint, exposed ? 0.58 : 0.3));
    if (exposed) line(g, [X, Y], point, cv72Rgba(C.mint, 0.14), S.hairline);
    drawText(g, `:${[22, 80, 443, 8080][i % 4]}`, point[0] + 6, point[1] - 6, { color: exposed ? C.mintBright : C.steel, alpha: exposed ? 0.52 : 0.24, size: 7 });
  });
  const sweep = active * t * 0.32;
  line(g, [X, Y], P(Math.cos(sweep) * R * 1.5, Math.sin(sweep) * R * 1.5), cv72Rgba(C.mintBright, 0.3), S.fine);
}

export function drawFirewallMonitor(args) {
  const ctx = baseScene(args, 'FIREWALL / SIGNAL REVIEW');
  if (!ctx) return;
  const { g, active, P, t, hover } = ctx;
  const lanes = 7;
  for (let i = 0; i < lanes; i += 1) {
    const y = -0.9 + i * 0.3;
    line(g, P(-1.35, y), P(1.35, y), cv72Rgba(C.mint, 0.08), S.hairline);
    for (let k = 0; k < 5; k += 1) {
      const u = (active * t * (0.12 + (i % 3) * 0.04) + rnd(i * 9 + k)) % 1;
      const point = P(-1.35 + u * 2.7, y);
      const blocked = (i + k + Math.floor(active * t)) % 4 === 0;
      dot(g, point, blocked ? 2.6 : 1.4, cv72Rgba(blocked ? C.mintBright : C.mintDeep, blocked ? 0.54 : 0.24));
      if (blocked) {
        const mark = P(-1.35 + u * 2.7, y + 0.12);
        line(g, [point[0] - 3, mark[1] - 3], [point[0] + 3, mark[1] + 3], cv72Rgba(C.mintBright, 0.5), S.hairline);
      }
    }
  }
  ring(g, P, 1.28, active * t * 0.1, 0, cv72Rgba(C.mint, 0.16 + hover * 0.06), S.hairline);
}

export function drawEvidenceScanner(args) {
  const ctx = baseScene(args, 'EVIDENCE ARTIFACT SCAN');
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover } = ctx;
  const cells = 6;
  for (let row = 0; row < cells; row += 1) {
    for (let col = 0; col < cells; col += 1) {
      const x = X - R * 1.1 + col * (R * 2.2 / cells);
      const y = Y - R * 0.8 + row * (R * 1.6 / cells);
      const flagged = (row * cells + col + Math.floor(active * t * 0.4)) % 13 === 0;
      polygon(g, [[x, y], [x + R * 0.3, y], [x + R * 0.3, y + R * 0.22], [x, y + R * 0.22]], flagged ? cv72Rgba(C.mint, 0.18) : 'transparent', cv72Rgba(flagged ? C.mintBright : C.mint, flagged ? 0.5 : 0.12), S.hairline);
    }
  }
  const sweepY = Y - R * 0.8 + ((active * t * 0.26 + (getPointer(args).x || 0) * 0.08 + 1) % 1) * R * 1.6;
  line(g, [X - R * 1.2, sweepY], [X + R * 1.2, sweepY], cv72Rgba(C.mintBright, 0.4 + hover * 0.1), S.fine);
  drawText(g, 'CHAIN / HASH / TIMELINE', w * 0.08, h * 0.83, { color: C.mint, alpha: 0.38, size: 7.5 });
}

export function drawPacketRouting(args) {
  const ctx = baseScene(args, 'PACKET ROUTING MAP');
  if (!ctx) return;
  const { g, active, X, Y, R, t, hover } = ctx;
  const routers = [
    [-1.2, -0.6], [-0.4, -0.9], [0.45, -0.58], [1.15, -0.25],
    [-1.05, 0.2], [-0.25, 0.05], [0.55, 0.28], [1.2, 0.72], [-0.55, 0.82],
  ].map(([x, y]) => [X + x * R, Y + y * R]);
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [6, 3], [4, 8], [8, 5], [6, 7], [7, 3]];
  edges.forEach(([a, b], i) => {
    line(g, routers[a], routers[b], cv72Rgba(C.mint, 0.1 + (i % 3) * 0.04), S.hairline);
    const u = (active * t * (0.14 + (i % 4) * 0.03) + rnd(i + 37)) % 1;
    dot(g, [routers[a][0] + (routers[b][0] - routers[a][0]) * u, routers[a][1] + (routers[b][1] - routers[a][1]) * u], 1.6, cv72Rgba(C.mintBright, 0.36 + hover * 0.08));
  });
  routers.forEach((router, i) => {
    ring(g, (x, y) => [router[0] + x, router[1] + y], 4 + (i % 3), 0, 0, cv72Rgba(C.mint, 0.36), S.hairline);
    dot(g, router, 1.6, cv72Rgba(C.mintBright, 0.46));
  });
}

export function drawSystemArchitecture(args) {
  const ctx = baseScene(args, 'TERMINAL / SYSTEM ARCHITECTURE');
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover } = ctx;
  const layers = [
    { y: -0.85, label: 'USER', span: 0.8 },
    { y: -0.42, label: 'SHELL', span: 1.05 },
    { y: 0.02, label: 'KERNEL', span: 1.25 },
    { y: 0.48, label: 'NETWORK', span: 1.0 },
    { y: 0.88, label: 'HARDWARE', span: 0.75 },
  ];
  layers.forEach((layer, i) => {
    const half = layer.span * R * 0.72;
    polygon(g, [[X - half, Y + layer.y * R], [X + half, Y + layer.y * R], [X + half, Y + layer.y * R + R * 0.18], [X - half, Y + layer.y * R + R * 0.18]], cv72Rgba(C.emerald, 0.3), cv72Rgba(C.mint, i === 2 ? 0.42 + hover * 0.08 : 0.18), S.hairline);
    drawText(g, layer.label, X, Y + layer.y * R + R * 0.13, { color: i === 2 ? C.mintBright : C.steel, alpha: i === 2 ? 0.7 : 0.42, size: 8, align: 'center' });
    if (i < layers.length - 1) {
      const flow = ((active * t * 0.25 + i * 0.17) % 1);
      dot(g, [X + ((i % 2) - 0.5) * R * 0.5, Y + layer.y * R + R * 0.18 + flow * R * 0.43], 1.7, cv72Rgba(C.mintBright, 0.36));
    }
  });
  drawText(g, '$ uname -a', w * 0.08, h * 0.18, { color: C.mint, alpha: 0.46, size: 8 });
}

export function drawNeuralFlow(args) {
  const ctx = baseScene(args, 'RAG / MODEL SIGNAL FLOW');
  if (!ctx) return;
  const { g, active, X, Y, R, t, hover } = ctx;
  const columns = [[-1.05, 3], [-0.35, 4], [0.4, 4], [1.05, 2]];
  const nodes = columns.map(([cx, count]) => Array.from({ length: count }, (_, i) => [X + cx * R, Y + (i - (count - 1) / 2) * R * 0.38]));
  nodes.forEach((column, col) => {
    column.forEach((node, i) => {
      dot(g, node, 2.2, cv72Rgba(col === 0 ? C.steel : C.mintBright, col === 0 ? 0.28 : 0.42 + hover * 0.06));
      if (col < columns.length - 1) {
        nodes[col + 1].forEach((next) => {
          const alpha = 0.035 + (Math.sin(i * 7 + t * 0.8 + col) * 0.5 + 0.5) * 0.08;
          line(g, node, next, cv72Rgba(C.mint, alpha), S.hairline);
        });
      }
    });
  });
  for (let i = 0; i < 9; i += 1) {
    const col = i % (columns.length - 1);
    const from = nodes[col][i % nodes[col].length];
    const to = nodes[col + 1][(i + 2) % nodes[col + 1].length];
    const u = (active * t * 0.22 + rnd(i + 61)) % 1;
    dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1.5, cv72Rgba(C.mintBright, 0.42));
  }
}

export function drawWebStack(args) {
  const ctx = baseScene(args, 'BROWSER / SERVER STACK');
  if (!ctx) return;
  const { g, active, X, Y, R, t, hover } = ctx;
  polygon(g, [[X - R * 1.3, Y - R], [X + R * 0.42, Y - R], [X + R * 0.42, Y + R * 0.9], [X - R * 1.3, Y + R * 0.9]], cv72Rgba('#08120F', 0.86), cv72Rgba(C.mint, 0.28), S.hairline);
  g.fillStyle = cv72Rgba(C.emerald, 0.45);
  g.fillRect(X - R * 1.3, Y - R, R * 1.72, R * 0.16);
  ['HTML', 'JS', 'REACT'].forEach((label, i) => {
    drawText(g, label, X - R * 1.18 + i * R * 0.5, Y - R * 0.74, { color: C.mint, alpha: 0.58, size: 7.5 });
  });
  for (let i = 0; i < 5; i += 1) {
    const y = Y - R * 0.5 + i * R * 0.26;
    line(g, [X - R * 1.16, y], [X - R * (0.2 + rnd(i + 11) * 0.6), y], cv72Rgba(C.steel, 0.16 + (i === 1 ? hover * 0.08 : 0)), S.hairline);
  }
  const stack = ['NODE', 'EXPRESS', 'DATA'];
  stack.forEach((label, i) => {
    const y = Y - R * 0.55 + i * R * 0.55;
    polygon(g, [[X + R * 0.62, y], [X + R * 1.25, y], [X + R * 1.25, y + R * 0.36], [X + R * 0.62, y + R * 0.36]], cv72Rgba(C.emerald, 0.32), cv72Rgba(C.mint, 0.22), S.hairline);
    drawText(g, label, X + R * 0.94, y + R * 0.23, { color: C.mint, alpha: 0.52, size: 8, align: 'center' });
  });
  for (let i = 0; i < 4; i += 1) {
    const u = (active * t * 0.2 + i * 0.25) % 1;
    dot(g, [X + R * 0.42 + u * R * 0.2, Y - R * 0.4 + i * R * 0.5], 1.7, cv72Rgba(C.mintBright, 0.42));
  }
}

export function drawCodeArchitecture(args) {
  const ctx = baseScene(args, 'EDITOR / LANGUAGE LAYERS');
  if (!ctx) return;
  const { g, w, h, active, X, Y, R, t, hover } = ctx;
  const languages = ['PYTHON', 'C', 'C++', 'JAVA'];
  languages.forEach((language, i) => {
    const y = Y - R * 0.75 + i * R * 0.5;
    polygon(g, [[X - R * 1.05, y], [X - R * 0.35, y], [X - R * 0.35, y + R * 0.34], [X - R * 1.05, y + R * 0.34]], cv72Rgba(i === (Math.floor(active * t * 0.35) % 4) ? C.mint : C.emerald, 0.2), cv72Rgba(C.mint, i === 0 ? 0.4 + hover * 0.08 : 0.16), S.hairline);
    drawText(g, language, X - R * 0.7, y + R * 0.22, { color: C.mint, alpha: 0.54, size: 7.6, align: 'center' });
    for (let k = 0; k < 4; k += 1) {
      const width = R * (0.2 + rnd(i * 19 + k) * 0.5);
      line(g, [X - R * 0.2, y + R * 0.08 + k * R * 0.07], [X - R * 0.2 + width, y + R * 0.08 + k * R * 0.07], cv72Rgba(C.steel, 0.12 + (k === 1 ? 0.08 : 0)), S.hairline);
    }
  });
  drawText(g, '> compile / run / inspect', w * 0.08, h * 0.18, { color: C.mint, alpha: 0.44, size: 8 });
}

export function drawDatabaseGraph(args) {
  const ctx = baseScene(args, 'SCHEMA / QUERY PATHS');
  if (!ctx) return;
  const { g, active, X, Y, R, t, hover } = ctx;
  const stores = [
    [X - R * 0.72, Y - R * 0.45, 'MONGO'],
    [X + R * 0.72, Y - R * 0.45, 'MYSQL'],
    [X, Y + R * 0.62, 'QUERY'],
  ];
  stores.forEach(([x, y, label], i) => {
    const levels = 3;
    for (let k = 0; k < levels; k += 1) {
      const offset = k * R * 0.13;
      polygon(g, [[x - R * 0.52, y - offset], [x, y - offset - R * 0.2], [x + R * 0.52, y - offset], [x, y - offset + R * 0.2]], 'transparent', cv72Rgba(C.mint, i === 2 ? 0.22 + hover * 0.06 : 0.2), S.hairline);
    }
    drawText(g, label, x, y + R * 0.3, { color: C.mint, alpha: 0.5, size: 7.6, align: 'center' });
  });
  for (let i = 0; i < 6; i += 1) {
    const from = stores[i % 2];
    const u = (active * t * 0.18 + i * 0.16) % 1;
    const point = [from[0] + (stores[2][0] - from[0]) * u, from[1] + (stores[2][1] - from[1]) * u];
    dot(g, point, 1.7, cv72Rgba(C.mintBright, 0.4));
  }
}

export function drawDevTools(args) {
  const ctx = baseScene(args, 'VERSION / CONTAINER / API FLOW');
  if (!ctx) return;
  const { g, active, X, Y, R, t, hover } = ctx;
  const nodes = [
    [X - R * 1.05, Y, 'GIT'],
    [X - R * 0.35, Y, 'GITHUB'],
    [X + R * 0.35, Y, 'DOCKER'],
    [X + R * 1.05, Y, 'POSTMAN'],
  ];
  nodes.forEach(([x, y, label], i) => {
    ring(g, (px, py) => [x + px, y + py], R * 0.19, active * t * 0.12 + i, 0, cv72Rgba(C.mint, i === 2 ? 0.4 + hover * 0.08 : 0.24), S.hairline);
    drawText(g, label, x, y + R * 0.04, { color: C.mint, alpha: 0.52, size: 7.2, align: 'center' });
    if (i < nodes.length - 1) {
      line(g, [x + R * 0.22, y], [nodes[i + 1][0] - R * 0.22, y], cv72Rgba(C.mint, 0.16), S.hairline);
      const u = (active * t * 0.2 + i * 0.22) % 1;
      dot(g, [x + R * 0.22 + (R * 0.56) * u, y], 1.8, cv72Rgba(C.mintBright, 0.42));
    }
  });
  polygon(g, [[X - R * 1.2, Y - R * 0.55], [X + R * 1.2, Y - R * 0.55], [X + R * 1.2, Y + R * 0.55], [X - R * 1.2, Y + R * 0.55]], 'transparent', cv72Rgba(C.mint, 0.1), S.hairline);
}

export const SKILL_VISUALS = {
  Cybersecurity: drawNetworkScanner,
  'AI / ML': drawNeuralFlow,
  'Web Development': drawWebStack,
  Programming: drawCodeArchitecture,
  Databases: drawDatabaseGraph,
  Tools: drawDevTools,
};

export const SKILL_SUPPORT_VISUALS = {
  firewall: drawFirewallMonitor,
  evidence: drawEvidenceScanner,
  packet: drawPacketRouting,
  system: drawSystemArchitecture,
};
