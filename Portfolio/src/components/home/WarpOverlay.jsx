import { useEffect, useRef } from 'react';
import { prepareCanvas } from './cv72Canvas';
import { CV72_ANIMATION_COLORS as COLOR, cv72Rgba } from '../../config/animationStyle';
import { TRANSITION_EFFECTS } from '../../config/motion';

const TAU = 6.28318530718;
const rnd = (index) => Math.sin(index * 127.1 + 31.7) * 0.5 + 0.5;

function drawBackdrop(g, w, h, p) {
  g.fillStyle = COLOR.obsidian;
  g.fillRect(0, 0, w, h);
  const center = g.createRadialGradient(w * 0.5, h * 0.48, 0, w * 0.5, h * 0.48, Math.max(w, h) * 0.78);
  center.addColorStop(0, cv72Rgba(COLOR.emerald, 0.38 + p * 0.16));
  center.addColorStop(0.46, cv72Rgba(COLOR.emerald, 0.12));
  center.addColorStop(1, cv72Rgba(COLOR.obsidian, 0));
  g.fillStyle = center;
  g.fillRect(0, 0, w, h);
}

function drawNetworkWarp(g, w, h, p) {
  const X = w * 0.5;
  const Y = h * 0.48;
  const max = Math.max(w, h);
  const travel = p * 3.1;

  for (let k = 0; k < 34; k += 1) {
    const z = (k / 34 + travel) % 1;
    const radius = Math.pow(z, 2.35) * max * 1.15;
    const alpha = 0.05 + z * 0.42;
    const rotation = p * 1.35 + k * 0.14;
    g.beginPath();
    for (let j = 0; j <= 12; j += 1) {
      const angle = (j / 12) * TAU + rotation;
      const x = X + Math.cos(angle) * radius;
      const y = Y + Math.sin(angle) * radius * 0.82;
      if (j) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.strokeStyle = cv72Rgba(k % 5 === 0 ? COLOR.mintBright : COLOR.mint, alpha);
    g.lineWidth = 0.8 + z * 2.6;
    g.stroke();
    g.beginPath();
    for (let j = 0; j <= 12; j += 1) {
      const angle = (j / 12) * TAU - rotation * 0.6;
      const x = X + Math.cos(angle) * radius * 0.94;
      const y = Y + Math.sin(angle) * radius * 0.78;
      if (j) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.strokeStyle = cv72Rgba(COLOR.mintDeep, alpha * 0.5);
    g.lineWidth = 0.6 + z;
    g.stroke();
  }

  for (let i = 0; i < 220; i += 1) {
    const angle = rnd(i) * TAU + p * 0.42;
    const z = (rnd(i + 300) + p * 2.6) % 1;
    const radius = Math.pow(z, 3) * max;
    const length = 18 + z * 150;
    const x1 = X + Math.cos(angle) * radius;
    const y1 = Y + Math.sin(angle) * radius * 0.82;
    const x2 = X + Math.cos(angle) * (radius + length);
    const y2 = Y + Math.sin(angle) * (radius + length) * 0.82;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.strokeStyle = cv72Rgba(i % 7 === 0 ? COLOR.mintBright : COLOR.mint, z * 0.62);
    g.lineWidth = z * 1.6;
    g.stroke();
  }

  const nodes = Array.from({ length: 18 }, (_, i) => [
    rnd(i + 700) * w + Math.sin(p * TAU + i) * 12,
    rnd(i + 900) * h + Math.cos(p * TAU * 0.7 + i) * 12,
  ]);
  nodes.forEach((from, i) => {
    for (let j = i + 1; j < nodes.length; j += 1) {
      if ((i * 3 + j * 7) % 9 !== 0) continue;
      const to = nodes[j];
      g.beginPath();
      g.moveTo(from[0], from[1]);
      g.lineTo(to[0], to[1]);
      g.strokeStyle = cv72Rgba(COLOR.mint, 0.08 + rnd(i + j) * 0.12);
      g.lineWidth = 0.7;
      g.stroke();
      const u = (p * 2.4 + i * 0.13 + j * 0.07) % 1;
      const packetX = from[0] + (to[0] - from[0]) * u;
      const packetY = from[1] + (to[1] - from[1]) * u;
      g.beginPath();
      g.arc(packetX, packetY, 1.2 + u * 1.8, 0, TAU);
      g.fillStyle = cv72Rgba(COLOR.mintBright, 0.24 + u * 0.52);
      g.fill();
    }
  });

  const core = g.createRadialGradient(X, Y, 0, X, Y, max * 0.18);
  core.addColorStop(0, cv72Rgba(COLOR.mintBright, 0.5 + Math.sin(p * Math.PI) * 0.36));
  core.addColorStop(0.4, cv72Rgba(COLOR.mint, 0.2));
  core.addColorStop(1, cv72Rgba(COLOR.emerald, 0));
  g.fillStyle = core;
  g.fillRect(X - max * 0.18, Y - max * 0.18, max * 0.36, max * 0.36);
}

function drawDecrypt(g, w, h, p) {
  const glyphs = '01AF3C7D9E';
  const columns = Math.max(12, Math.floor(w / 14));
  const rows = Math.max(12, Math.ceil(h / 18));
  g.font = '12px monospace';
  g.textBaseline = 'top';
  for (let column = 0; column < columns; column += 1) {
    const offset = ((rnd(column) * h + p * h * 2.8) % (h + 80)) - 40;
    for (let row = 0; row < rows; row += 1) {
      const y = (offset - row * 18 + h * 2) % h;
      if (y < -18 || y > h + 18) continue;
      const glyphIndex = Math.floor(rnd(column * 19 + row * 7 + Math.floor(p * 42)) * glyphs.length) % glyphs.length;
      const alpha = (1 - row / rows) * (0.18 + rnd(column + row) * 0.42);
      g.fillStyle = cv72Rgba(row === 0 ? COLOR.mintBright : COLOR.mint, alpha);
      g.fillText(glyphs[glyphIndex], column * 14, y);
    }
  }

  const scanY = p * h;
  const band = g.createLinearGradient(0, scanY - 80, 0, scanY + 24);
  band.addColorStop(0, cv72Rgba(COLOR.mint, 0));
  band.addColorStop(0.72, cv72Rgba(COLOR.mint, 0.06));
  band.addColorStop(1, cv72Rgba(COLOR.mintBright, 0.24));
  g.fillStyle = band;
  g.fillRect(0, scanY - 80, w, 104);
  g.fillStyle = cv72Rgba(COLOR.mintBright, 0.62);
  g.fillRect(0, scanY, w, 2);

  for (let i = 0; i < 9; i += 1) {
    const y = rnd(i + 1200) * h;
    const x = rnd(i + 1400) * w * 0.7;
    let text = '';
    for (let j = 0; j < 14; j += 1) {
      text += glyphs[Math.floor(rnd(i * 31 + j + Math.floor(p * 34)) * glyphs.length) % glyphs.length];
    }
    g.fillStyle = cv72Rgba(COLOR.mint, 0.08 + rnd(i + 1700) * 0.16);
    g.fillText(`0x${text}`, x, y);
  }
  g.textBaseline = 'alphabetic';
}

function drawFracture(g, w, h, p) {
  const X = w * 0.5;
  const Y = h * 0.48;
  const spread = Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
  const max = Math.max(w, h);
  for (let i = 0; i < 130; i += 1) {
    const baseX = rnd(i) * w;
    const baseY = rnd(i + 500) * h;
    const angle = Math.atan2(baseY - Y, baseX - X) + Math.sin(p * Math.PI * 2 + i) * 0.18;
    const distance = spread * (60 + rnd(i + 900) * max * 0.42);
    const x = baseX + Math.cos(angle) * distance;
    const y = baseY + Math.sin(angle) * distance;
    const size = 10 + rnd(i + 1100) * (36 + max * 0.045);
    const rotation = angle + p * (i % 2 ? -4.2 : 4.2);
    g.save();
    g.translate(x, y);
    g.rotate(rotation);
    g.beginPath();
    g.moveTo(0, -size);
    g.lineTo(size * 0.86, size * 0.72);
    g.lineTo(-size * 0.72, size * 0.46);
    g.closePath();
    g.fillStyle = cv72Rgba(i % 4 === 0 ? COLOR.emerald : COLOR.mintDeep, 0.1 + rnd(i + 1300) * 0.28);
    g.fill();
    g.strokeStyle = cv72Rgba(i % 5 === 0 ? COLOR.mintBright : COLOR.mint, 0.14 + spread * 0.34);
    g.lineWidth = 0.7 + rnd(i + 1500) * 1.4;
    g.stroke();
    g.restore();
  }

  const lines = 26;
  for (let i = 0; i < lines; i += 1) {
    const angle = (i / lines) * TAU + p * 0.8;
    const inner = 18 + spread * 30;
    const outer = max * (0.2 + spread * 0.42 + rnd(i + 1900) * 0.16);
    g.beginPath();
    g.moveTo(X + Math.cos(angle) * inner, Y + Math.sin(angle) * inner);
    g.lineTo(X + Math.cos(angle) * outer, Y + Math.sin(angle) * outer);
    g.strokeStyle = cv72Rgba(COLOR.mint, 0.06 + spread * 0.2);
    g.lineWidth = 0.7;
    g.stroke();
  }

  const coreRadius = 26 + (1 - spread) * max * 0.08;
  const core = g.createRadialGradient(X, Y, 0, X, Y, coreRadius);
  core.addColorStop(0, cv72Rgba(COLOR.mintBright, 0.62));
  core.addColorStop(0.5, cv72Rgba(COLOR.mint, 0.24));
  core.addColorStop(1, cv72Rgba(COLOR.emerald, 0));
  g.fillStyle = core;
  g.beginPath();
  g.arc(X, Y, coreRadius, 0, TAU);
  g.fill();
}

export default function WarpOverlay({ state, effect = 'network-warp' }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const effectIndex = effect === 'decrypt' ? 1 : effect === 'digital-fracture' ? 2 : 0;
  const effectLabel = TRANSITION_EFFECTS.find((item) => item.id === effect)?.label || 'Network Warp';

  useEffect(() => {
    if (!state.active) return undefined;
    const render = (now) => {
      const canvas = canvasRef.current;
      const prepared = canvas ? prepareCanvas(canvas, 1.5) : null;
      if (prepared) {
        const [g, w, h] = prepared;
        const p = Math.max(0, Math.min(1, (now - state.startedAt) / state.duration));
        drawBackdrop(g, w, h, p);
        if (effectIndex === 0) drawNetworkWarp(g, w, h, p);
        else if (effectIndex === 1) drawDecrypt(g, w, h, p);
        else drawFracture(g, w, h, p);
      }
      rafRef.current = window.requestAnimationFrame(render);
    };
    rafRef.current = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafRef.current);
  }, [state.active, state.startedAt, state.duration, effectIndex]);

  if (!state.active) return null;

  return (
    <div className="cv-route-overlay" data-phase={state.phase} data-effect={effect} aria-hidden="true">
      <canvas ref={canvasRef} className="cv-route-overlay__canvas" />
      <div className="cv-route-overlay__scanlines" />
      <div className="cv-route-overlay__content">
        <div className="cv-route-overlay__eyebrow">SECURE ROUTE / {effectLabel.toUpperCase()}</div>
        <strong className="cv-route-overlay__title">{state.destination}</strong>
        <div className="cv-route-overlay__progress"><i /></div>
        <span className="cv-route-overlay__status">DECRYPTING DESTINATION...</span>
      </div>
      <div className="cv-route-overlay__meta"><span>SR / SECURE ROUTING</span><span>•••</span></div>
    </div>
  );
}
