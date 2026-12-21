import { useEffect, useRef } from 'react';
import { useCyberPointer } from '../../hooks/useCyberPointer';
import { drawIdentityAmbient } from './aboutCanvas';

export default function IdentityAmbient({ reducedMotion = false }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const tRef = useRef(0);
  const lastRef = useRef(0);
  const pointer = useCyberPointer({ id: 'about-ambient', targetRef: canvasRef, enabled: !reducedMotion, drag: false, smoothing: 7, returnRate: 1.2 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const render = (now = 0) => {
      rafRef.current = 0;
      const last = lastRef.current || now;
      const dt = Math.min(48, now - last);
      lastRef.current = now;
      if (!reducedMotion) tRef.current += dt * 0.001;
      const p = pointer.sample(dt * 0.001);
      drawIdentityAmbient({ canvas, t: tRef.current, pointer: p, scroll: window.scrollY || 0, paused: reducedMotion });
      if (!reducedMotion && !document.hidden) rafRef.current = window.requestAnimationFrame(render);
    };
    const start = () => { if (reducedMotion || rafRef.current || document.hidden) return; lastRef.current = performance.now(); rafRef.current = window.requestAnimationFrame(render); };
    const stop = () => { if (!rafRef.current) return; window.cancelAnimationFrame(rafRef.current); rafRef.current = 0; lastRef.current = 0; };
    const onVisibility = () => { if (document.hidden) stop(); else start(); };
    const onResize = () => { if (reducedMotion) render(performance.now()); else render(performance.now()); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    if (reducedMotion) render(performance.now()); else start();
    return () => { stop(); document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('resize', onResize); };
  }, [pointer, reducedMotion]);

  return <canvas ref={canvasRef} className="cv-page-ambient" aria-hidden="true" />;
}
