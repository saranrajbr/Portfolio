import { CV72_AMBIENT_TOKENS, CV72_ANIMATION_COLORS, CV72_ANIMATION_STROKES, cv72Rgba } from '../../config/animationStyle';
import { dot, line, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;
const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', 'E', 'S', 'H'];
const LOG_LINES = [
  'training feed: defensive module',
  'packet sample: captured lab traffic',
  'auth anomaly: exercise signal',
  'log review: ssh samples',
  'artifact: training disk image',
  'risk register: control notes',
  'report: executive summary',
  'status: simulated environment',
];

const LAND_PATHS = [
  [[-168, 66], [-150, 70], [-126, 60], [-105, 54], [-82, 48], [-66, 28], [-82, 12], [-98, 18], [-116, 32], [-138, 58]],
  [[-80, 8], [-60, 4], [-48, -16], [-36, -34], [-52, -54], [-70, -42], [-76, -12]],
  [[-12, 36], [8, 44], [30, 42], [48, 30], [38, 12], [18, -4], [2, 12], [-10, 26]],
  [[18, -12], [34, -18], [48, -28], [42, -48], [22, -38], [12, -22]],
  [[52, 12], [72, 22], [92, 20], [112, 10], [128, -4], [104, -18], [82, -8], [66, 4]],
  [[118, -16], [140, -24], [152, -38], [138, -48], [116, -36]],
];

const GLOBE_SIGNALS = [
  { lon: -118, lat: 38, type: 'scan', phase: 0.2 },
  { lon: -72, lat: 40, type: 'auth', phase: 1.1 },
  { lon: -46, lat: -22, type: 'packet', phase: 2.2 },
  { lon: 4, lat: 52, type: 'review', phase: 0.8 },
  { lon: 28, lat: -2, type: 'analysis', phase: 1.7 },
  { lon: 78, lat: 22, type: 'risk', phase: 2.8 },
  { lon: 104, lat: 1, type: 'lab', phase: 0.4 },
  { lon: 140, lat: -34, type: 'report', phase: 1.4 },
];

const ambientNodes = Array.from({ length: 38 }, (_, i) => ({
  x: rnd(i + 21),
  y: rnd(i + 119),
  depth: i % 4,
  phase: rnd(i + 217) * TAU,
}));

const ambientEdges = [];
for (let i = 0; i < ambientNodes.length; i += 1) {
  ambientEdges.push({ a: i, b: (i + 5) % ambientNodes.length, phase: rnd(i + 311) * TAU, depth: i % 4 });
  if (i % 3 === 0) ambientEdges.push({ a: i, b: (i + 13) % ambientNodes.length, phase: rnd(i + 419) * TAU, depth: (i + 2) % 4 });
}

function getPointer(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

function offsets(args, scale = 1) {
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  return [
    active * (clamp(p.x || 0, -1.3, 1.3) * 13 * scale + clamp(p.dragX || 0, -1.4, 1.4) * 6 * scale),
    active * (clamp(p.y || 0, -1.3, 1.3) * 10 * scale + clamp(p.dragY || 0, -1.4, 1.4) * 4 * scale),
  ];
}

function drawText(g, text, x, y, { color = C.steel, alpha = 0.6, size = 9, align = 'left' } = {}) {
  g.font = `${size}px monospace`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}

function backdrop(g, w, h, x, y, radius, intensity = 0.22) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, cv72Rgba(C.mintDeep, intensity));
  glow.addColorStop(0.52, cv72Rgba(C.emerald, intensity * 0.6));
  glow.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

function panelFrame(g, x, y, w, h, title, alpha) {
  polygon(g, [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ], cv72Rgba('#07110E', 0.86), cv72Rgba(C.mint, 0.18 + alpha * 0.08), S.hairline);
  g.fillStyle = cv72Rgba(C.emerald, 0.42);
  g.fillRect(x + 1, y + 1, w - 2, 18);
  drawText(g, title, x + 10, y + 13, { color: C.mint, alpha: 0.72, size: 8 });
  for (let i = 0; i < 3; i += 1) {
    dot(g, [x + w - 12 - i * 9, y + 9], 1.8, cv72Rgba(C.mint, 0.24 + (i === 0 ? alpha * 0.08 : 0)));
  }
}

function projectGlobe(cx, cy, radius, yaw, pitch) {
  return (lon, lat) => {
    const lambda = (lon + yaw) * Math.PI / 180;
    const phi = lat * Math.PI / 180;
    const x = Math.cos(phi) * Math.sin(lambda);
    const y = Math.sin(phi);
    const z = Math.cos(phi) * Math.cos(lambda);
    const tiltedY = y * Math.cos(pitch) - z * Math.sin(pitch);
    const tiltedZ = y * Math.sin(pitch) + z * Math.cos(pitch);
    return [cx + x * radius, cy - tiltedY * radius, tiltedZ];
  };
}

function drawGeoLine(g, project, points, alpha) {
  for (let i = 0; i < points.length - 1; i += 1) {
    const from = project(points[i][0], points[i][1]);
    const to = project(points[i + 1][0], points[i + 1][1]);
    if (from[2] < -0.04 || to[2] < -0.04) continue;
    line(g, from, to, cv72Rgba(C.mintDeep, alpha * (0.4 + Math.min(from[2], to[2]) * 0.6)), S.hairline);
  }
}

function drawArc(g, from, to, lift, color, width) {
  g.beginPath();
  g.moveTo(from[0], from[1]);
  g.quadraticCurveTo((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - lift, to[0], to[1]);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke();
}

function arcPoint(from, to, lift, u) {
  const inverse = 1 - u;
  return [
    inverse * inverse * from[0] + 2 * inverse * u * ((from[0] + to[0]) / 2) + u * u * to[0],
    inverse * inverse * from[1] + 2 * inverse * u * ((from[1] + to[1]) / 2 - lift) + u * u * to[1],
  ];
}

export function drawExperienceAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = 0.34, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.3, 1.3) * 24 + clamp(p.dragX || 0, -1.4, 1.4) * 12);
  const py = active * (clamp(p.y || 0, -1.3, 1.3) * 16 + clamp(p.dragY || 0, -1.4, 1.4) * 8);
  const pointerX = ((clamp(p.x || 0, -1.3, 1.3) + 1) / 2) * w;
  const pointerY = ((clamp(p.y || 0, -1.3, 1.3) + 1) / 2) * h;
  const hover = active * (p.hover || 0);
  const shift = active * Math.sin(scroll * 0.0004) * 12;

  backdrop(g, w, h, w * 0.76 + px, h * 0.24 + py, Math.max(w, h) * 0.9, intensity * 0.36);
  const lower = g.createRadialGradient(w * 0.2 + px * 0.6, h * 0.92 + py * 0.3, 0, w * 0.2 + px * 0.6, h * 0.92 + py * 0.3, Math.max(w, h) * 0.62);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.22));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  const radarCenters = [
    [w * 0.78 + px * 0.28, h * 0.26 + py * 0.22, Math.min(w, h) * 0.26],
    [w * 0.18 + px * 0.2, h * 0.62 + py * 0.18, Math.min(w, h) * 0.2],
  ];
  radarCenters.forEach(([cx, cy, radius], index) => {
    for (let i = 0; i < 4; i += 1) {
      ring(g, (x, y) => [cx + x, cy + y], radius * (0.35 + i * 0.22), 0, 0, cv72Rgba(C.mint, intensity * (0.09 - i * 0.012)), S.hairline);
    }
    const sweep = active * t * (0.34 + index * 0.09) + clamp(p.x || 0, -1, 1) * 0.6;
    for (let i = 0; i < 22; i += 1) {
      const angle = sweep - i * (0.012 + index * 0.004);
      const reach = radius * (0.98 - i * 0.014);
      line(g, [cx, cy], [cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach * 0.58], cv72Rgba(C.mintBright, intensity * (0.11 - i * 0.0035)), S.hairline);
    }
    dot(g, [cx, cy], 2 + hover * 1.5, cv72Rgba(C.mintBright, intensity * 0.5));
  });

  const terrainRows = CV72_AMBIENT_TOKENS.terrainRows;
  const terrainColumns = CV72_AMBIENT_TOKENS.terrainColumns;
  for (let row = 0; row < terrainRows; row += 1) {
    const depth = row / (terrainRows - 1);
    const y = h * 0.58 + Math.pow(depth, 1.45) * h * 0.42 + py * (0.08 + depth * 0.24) + shift * (0.08 + depth * 0.12);
    const wave = Math.sin(t * 0.14 + row * 0.52) * (3 + depth * 8);
    for (let col = 0; col < terrainColumns; col += 1) {
      const u = col / (terrainColumns - 1);
      const current = [u * w + px * (0.04 + depth * 0.2) + wave * (u - 0.5), y + Math.sin(u * 9 + t * 0.1 + row) * depth * 6];
      if (col < terrainColumns - 1) {
        const nextU = (col + 1) / (terrainColumns - 1);
        const next = [nextU * w + px * (0.04 + depth * 0.2) + wave * (nextU - 0.5), y + Math.sin(nextU * 9 + t * 0.1 + row) * depth * 6];
        line(g, current, next, cv72Rgba(C.mintDeep, intensity * (0.05 + depth * 0.09 + hover * 0.02)), S.hairline);
      }
      if (row < terrainRows - 1 && col % 2 === 0) {
        const belowY = h * 0.58 + Math.pow((row + 1) / (terrainRows - 1), 1.45) * h * 0.42 + py * (0.08 + ((row + 1) / (terrainRows - 1)) * 0.24) + shift * 0.16;
        line(g, current, [current[0] + px * 0.03, belowY], cv72Rgba(C.mint, intensity * 0.05), S.hairline);
      }
    }
  }

  const nodes = ambientNodes.map((node) => {
    const x = node.x * w + Math.sin(t * (0.07 + node.depth * 0.02) + node.phase) * (4 + node.depth * 5) + px * (0.12 + node.depth * 0.18);
    const y = node.y * h + Math.cos(t * 0.08 + node.phase) * (3 + node.depth * 4) + py * (0.1 + node.depth * 0.16) + shift * 0.08;
    const distance = Math.hypot(x - pointerX, y - pointerY);
    const proximity = active * Math.max(0, 1 - distance / (w * 0.13)) * (0.4 + hover * 0.6);
    if (proximity > 0.01) {
      const angle = Math.atan2(y - pointerY, x - pointerX);
      return [x + Math.cos(angle) * proximity * 13, y + Math.sin(angle) * proximity * 10, node.depth];
    }
    return [x, y, node.depth];
  });

  ambientEdges.forEach((edge, i) => {
    const from = nodes[edge.a];
    const to = nodes[edge.b];
    line(g, from, to, cv72Rgba(C.mint, intensity * (0.028 + edge.depth * 0.014)), S.hairline);
    const u = (active * t * (0.07 + edge.depth * 0.025) + edge.phase / TAU) % 1;
    dot(g, [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u], 1 + edge.depth * 0.25, cv72Rgba(i % 5 === 0 ? C.mintBright : C.mint, intensity * 0.24));
  });

  nodes.forEach((node, i) => {
    dot(g, node, i % 7 === 0 ? 2 : 1.1, cv72Rgba(i % 7 === 0 ? C.mintBright : C.mint, intensity * (0.1 + node[2] * 0.05)));
  });

  for (let i = 0; i < 72; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 421) * w + px * (0.05 + depth * 0.12);
    const y = ((rnd(i + 531) * (h + 80) + active * t * (7 + depth * 6) + shift * 0.4) % (h + 80)) - 40 + py * (0.03 + depth * 0.08);
    drawText(g, GLYPHS[(i + Math.floor(t * 2)) % GLYPHS.length], x, y, {
      color: depth > 1 ? C.mintDeep : C.mint,
      alpha: intensity * (0.07 + depth * 0.04),
      size: 7 + depth,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [pointerX + x, pointerY + y], 8 + (1 - p.pulse) * 76, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.16), S.hairline);
  }
}

