import { CV72_AMBIENT_TOKENS, CV72_ANIMATION_COLORS, CV72_ANIMATION_STROKES, cv72Rgba } from '../../config/animationStyle';
import { dot, line, polygon, prepareCanvas, ring } from '../home/cv72Canvas';

const C = CV72_ANIMATION_COLORS;
const S = CV72_ANIMATION_STROKES;
const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rnd = (i) => Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5;

const GLYPHS = ['0', '1', 'A', 'F', '3', 'C', '7', 'D', 'E', 'S', 'H'];
const SIGNATURES = ['0F3A', 'A17C', '5D90', '2B4E', 'C8F1', '7A3D', '9E42', '4B6F'];

function getPointer(args) {
  return args.p || args.pointer || { x: 0, y: 0, dragX: 0, dragY: 0, hover: 0, pulse: 0 };
}

function offsets(args, scale = 1) {
  const p = getPointer(args);
  const active = args.paused ? 0 : 1;
  return [
    active * (clamp(p.x || 0, -1.3, 1.3) * 15 * scale + clamp(p.dragX || 0, -1.4, 1.4) * 7 * scale),
    active * (clamp(p.y || 0, -1.3, 1.3) * 11 * scale + clamp(p.dragY || 0, -1.4, 1.4) * 5 * scale),
  ];
}

function text(g, value, x, y, {
  color = C.steel, alpha = 0.6, size = 9, align = 'left', font = 'monospace',
} = {}) {
  g.font = `${size}px ${font}`;
  g.textAlign = align;
  g.fillStyle = cv72Rgba(color, alpha);
  g.fillText(value, x, y);
  g.textAlign = 'left';
}

function backdrop(g, w, h, x, y, radius, intensity = 0.2) {
  g.fillStyle = C.obsidian;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, cv72Rgba(C.mintDeep, intensity));
  glow.addColorStop(0.55, cv72Rgba(C.emerald, intensity * 0.6));
  glow.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

function hexPath(g, x, y, radius, rotation = 0) {
  g.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = rotation + (i / 6) * TAU;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i) g.lineTo(px, py);
    else g.moveTo(px, py);
  }
  g.closePath();
}

function drawKey(g, x, y, scale, rotation, alpha) {
  g.save();
  g.translate(x, y);
  g.rotate(rotation);
  g.scale(scale, scale);
  g.strokeStyle = cv72Rgba(C.mint, alpha);
  g.lineWidth = S.hairline;
  g.beginPath();
  g.arc(-8, 0, 5, 0, TAU);
  g.stroke();
  line(g, [-3, 0], [12, 0], cv72Rgba(C.mint, alpha), S.hairline);
  line(g, [6, 0], [6, 5], cv72Rgba(C.mint, alpha), S.hairline);
  line(g, [10, 0], [10, 4], cv72Rgba(C.mint, alpha), S.hairline);
  dot(g, [-8, 0], 1.5, cv72Rgba(C.mintBright, alpha * 1.4));
  g.restore();
}

function drawRadialText(g, value, radius, angle, alpha, size = 7) {
  g.save();
  g.rotate(angle);
  g.translate(0, -radius);
  text(g, value, 0, 0, { color: C.mint, alpha, size, align: 'center' });
  g.restore();
}

function drawVaultShield(g, radius, hover, active, t, pulse) {
  g.beginPath();
  g.moveTo(0, -radius * 0.72);
  g.lineTo(radius * 0.46, -radius * 0.42);
  g.lineTo(radius * 0.46, radius * 0.12);
  g.bezierCurveTo(radius * 0.45, radius * 0.48, radius * 0.24, radius * 0.69, 0, radius * 0.8);
  g.bezierCurveTo(-radius * 0.24, radius * 0.69, -radius * 0.45, radius * 0.48, -radius * 0.46, radius * 0.12);
  g.lineTo(-radius * 0.46, -radius * 0.42);
  g.closePath();
  g.fillStyle = cv72Rgba(C.emerald, 0.62 + hover * 0.08);
  g.fill();
  g.strokeStyle = cv72Rgba(C.mint, 0.56 + hover * 0.22);
  g.lineWidth = S.fine;
  g.stroke();

  g.beginPath();
  g.moveTo(-radius * 0.22, 0.02 * radius);
  g.lineTo(-radius * 0.06, radius * 0.2);
  g.lineTo(radius * 0.26, -radius * 0.22);
  g.strokeStyle = cv72Rgba(C.mintBright, 0.72 + hover * 0.2 + pulse * 0.1);
  g.lineWidth = S.accent;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.stroke();

  for (let i = 0; i < 7; i += 1) {
    const y = -radius * 0.34 + i * radius * 0.11;
    const sweep = active * t * 1.1 + i * 0.7;
    const x0 = -radius * (0.32 + Math.sin(sweep) * 0.02);
    const x1 = radius * (0.32 + Math.cos(sweep) * 0.02);
    line(g, [x0, y], [x1, y], cv72Rgba(C.mintDeep, 0.08 + hover * 0.025), S.hairline);
  }
}

