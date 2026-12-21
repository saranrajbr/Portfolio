import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal';

export default function AboutPreview() {
  const [ref, visible] = useReveal();
  const artRef = useRef(null);
  const scanRef = useRef(null);

  useEffect(() => {
    const art = artRef.current;
    const scan = scanRef.current;
    if (!art || !scan) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let hover = 0;
    let th = 0;
    let pulse = 0;

    const onMove = (event) => {
      const rect = art.getBoundingClientRect();
      tx = Math.max(-1.2, Math.min(1.2, ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1));
      ty = Math.max(-1.2, Math.min(1.2, ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1));
      th = event.clientX >= rect.left - 30 && event.clientX <= rect.right + 30 && event.clientY >= rect.top - 30 && event.clientY <= rect.bottom + 30 ? 1 : 0;
    };
    const onDown = (event) => {
      const rect = art.getBoundingClientRect();
      if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) pulse = 1;
    };
    const onLeave = () => { tx = 0; ty = 0; th = 0; };

    const tick = (now) => {
      raf = window.requestAnimationFrame(tick);
      const k = 1 - Math.exp(-0.016 * 8);
      x += (tx - x) * k;
      y += (ty - y) * k;
      hover += (th - hover) * k;
      pulse *= 0.92;
      const rx = (-y * 14).toFixed(2);
      const ry = (x * 18).toFixed(2);
      const mx = (x * 18).toFixed(2);
      const my = (y * 14).toFixed(2);
      art.style.transform = `perspective(900px) translate3d(${mx}px, ${my}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${(1 + hover * 0.02).toFixed(3)})`;
      const base = reduced ? 80 : 80 + Math.sin(now * 0.0022) * 56;
      const scanY = Math.max(18, Math.min(142, base + y * 42 - pulse * 28));
      scan.setAttribute('y', scanY.toFixed(2));
      scan.style.opacity = String(0.55 + hover * 0.35 + pulse * 0.4);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      art.style.transform = '';
    };
  }, []);

  return (
    <section className={`reveal ${visible ? 'visible' : ''}`} id="c72about" ref={ref}>
      <div className="micro">01 / IDENTITY</div>
      <div className="heading">
        <h2>Behind the <span className="metal">code.</span></h2>
        <Link className="more" to="/about">Full profile ↗</Link>
      </div>
      <div className="overview">
        <div className="glass panel">
          <span className="tag">WHOAMI</span>
          <h3>Saran Raj B R</h3>
          <p>Cybersecurity student focused on network security, web security, and penetration testing, building hands-on experience through labs, projects, and independent learning.</p>
          <div className="micro" style={{ marginTop: 18 }}>LOYOLA INSTITUTE OF TECHNOLOGY &amp; SCIENCE</div>
          <p style={{ marginTop: 8, maxWidth: 520 }}>B.E. Computer Science and Engineering (Cyber Security) · 2024 — 2028.</p>
        </div>
        <div className="glass art" aria-hidden="true">
          <svg ref={artRef} viewBox="0 0 160 160" className="fingerprint-svg">
            <defs>
              <filter id="cv72scanGlow"><feGaussianBlur stdDeviation="2.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <g fill="none" stroke="#b4e9ca88" strokeWidth="1.5">
              <path d="M20 110C-10 20 145 -10 140 100M30 126C0 30 130 8 130 100M40 139C15 47 117 20 118 110M50 145C24 60 107 33 107 120M63 145C36 75 95 46 94 127M76 138C48 87 82 65 82 130" strokeLinecap="round" />
              <path d="M8 35V8H35M125 8H152V35M8 125V152H35M125 152H152V125" opacity=".6" />
            </g>
            <rect ref={scanRef} x="8" y="45" width="144" height="2.5" fill="#b4e9ca" filter="url(#cv72scanGlow)" />
            <circle cx="80" cy="88" r="34" fill="none" stroke="#b4e9ca22" strokeWidth="1" />
            <circle cx="80" cy="88" r="24" fill="none" stroke="#b4e9ca18" strokeWidth="1" strokeDasharray="4 5" />
          </svg>
        </div>
      </div>
    </section>
  );
}