export function drawThreatGlobe(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 1.2);
  const cx = w * 0.54 + dx + sx * 10;
  const cy = h * 0.5 + dy + sy * 8;
  const radius = Math.min(w, h) * 0.31;
  const yaw = active * t * 4.2 + clamp(p.x || 0, -1.3, 1.3) * 72 + clamp(p.dragX || 0, -1.4, 1.4) * 28;
  const pitch = active * 0.12 + clamp(p.y || 0, -1.3, 1.3) * 0.42 + clamp(p.dragY || 0, -1.4, 1.4) * 0.16;
  const project = projectGlobe(cx, cy, radius, yaw, pitch);

  backdrop(g, w, h, cx + radius * 0.18, cy, Math.max(w, h) * 0.78, 0.24 + hover * 0.04);

  for (let i = 0; i < 4; i += 1) {
    g.save();
    g.translate(cx, cy);
    g.rotate(p.y * 0.08 + i * 0.03);
    g.beginPath();
    g.ellipse(0, 0, radius * (1.12 + i * 0.14), radius * (0.34 + i * 0.06), 0, 0, TAU);
    g.strokeStyle = cv72Rgba(C.mint, 0.1 - i * 0.014 + hover * 0.012);
    g.lineWidth = S.hairline;
    g.stroke();
    g.restore();
  }

  const sweep = active * t * 0.7 + clamp(p.x || 0, -1, 1) * 0.5;
  for (let i = 0; i < 24; i += 1) {
    const angle = sweep - i * 0.012;
    const reach = radius * (1.48 - i * 0.018);
    line(g, [cx, cy], [cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach * 0.42], cv72Rgba(C.mintBright, 0.09 - i * 0.0025 + hover * 0.006), S.hairline);
  }

  const sphere = g.createRadialGradient(cx - radius * 0.28, cy - radius * 0.32, radius * 0.05, cx, cy, radius * 1.05);
  sphere.addColorStop(0, cv72Rgba(C.emerald, 0.7));
  sphere.addColorStop(0.58, cv72Rgba('#0A1A16', 0.94));
  sphere.addColorStop(1, cv72Rgba('#050A0D', 0.98));
  g.beginPath();
  g.arc(cx, cy, radius, 0, TAU);
  g.fillStyle = sphere;
  g.fill();
  g.strokeStyle = cv72Rgba(C.mint, 0.32 + hover * 0.08);
  g.lineWidth = S.fine;
  g.stroke();

  for (let lat = -60; lat <= 60; lat += 30) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 10) points.push([lon, lat]);
    drawGeoLine(g, project, points, 0.13);
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const points = [];
    for (let lat = -90; lat <= 90; lat += 10) points.push([lon, lat]);
    drawGeoLine(g, project, points, 0.13);
  }
  LAND_PATHS.forEach((path, index) => drawGeoLine(g, project, path, 0.2 + hover * 0.04 + index * 0.004));

  const projected = GLOBE_SIGNALS.map((signal) => ({ ...signal, point: project(signal.lon, signal.lat) }));
  projected.forEach((signal, i) => {
    if (signal.point[2] < 0.02) return;
    const blink = 0.35 + Math.sin(active * t * 2.1 + signal.phase) * 0.18 + hover * 0.12;
    dot(g, signal.point, 2.4 + hover, cv72Rgba(C.mintBright, blink + 0.3));
    if (i % 2 === 0) drawText(g, signal.type.toUpperCase(), signal.point[0] + 8, signal.point[1] - 6, { color: C.mint, alpha: 0.35 + hover * 0.2, size: 7 });
  });

  for (let i = 0; i < projected.length - 1; i += 1) {
    const from = projected[i];
    const to = projected[(i + 3) % projected.length];
    if (from.point[2] < 0.02 || to.point[2] < 0.02) continue;
    const lift = radius * (0.14 + (i % 3) * 0.05);
    drawArc(g, from.point, to.point, lift, cv72Rgba(C.mint, 0.16 + hover * 0.12), S.hairline);
    const u = (active * t * (0.12 + i * 0.012) + i * 0.17) % 1;
    dot(g, arcPoint(from.point, to.point, lift, u), 1.6 + hover, cv72Rgba(C.mintBright, 0.42 + hover * 0.16));
  }

  drawText(g, 'SIMULATED THREAT INTELLIGENCE', w * 0.04, h * 0.13, { color: C.mint, alpha: 0.7, size: 9 });
  drawText(g, 'TRAINING ENVIRONMENT / NO LIVE INCIDENTS', w * 0.04, h * 0.17, { color: C.steel, alpha: 0.56, size: 8 });
  drawText(g, `YAW ${Math.round(((yaw % 360) + 360) % 360)}  TILT ${Math.round(pitch * 57.3)}`, w * 0.04, h * 0.89, { color: C.mintDeep, alpha: 0.6, size: 8 });

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [cx + x, cy + y], radius * 0.98 + (1 - p.pulse) * 50, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.2), S.hairline);
  }
}