export function drawCertificationAmbient(args) {
  const { canvas, t = 0, scroll = 0, intensity = CV72_AMBIENT_TOKENS.intensity, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const px = active * (clamp(p.x || 0, -1.3, 1.3) * 26 + clamp(p.dragX || 0, -1.4, 1.4) * 12);
  const py = active * (clamp(p.y || 0, -1.3, 1.3) * 18 + clamp(p.dragY || 0, -1.4, 1.4) * 9);
  const hover = active * (p.hover || 0);
  const pointerX = ((clamp(p.x || 0, -1.3, 1.3) + 1.3) / 2.6) * w;
  const pointerY = ((clamp(p.y || 0, -1.3, 1.3) + 1.3) / 2.6) * h;
  const drift = active * Math.sin(scroll * 0.00045) * 16;

  backdrop(g, w, h, w * 0.72 + px, h * 0.22 + py, Math.max(w, h) * 0.94, intensity * 0.32);
  const lower = g.createRadialGradient(w * 0.22 + px * 0.4, h * 0.88 + py * 0.3, 0, w * 0.22 + px * 0.4, h * 0.88 + py * 0.3, Math.max(w, h) * 0.66);
  lower.addColorStop(0, cv72Rgba(C.emerald, intensity * 0.2));
  lower.addColorStop(1, cv72Rgba(C.obsidian, 0));
  g.fillStyle = lower;
  g.fillRect(0, 0, w, h);

  const size = clamp(Math.min(w, h) * 0.072, 34, 72);
  const stepX = size * 1.5;
  const stepY = size * Math.sqrt(3);
  const cols = Math.ceil(w / stepX) + 3;
  const rows = Math.ceil(h / stepY) + 3;
  for (let row = -1; row < rows; row += 1) {
    const stagger = (row % 2) * stepX * 0.5;
    for (let col = -1; col < cols; col += 1) {
      const depth = (col + row) % 4;
      const x = col * stepX + stagger + px * (0.06 + depth * 0.07) + drift * (0.04 + depth * 0.02);
      const y = row * stepY + py * (0.05 + depth * 0.07) + Math.sin(t * 0.08 + col * 0.4 + row) * 2;
      const d = Math.hypot(x - pointerX, y - pointerY);
      const near = active * Math.max(0, 1 - d / (size * 3.2)) * (0.4 + hover * 0.6);
      hexPath(g, x, y, size * (0.62 + depth * 0.03), Math.PI / 6 + active * t * 0.008 * (depth % 2 ? 1 : -1));
      g.strokeStyle = cv72Rgba(C.mintDeep, intensity * (0.035 + depth * 0.012 + near * 0.18));
      g.lineWidth = S.hairline;
      g.stroke();
      if ((col + row * 3) % 7 === 0) {
        dot(g, [x, y], 1 + near * 1.8, cv72Rgba(C.mint, intensity * (0.12 + near * 0.36)));
      }
      if ((col * 5 + row) % 11 === 0) {
        drawKey(g, x, y, 0.28 + depth * 0.04, active * t * 0.06 + row * 0.3, intensity * (0.16 + near * 0.4));
      }
    }
  }

  const authCenters = [
    [w * 0.2 + px * 0.18, h * 0.28 + py * 0.16, Math.min(w, h) * 0.16],
    [w * 0.78 + px * 0.22, h * 0.62 + py * 0.18, Math.min(w, h) * 0.13],
    [w * 0.52 + px * 0.12, h * 0.88 + py * 0.1, Math.min(w, h) * 0.1],
  ];
  authCenters.forEach(([cx, cy, radius], index) => {
    for (let i = 0; i < 3; i += 1) {
      ring(g, (x, y) => [cx + x, cy + y], radius * (0.5 + i * 0.25), 0, 0, cv72Rgba(C.mint, intensity * (0.09 - i * 0.018)), S.hairline);
    }
    const sweep = active * t * (0.22 + index * 0.07) + clamp(p.x || 0, -1, 1) * 0.8;
    for (let i = 0; i < 16; i += 1) {
      const angle = sweep - i * 0.018;
      const reach = radius * (1 - i * 0.018);
      line(g, [cx, cy], [cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach], cv72Rgba(C.mintBright, intensity * (0.1 - i * 0.004)), S.hairline);
    }
    dot(g, [cx, cy], 1.8 + hover, cv72Rgba(C.mintBright, intensity * 0.5));
  });

  for (let i = 0; i < 54; i += 1) {
    const depth = i % 4;
    const x = rnd(i + 811) * w + px * (0.04 + depth * 0.12);
    const y = ((rnd(i + 933) * (h + 60) + active * t * (5 + depth * 4) + drift * 0.3) % (h + 60)) - 30 + py * (0.03 + depth * 0.08);
    text(g, GLYPHS[(i + Math.floor(t * 1.6)) % GLYPHS.length], x, y, {
      color: depth > 1 ? C.mintDeep : C.mint,
      alpha: intensity * (0.06 + depth * 0.025),
      size: 7 + depth,
    });
  }

  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [pointerX + x, pointerY + y], 10 + (1 - p.pulse) * 88, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.16), S.hairline);
  }
}

