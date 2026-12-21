import { useEffect, useRef } from 'react';
import { CV72_ANIMATION_MOTION } from '../../config/animationStyle';
import { useCyberPointer } from '../../hooks/useCyberPointer';

export default function DedicatedSceneCanvas({
  id,
  draw,
  className = '',
  reducedMotion = false,
  drag = true,
  sensitivity = 1.35,
  smoothing = 8,
  returnRate = 2.6,
  sxScale = 1.4,
  syScale = 1.4,
  observe = true,
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const timeRef = useRef(0);
  const lastRef = useRef(0);
  const visibleRef = useRef(true);
  const drawRef = useRef(draw);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  const pointer = useCyberPointer({
    id,
    targetRef: hostRef,
    enabled: !reducedMotion,
    drag,
    sensitivity,
    smoothing,
    returnRate,
  });

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const render = (now = 0) => {
      rafRef.current = 0;
      const last = lastRef.current || now;
      const dt = Math.min(48, now - last);
      lastRef.current = now;
      if (!reducedMotion) timeRef.current += dt * 0.001 * CV72_ANIMATION_MOTION.timeScale;
      const p = pointer.sample(dt * 0.001);
      drawRef.current?.({
        canvas,
        t: timeRef.current,
        p,
        sx: p.x * sxScale,
        sy: p.y * syScale,
        hover: p.hover,
        pulse: p.pulse,
        paused: reducedMotion,
        scroll: window.scrollY || 0,
        dt,
      });
      if (!reducedMotion && !document.hidden && visibleRef.current) {
        rafRef.current = window.requestAnimationFrame(render);
      }
    };

    const start = () => {
      if (reducedMotion || rafRef.current || document.hidden || !visibleRef.current) return;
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
    if (observe && host && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver((entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
        if (visibleRef.current) start();
        else stop();
      }, { threshold: 0.01 });
      observer.observe(host);
    }

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    if (reducedMotion) render(performance.now());
    else start();

    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [pointer, reducedMotion, sxScale, syScale, observe]);

  return (
    <div ref={hostRef} className={`cv-dedicated-scene ${className}`.trim()} data-cv-scene-id={id}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