export function drawSocMonitoring(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.7);
  const pad = Math.max(14, w * 0.05);
  const panelY = h * 0.14 + dy;
  const panelH = h * 0.72;
  const leftW = w * 0.56;
  const rightX = pad + leftW + w * 0.03;
  const rightW = w - (rightX - pad) - pad;

  backdrop(g, w, h, w * 0.56 + dx, h * 0.5 + dy, Math.max(w, h) * 0.72, 0.2 + hover * 0.03);
  panelFrame(g, pad + dx, panelY, leftW, panelH, 'SOC TRAINING FEED / SIMULATED', hover);
  panelFrame(g, rightX + dx, panelY, rightW, panelH, 'SIGNAL STATUS', hover);

  LOG_LINES.forEach((entry, i) => {
    const row = i % 6;
    const y = panelY + 34 + row * (panelH - 52) / 6;
    const selected = (i + Math.floor(active * t * 0.4)) % LOG_LINES.length === 2;
    drawText(g, `${String(i + 1).padStart(2, '0')}`, pad + dx + 10, y, { color: C.mintDeep, alpha: 0.55, size: 8 });
    drawText(g, entry.slice(0, Math.max(12, Math.floor(leftW / 6.2))), pad + dx + 34, y, {
      color: selected ? C.mintBright : C.steel,
      alpha: selected ? 0.78 + hover * 0.1 : 0.48,
      size: 7.6,
    });
  });

  const bars = [0.38, 0.56, 0.44, 0.72, 0.51, 0.63];
  bars.forEach((value, i) => {
    const x = rightX + dx + 12 + i * (rightW - 24) / bars.length;
    const barH = (panelH - 82) * (value + Math.sin(active * t * 1.2 + i) * 0.05 + hover * 0.03);
    g.fillStyle = cv72Rgba(i === 3 ? C.mintBright : C.mint, 0.12 + hover * 0.06);
    g.fillRect(x, panelY + panelH - 22 - barH, Math.max(4, (rightW - 24) / bars.length - 7), barH);
    drawText(g, String(i + 1).padStart(2, '0'), x, panelY + panelH - 8, { color: C.mintDeep, alpha: 0.5, size: 7 });
  });

  for (let i = 0; i < 48; i += 1) {
    const u = i / 47;
    const x = pad + dx + 10 + u * (leftW - 20);
    const y = panelY + panelH - 8 - Math.sin(u * 14 + active * t * 1.8 + p.x * 1.4) * (4 + hover * 5) - rnd(i + 17) * 5;
    if (i) line(g, [x - (leftW - 20) / 47, panelY + panelH - 8 - Math.sin((u - 1 / 47) * 14 + active * t * 1.8 + p.x * 1.4) * (4 + hover * 5) - rnd(i + 16) * 5], [x, y], cv72Rgba(C.mint, 0.24 + hover * 0.1), S.hairline);
  }

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [w * 0.56 + dx + x, h * 0.5 + dy + y], 10 + (1 - p.pulse) * 58, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.18), S.hairline);
  }
}