export function drawCertificationVault(args) {
  const { canvas, t = 0, sx = 0, sy = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 1.1);
  const cx = w * 0.53 + dx + sx * 8;
  const cy = h * 0.5 + dy + sy * 6;
  const radius = Math.min(w, h) * 0.31;
  const spinA = active * t * 0.18 + clamp(p.x || 0, -1.3, 1.3) * 0.22;
  const spinB = -active * t * 0.12 + clamp(p.y || 0, -1.3, 1.3) * 0.18;
  const pulse = (p.pulse || 0) * active;

  backdrop(g, w, h, cx, cy, Math.max(w, h) * 0.82, 0.28 + hover * 0.05);

  g.save();
  g.translate(cx, cy);
  g.rotate(clamp(p.x || 0, -1.3, 1.3) * 0.035);
  g.scale(1 + hover * 0.025 + pulse * 0.02, 1 + hover * 0.025 + pulse * 0.02);

  hexPath(g, 0, 0, radius * 1.46, Math.PI / 6 + spinA * 0.16);
  g.strokeStyle = cv72Rgba(C.mintDeep, 0.22 + hover * 0.08);
  g.lineWidth = S.hairline;
  g.stroke();

  ring(g, (x, y) => [x, y], radius * 1.28, 0, 0, cv72Rgba(C.mint, 0.16 + hover * 0.08), S.hairline);
  ring(g, (x, y) => [x, y], radius * 1.28, 0, 0, cv72Rgba(C.mint, 0.4 + hover * 0.14), S.hairline, [16, 9, 3, 9], active * t * 7);

  g.save();
  g.rotate(spinA);
  ring(g, (x, y) => [x, y], radius * 1.08, 0, 0, cv72Rgba(C.mint, 0.38 + hover * 0.12), S.fine, [9, 7]);
  [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((angle) => {
    const x = Math.cos(angle) * radius * 1.08;
    const y = Math.sin(angle) * radius * 1.08;
    g.save();
    g.rotate(angle);
    polygon(g, [[x + radius * 0.13, y], [x - radius * 0.02, y - radius * 0.06], [x + radius * 0.02, y], [x - radius * 0.02, y + radius * 0.06]], cv72Rgba(C.mint, 0.62 + hover * 0.18), null);
    g.restore();
  });
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * TAU;
    drawKey(g, Math.cos(angle) * radius * 1.08, Math.sin(angle) * radius * 1.08, 0.38, angle + Math.PI / 2, 0.16 + hover * 0.12);
  }
  g.restore();

  g.save();
  g.rotate(spinB);
  ring(g, (x, y) => [x, y], radius * 0.82, 0, 0, cv72Rgba(C.mint, 0.48 + hover * 0.16), S.fine);
  ring(g, (x, y) => [x, y], radius * 0.82, 0, 0, cv72Rgba(C.mintDeep, 0.32), S.hairline, [2, 21]);
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * TAU;
    line(g, [Math.cos(angle) * radius * 0.82, Math.sin(angle) * radius * 0.82], [Math.cos(angle) * radius * 0.93, Math.sin(angle) * radius * 0.93], cv72Rgba(C.mint, 0.42 + hover * 0.12), S.hairline);
  }
  g.restore();

  const core = g.createRadialGradient(0, 0, 0, 0, 0, radius * 0.62);
  core.addColorStop(0, cv72Rgba(C.mintBright, 0.42 + hover * 0.2 + pulse * 0.18));
  core.addColorStop(0.46, cv72Rgba(C.mintDeep, 0.22 + hover * 0.08));
  core.addColorStop(1, cv72Rgba(C.emerald, 0));
  g.fillStyle = core;
  g.fillRect(-radius * 0.7, -radius * 0.7, radius * 1.4, radius * 1.4);

  drawVaultShield(g, radius, hover, active, t, pulse);

  for (let i = 0; i < 4; i += 1) {
    const angle = spinA * 1.4 + i * (Math.PI / 2);
    drawRadialText(g, SIGNATURES[(i + Math.floor(active * t * 0.4)) % SIGNATURES.length], radius * 1.44, angle, 0.4 + hover * 0.16);
  }

  for (let i = 0; i < 3; i += 1) {
    const progress = (active * t * (0.16 + i * 0.035) + i * 0.32) % 1;
    ring(g, (x, y) => [x, y], radius * (0.86 + progress * 0.62), 0, 0, cv72Rgba(C.mintBright, (1 - progress) * (0.14 + hover * 0.08)), S.hairline);
  }

  text(g, 'ENCRYPTED CREDENTIAL', 0, radius * 1.66, { color: C.mintDeep, alpha: 0.66 + hover * 0.1, size: 8, align: 'center' });
  text(g, 'SIMULATED VERIFICATION LAYER', 0, -radius * 1.62, { color: C.steel, alpha: 0.5, size: 7, align: 'center' });

  if (pulse > 0.01) {
    ring(g, (x, y) => [x, y], radius * 0.9 + (1 - pulse) * radius * 0.7, 0, 0, cv72Rgba(C.mintBright, pulse * 0.24), S.hairline);
  }
  g.restore();
}

