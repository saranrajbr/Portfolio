import { useEffect, useRef } from 'react';
import { CV72_AMBIENT_TOKENS, CV72_ANIMATION_MOTION } from '../../config/animationStyle';
import { useCyberPointer } from '../../hooks/useCyberPointer';
import { drawAmbient } from './cv72Canvas';

export default function AmbientBackground({ reducedMotion = false }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const tRef = useRef(0);
  const lastRef = useRef(0);
  const pointer = useCyberPointer({
    id: 'ambient',
    targetRef: canvasRef,
    enabled: !reducedMotion,
    drag: false,
    sensitivity: 0.72,
    smoothing: 7,
    returnRate: 1.2,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const render = (now = 0) => {
      rafRef.current = 0;
      const last = lastRef.current || now;
      const dt = Math.min(48, now - last);
      lastRef.current = now;
      if (!reducedMotion) tRef.current += dt * 0.001 * CV72_ANIMATION_MOTION.timeScale;
      const p = pointer.sample(dt * 0.001);
      drawAmbient({
        canvas,
        t: tRef.current,
        intensity: CV72_AMBIENT_TOKENS.intensity,
        paused: reducedMotion,
        sx: 0,
        sy: 0,
        pointer: p,
        scroll: window.scrollY || 0,
      });
      if (!reducedMotion && !document.hidden) rafRef.current = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (reducedMotion || rafRef.current || document.hidden) return;
      lastRef.current = performance.now();
      rafRef.current = window.requestAnimationFrame(render);
    };

    const stop = () => {
      if (!rafRef.current) return;
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      lastRef.current = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onResize = () => {
      if (reducedMotion) render(performance.now());
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    if (reducedMotion) render(performance.now());
    else start();

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [pointer, reducedMotion]);

  return <canvas ref={canvasRef} className="ambient" aria-label="Continuous ambient cybersecurity background" />;
}