export function drawThreatAnalysis(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.8);
  const cx = w * 0.5 + dx;
  const cy = h * 0.5 + dy;
  const radius = Math.min(w, h) * 0.36;

  backdrop(g, w, h, cx, cy, Math.max(w, h) * 0.7, 0.2 + hover * 0.04);
  for (let i = 0; i < 5; i += 1) {
    ring(g, (x, y) => [cx + x, cy + y], radius * (0.32 + i * 0.17), active * t * (0.05 + i * 0.01), 0, cv72Rgba(C.mint, 0.11 - i * 0.012), S.hairline, [3 + i * 2, 7 + i], active * t * 8);
  }

  const nodes = Array.from({ length: 9 }, (_, i) => {
    const angle = (i / 9) * TAU + active * t * 0.08 + p.x * 0.3;
    const orbit = radius * (0.3 + rnd(i + 31) * 0.62);
    return [
      cx + Math.cos(angle) * orbit + clamp(p.y || 0, -1, 1) * (i % 3 - 1) * 5,
      cy + Math.sin(angle) * orbit * 0.72,
      i,
    ];
  });

  nodes.forEach((node, i) => {
    const next = nodes[(i + 4) % nodes.length];
    drawArc(g, node, next, radius * (0.08 + rnd(i + 9) * 0.12), cv72Rgba(C.mintDeep, 0.2 + hover * 0.1), S.hairline);
    dot(g, node, 2 + hover * 1.4, cv72Rgba(i % 3 === 0 ? C.mintBright : C.mint, 0.4 + hover * 0.2));
  });

  const scanAngle = active * t * 0.56 + clamp(p.x || 0, -1, 1) * 0.45;
  for (let i = 0; i < 20; i += 1) {
    const angle = scanAngle - i * 0.01;
    line(g, [cx, cy], [cx + Math.cos(angle) * radius * 1.2, cy + Math.sin(angle) * radius * 0.86], cv72Rgba(C.mintBright, 0.1 - i * 0.003), S.hairline);
  }

  drawText(g, 'CORRELATION MAP / TRAINING', w * 0.05, h * 0.12, { color: C.mint, alpha: 0.7, size: 9 });
  drawText(g, 'ANALYSIS VIEW / SIMULATED', w * 0.05, h * 0.89, { color: C.steel, alpha: 0.5, size: 8 });

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [cx + x, cy + y], 8 + (1 - p.pulse) * 54, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.18), S.hairline);
  }
}