export function drawCertificationSeal(args) {
  const { canvas, t = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.65);
  const pad = Math.max(16, w * 0.06);
  const cx = w * 0.52 + dx;
  const cy = h * 0.5 + dy;
  const radius = Math.min(w, h) * 0.28;

  backdrop(g, w, h, cx, cy, Math.max(w, h) * 0.68, 0.22 + hover * 0.04);
  text(g, 'MATCHED SOURCE RECORD', pad + dx, pad + dy, { color: C.mint, alpha: 0.7, size: 8 });
  text(g, 'NO MIXED FIELDS', w - pad + dx, pad + dy, { color: C.steel, alpha: 0.6, size: 8, align: 'right' });

  g.save();
  g.translate(cx, cy);
  ring(g, (x, y) => [x, y], radius * 1.18, 0, 0, cv72Rgba(C.mint, 0.22 + hover * 0.08), S.hairline, [8, 6], active * t * 6);
  ring(g, (x, y) => [x, y], radius * 0.9, 0, 0, cv72Rgba(C.mintDeep, 0.4 + hover * 0.1), S.fine);
  drawVaultShield(g, radius, hover, active, t, (p.pulse || 0) * active);
  drawKey(g, -radius * 1.2, radius * 0.82, 0.6, -0.4 + active * t * 0.08, 0.32 + hover * 0.14);
  drawKey(g, radius * 1.06, -radius * 0.78, 0.52, 2.4 - active * t * 0.06, 0.26 + hover * 0.14);
  g.restore();

  for (let i = 0; i < 6; i += 1) {
    const y = h * 0.28 + i * (h * 0.085);
    const width = w * (0.2 + rnd(i + 71) * 0.16);
    const x = (i % 2 ? w * 0.08 : w * 0.62) + dx * (i % 2 ? 0.4 : -0.4);
    line(g, [x, y + dy * 0.4], [x + width, y + dy * 0.4], cv72Rgba(C.mintDeep, 0.14 + hover * 0.06), S.hairline);
    text(g, SIGNATURES[i], x, y - 5 + dy * 0.4, { color: C.mint, alpha: 0.34 + hover * 0.12, size: 7 });
  }

  const scanY = ((active * t * 42 + (clamp(p.y || 0, -1, 1) + 1) * h * 0.32) % (h + 40)) - 20;
  line(g, [pad, scanY], [w - pad, scanY], cv72Rgba(C.mintBright, 0.12 + hover * 0.12), S.hairline);
  text(g, 'LOCAL IMAGE · EXISTING LINK', pad + dx, h - pad + dy, { color: C.steel, alpha: 0.6, size: 8 });
}

