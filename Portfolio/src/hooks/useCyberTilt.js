import { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function useCyberTilt({ maxRotate = 12, maxShift = 16, smoothing = 8, scale = 1.015 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let hover = 0;
    let th = 0;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      tx = clamp(((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1.2, 1.2);
      ty = clamp(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1, -1.2, 1.2);
      th = event.clientX >= rect.left - 20 && event.clientX <= rect.right + 20 && event.clientY >= rect.top - 20 && event.clientY <= rect.bottom + 20 ? 1 : 0;
    };
    const onLeave = () => { tx = 0; ty = 0; th = 0; };

    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const k = 1 - Math.exp(-0.016 * smoothing);
      x += (tx - x) * k;
      y += (ty - y) * k;
      hover += (th - hover) * k;
      const rx = (-y * maxRotate).toFixed(2);
      const ry = (x * maxRotate).toFixed(2);
      const mx = (x * maxShift).toFixed(2);
      const my = (y * maxShift).toFixed(2);
      const s = (1 + hover * (scale - 1)).toFixed(4);
      el.style.transform = `perspective(900px) translate3d(${mx}px, ${my}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      el.style.transform = '';
    };
  }, [maxRotate, maxShift, scale, smoothing]);

  return ref;
}
