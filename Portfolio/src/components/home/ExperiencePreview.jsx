import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal';

export default function ExperiencePreview() {
  const [ref, visible] = useReveal();
  const artRef = useRef(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let tx = 0; let ty = 0; let x = 0; let y = 0; let hover = 0; let th = 0; let a = 0;
    const onMove = (event) => {
      const rect = art.getBoundingClientRect();
      tx = Math.max(-1.2, Math.min(1.2, ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1));
      ty = Math.max(-1.2, Math.min(1.2, ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1));
      th = event.clientX >= rect.left - 40 && event.clientX <= rect.right + 40 && event.clientY >= rect.top - 40 && event.clientY <= rect.bottom + 40 ? 1 : 0;
    };
    const onLeave = () => { tx = 0; ty = 0; th = 0; };
    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const k = 1 - Math.exp(-0.016 * 8);
      x += (tx - x) * k; y += (ty - y) * k; hover += (th - hover) * k;
      if (!reduced) a += 0.008 + hover * 0.012;
      art.style.transform = `perspective(900px) translate3d(${(x * 16).toFixed(2)}px, ${(y * 12).toFixed(2)}px, 0) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
      const sweep = art.querySelector('[data-sweep]');
      const pulse = art.querySelector('[data-pulse]');
      if (sweep) sweep.setAttribute('transform', `rotate(${(a * 57.2958).toFixed(2)} 90 90)`);
      if (pulse) pulse.setAttribute('r', String(26 + (Math.sin(a * 2) * 4 + hover * 8)));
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
      art.style.transform = '';
    };
  }, []);

  return (
    <section className={`reveal ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="micro">04 / EXPERIENCE</div>
      <div className="heading">
        <h2>Learning<br /><span className="metal">by doing.</span></h2>
        <Link className="more" to="/experience">My journey ↗</Link>
      </div>
      <div className="panel glass" style={{ overflow: 'hidden' }}>
        <div className="watermark">2026</div>
        <div className="experience-layout">
          <div>
            <span className="tag">TRYHACKME</span>
            <h3>TryHackMe</h3>
            <p>Hands-on cybersecurity labs and learning profile.</p>
            <a className="more" href="https://tryhackme.com/p/saranrajbr" target="_blank" rel="noopener noreferrer">View profile ↗</a>
          </div>
          <div className="experience-art" aria-hidden="true">
            <svg ref={artRef} viewBox="0 0 180 180" className="experience-radar">
              <defs>
                <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#b4e9ca" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#b4e9ca" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="90" r="72" fill="url(#radarGlow)" stroke="#b4e9ca22" />
              <circle cx="90" cy="90" r="54" fill="none" stroke="#b4e9ca33" strokeWidth="1" />
              <circle cx="90" cy="90" r="36" fill="none" stroke="#b4e9ca33" strokeWidth="1" />
              <circle cx="90" cy="90" r="18" fill="none" stroke="#b4e9ca33" strokeWidth="1" />
              <path d="M90 18 V162 M18 90 H162" stroke="#b4e9ca22" />
              <path d="M39 39 L141 141 M141 39 L39 141" stroke="#b4e9ca14" />
              <circle data-pulse cx="90" cy="90" r="28" fill="none" stroke="#b4e9ca55" strokeWidth="1" />
              <g data-sweep>
                <path d="M90 90 L90 18 A72 72 0 0 1 148 52 Z" fill="#b4e9ca22" />
                <line x1="90" y1="90" x2="90" y2="18" stroke="#b4e9cab0" strokeWidth="1.5" />
              </g>
              <circle cx="126" cy="64" r="3" fill="#b4e9ca" />
              <circle cx="58" cy="118" r="2.5" fill="#96b6a3" />
              <circle cx="112" cy="126" r="2" fill="#b4e9ca88" />
              <text x="90" y="168" textAnchor="middle" fill="#96b6a3" fontSize="7" fontFamily="monospace" letterSpacing="2">SOC / THREAT MONITOR</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}