export function drawEvidenceInvestigation(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.7);
  const centerX = w * 0.52 + dx;
  const centerY = h * 0.46 + dy;
  const discRadius = Math.min(w, h) * 0.27;

  backdrop(g, w, h, centerX + discRadius * 0.16, centerY, Math.max(w, h) * 0.7, 0.2 + hover * 0.04);
  for (let i = 0; i < 6; i += 1) {
    ring(g, (x, y) => [centerX + x, centerY + y], discRadius * (0.3 + i * 0.14), active * t * (0.07 + i * 0.012), 0, cv72Rgba(C.mint, 0.13 - i * 0.012), S.hairline, [8 + i, 12 + i * 2], active * t * 6);
  }
  dot(g, [centerX, centerY], 5 + hover * 2, cv72Rgba(C.mintBright, 0.5 + hover * 0.15));
  line(g, [centerX, centerY], [centerX + Math.cos(active * t * 0.7 + p.x) * discRadius * 0.72, centerY + Math.sin(active * t * 0.7 + p.x) * discRadius * 0.72], cv72Rgba(C.mintBright, 0.32), S.fine);

  const artifacts = [
    ['PCAP', 'network'],
    ['AUTH', 'logs'],
    ['IMAGE', 'disk'],
    ['REPORT', 'summary'],
  ];
  artifacts.forEach(([label, source], i) => {
    const x = w * 0.06 + (i % 2) * w * 0.5 + dx * (0.4 + i * 0.12);
    const y = h * 0.12 + Math.floor(i / 2) * h * 0.58 + dy * (0.4 + i * 0.1);
    panelFrame(g, x, y, Math.min(w * 0.38, 150), 54, `${label} / ${source}`, hover);
    for (let row = 0; row < 2; row += 1) {
      drawText(g, `${rnd(i * 17 + row) > 0.5 ? 'A7F3' : '9C10'} ${rnd(i * 29 + row) > 0.5 ? 'D41E' : '6B02'} ${rnd(i * 41 + row) > 0.5 ? 'E05C' : '31B8'}`, x + 10, y + 34 + row * 12, { color: row === 0 ? C.mint : C.steel, alpha: 0.36 + hover * 0.12, size: 7 });
    }
    line(g, [x + Math.min(w * 0.38, 150), y + 27], [centerX, centerY], cv72Rgba(C.mintDeep, 0.14 + hover * 0.06), S.hairline);
  });

  drawText(g, 'ARTIFACT CHAIN / CAPSTONE EXERCISE', w * 0.05, h * 0.9, { color: C.mint, alpha: 0.62, size: 8 });
  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [centerX + x, centerY + y], 8 + (1 - p.pulse) * 56, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.18), S.hairline);
  }
}