export function drawCertificationLedger(args) {
  const { canvas, t = 0, count = 0, hover = 0, paused = false } = args;
  const q = prepareCanvas(canvas, 1.5);
  if (!q) return;
  const [g, w, h] = q;
  const p = getPointer(args);
  const active = paused ? 0 : 1;
  const [dx, dy] = offsets(args, 0.6);
  const pad = Math.max(14, w * 0.05);
  const rows = clamp(count || 8, 1, 16);
  const rowH = (h - pad * 2 - 34) / rows;

  backdrop(g, w, h, w * 0.52 + dx, h * 0.5 + dy, Math.max(w, h) * 0.72, 0.2 + hover * 0.04);
  text(g, 'SOURCE LEDGER / CERTIFICATIONS', pad + dx, pad + 14 + dy, { color: C.mint, alpha: 0.7, size: 8 });
  text(g, `${rows} RECORDS`, w - pad + dx, pad + 14 + dy, { color: C.steel, alpha: 0.6, size: 8, align: 'right' });

  const pointerX = ((clamp(p.x || 0, -1.3, 1.3) + 1.3) / 2.6) * w;
  const pointerY = ((clamp(p.y || 0, -1.3, 1.3) + 1.3) / 2.6) * h;

  for (let i = 0; i < rows; i += 1) {
    const y = pad + 30 + i * rowH + dy * (0.3 + (i % 4) * 0.12);
    const near = active * Math.max(0, 1 - Math.abs(y - pointerY) / (rowH * 2.4)) * (0.5 + hover * 0.5);
    const barW = w * (0.44 + rnd(i + 219) * 0.3);
    line(g, [pad + dx, y], [pad + dx + barW, y], cv72Rgba(C.mintDeep, 0.12 + near * 0.26), rowH * 0.16);
    line(g, [pad + dx, y], [pad + dx + barW * (0.4 + ((active * t * 0.08 + i * 0.21) % 0.58)), y], cv72Rgba(C.mint, 0.22 + near * 0.3), Math.max(1, rowH * 0.16));
    text(g, SIGNATURES[i % SIGNATURES.length], pad + dx + w * 0.04, y - rowH * 0.2, { color: C.mint, alpha: 0.38 + near * 0.24, size: 7 });
    drawKey(g, w - pad * 1.8 + dx, y - rowH * 0.16, 0.42 + near * 0.12, active * t * 0.05 + i, 0.24 + near * 0.3);
  }

  ring(g, (x, y) => [pointerX + x, pointerY + y], 12 + hover * 8, 0, 0, cv72Rgba(C.mintBright, 0.18 + hover * 0.16), S.hairline);
  if ((p.pulse || 0) > 0.01 && active) {
    ring(g, (x, y) => [pointerX + x, pointerY + y], 12 + (1 - p.pulse) * 74, 0, 0, cv72Rgba(C.mintBright, p.pulse * 0.2), S.hairline);
  }
}
