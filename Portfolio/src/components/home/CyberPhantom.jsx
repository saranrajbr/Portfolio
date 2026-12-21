import { useEffect, useRef } from 'react';
import { CV72_ANIMATION_MOTION } from '../../config/animationStyle';
import { useCyberPointer } from '../../hooks/useCyberPointer';
import { drawScene } from './cv72Canvas';

export default function CyberPhantom({ reducedMotion = false, className = 'phantom-host' }) {
  const canvasRef = useRef(null);
  const hostRef = useRef(null);
  const rafRef = useRef(0);
  const tRef = useRef(0);
  const lastRef = useRef(0);
  const visibleRef = useRef(true);
  const pointer = useCyberPointer({
    id: 'phantom',
    targetRef: hostRef,
    enabled: !reducedMotion,
    drag: true,
    sensitivity: 1.35,
    smoothing: 8,
    returnRate: 2.6,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return undefined;

    const render = (now = 0) => {
      rafRef.current = 0;
      const last = lastRef.current || now;
      const dt = Math.min(48, now - last);
      lastRef.current = now;
      if (!reducedMotion) tRef.current += dt * 0.001 * CV72_ANIMATION_MOTION.timeScale;
      const p = pointer.sample(dt * 0.001);
      drawScene({
        canvas,
        t: tRef.current,
        sx: p.x * 1.4,
        sy: p.y * 1.4,
        scene: 0,
        hover: p.hover,
        pulse: p.pulse,
        layout: { centerX: 0.56, centerY: 0.5, radiusX: 0.38, radiusY: 0.36 },
      });
      if (!reducedMotion && visibleRef.current && !document.hidden) rafRef.current = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (reducedMotion || rafRef.current || !visibleRef.current || document.hidden) return;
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

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (visibleRef.current) start();
        else stop();
      }, { threshold: 0.02 });
      observer.observe(host);
    }

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    if (reducedMotion) render(performance.now());
    else start();

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      if (observer) observer.disconnect();
    };
  }, [pointer, reducedMotion]);

  return <div ref={hostRef} className={className}><canvas ref={canvasRef} className="phantom" aria-label="Cyber Phantom animation" /></div>;
}