export function drawCredentialSeal(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.6);
  const cx = w * 0.5 + dx;
  const cy = h * 0.5 + dy;
  const radius = Math.min(w, h) * 0.32;

  backdrop(g, w, h, cx, cy, Math.max(w, h) * 0.7, 0.2 + hover * 0.04);
  polygon(g, [
    [cx - radius * 0.7, cy - radius * 0.86],
    [cx + radius * 0.38, cy - radius * 0.86],
    [cx + radius * 0.74, cy - radius * 0.5],
    [cx + radius * 0.74, cy + radius * 0.86],
    [cx - radius * 0.7, cy + radius * 0.86],
  ], cv72Rgba('#081310', 0.88), cv72Rgba(C.mint, 0.28 + hover * 0.08), S.fine);

  for (let i = 0; i < 8; i += 1) {
    const y = cy - radius * 0.56 + i * radius * 0.16;
    const width = radius * (i === 0 ? 0.78 : 0.5 + rnd(i + 61) * 0.25);
    line(g, [cx - radius * 0.48, y], [cx - radius * 0.48 + width, y], cv72Rgba(i === 0 ? C.mintBright : C.steel, 0.28 + hover * 0.1), i === 0 ? S.fine : S.hairline);
  }

  for (let i = 0; i < 3; i += 1) {
    ring(g, (x, y, a, b) => [cx + radius * 0.26 + x, cy + radius * 0.42 + y, a, b], radius * (0.3 + i * 0.12), active * t * (0.14 + i * 0.04), 0, cv72Rgba(C.mint, 0.2 - i * 0.03 + hover * 0.04), S.hairline, [5 + i * 2, 9 + i * 2], active * t * 10);
  }
  drawText(g, 'VERIFIED', cx + radius * 0.26 + radius * 0.12, cy + radius * 0.48, { color: C.mintBright, alpha: 0.72, size: 8 });
  drawText(g, 'CREDENTIAL RECORD / SOURCE DATA', w * 0.05, h * 0.12, { color: C.mint, alpha: 0.7, size: 9 });

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [cx + x, cy + y], 8 + (1 - p.pulse) * 52, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.18), S.hairline);
  }
}
