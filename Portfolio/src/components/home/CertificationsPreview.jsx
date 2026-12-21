import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { certifications } from '../../data/certifications';
import { experience } from '../../data/experience';
import { useReveal } from '../../hooks/useReveal';

export default function CertificationsPreview({ reducedMotion = false }) {
  const [ref, visible] = useReveal();
  const artRef = useRef(null);
  const spinRef = useRef({ a: 0, b: 0 });
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, hover: 0, th: 0, pulse: 0 });
  const featured = certifications.find((cert) => cert.id === 10) || certifications[certifications.length - 1];

  useEffect(() => {
    const art = artRef.current;
    if (!art) return undefined;
    let raf = 0;
    const onMove = (event) => {
      const rect = art.getBoundingClientRect();
      pointerRef.current.tx = Math.max(-1.2, Math.min(1.2, ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1));
      pointerRef.current.ty = Math.max(-1.2, Math.min(1.2, ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1));
      pointerRef.current.th = event.clientX >= rect.left - 40 && event.clientX <= rect.right + 40 && event.clientY >= rect.top - 40 && event.clientY <= rect.bottom + 40 ? 1 : 0;
    };
    const onDown = (event) => {
      const rect = art.getBoundingClientRect();
      if (event.clientX >= rect.left - 20 && event.clientX <= rect.right + 20 && event.clientY >= rect.top - 20 && event.clientY <= rect.bottom + 20) pointerRef.current.pulse = 1;
    };
    const onLeave = () => { pointerRef.current.tx = 0; pointerRef.current.ty = 0; pointerRef.current.th = 0; };
    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const p = pointerRef.current;
      const k = 1 - Math.exp(-0.016 * 8);
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
      p.hover += (p.th - p.hover) * k;
      p.pulse *= 0.93;
      if (!reducedMotion) {
        spinRef.current.a += 0.0045 + p.hover * 0.01;
        spinRef.current.b -= 0.003 + p.hover * 0.008;
      }
      const rx = (-p.y * 16).toFixed(2);
      const ry = (p.x * 22).toFixed(2);
      art.style.transform = `perspective(900px) translate3d(${(p.x * 18).toFixed(2)}px, ${(p.y * 12).toFixed(2)}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${(1 + p.hover * 0.03 + p.pulse * 0.03).toFixed(3)})`;
      const outer = art.querySelector('[data-ring="outer"]');
      const inner = art.querySelector('[data-ring="inner"]');
      const core = art.querySelector('[data-core="1"]');
      if (outer) outer.setAttribute('transform', `rotate(${(spinRef.current.a * 57.2958).toFixed(2)} 100 100)`);
      if (inner) inner.setAttribute('transform', `rotate(${(spinRef.current.b * 57.2958).toFixed(2)} 100 100)`);
      if (core) core.style.filter = `drop-shadow(0 0 ${8 + p.hover * 16 + p.pulse * 18}px rgba(180,233,202,${0.35 + p.hover * 0.35}))`;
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
  }, [reducedMotion]);

  return (
    <section className={`reveal ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="micro">05 / SECURE VAULT</div>
      <div className="heading">
        <h2>Proof of <span className="metal">progress.</span></h2>
        <Link className="more" to="/certifications">Credentials ↗</Link>
      </div>
      <div className="panel glass credential">
        <div className="seal">✦</div>
        <div className="credential-copy">
          <h3>Cybersecurity &amp; Ethical Hacking</h3>
          <p>{featured.issuer} · Internship completion</p>
          <div className="micro">ISSUED {experience.certificate.issued.toUpperCase()}</div>
          <a href={featured.link} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: 14, color: '#b4e9ca', fontSize: 13, textDecoration: 'none', borderBottom: '1px solid #b4e9ca44' }}>View credential ↗</a>
        </div>
        <div className="vault-art" aria-hidden="true">
          <svg ref={artRef} viewBox="0 0 200 200" className="vault-svg">
            <defs>
              <radialGradient id="vaultGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#b4e9ca" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#699c83" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#699c83" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="84" fill="none" stroke="#b4e9ca22" strokeWidth="1" />
            <circle cx="100" cy="100" r="84" fill="none" stroke="#b4e9ca55" strokeWidth="1" strokeDasharray="18 10 4 10" />
            <g data-ring="outer">
              <circle cx="100" cy="100" r="68" fill="none" stroke="#b4e9ca44" strokeWidth="1.2" strokeDasharray="10 8" />
              <path d="M100 20 L106 32 L100 28 L94 32 Z" fill="#b4e9ca99" />
              <path d="M180 100 L168 106 L172 100 L168 94 Z" fill="#b4e9ca99" />
              <path d="M100 180 L94 168 L100 172 L106 168 Z" fill="#b4e9ca99" />
              <path d="M20 100 L32 94 L28 100 L32 106 Z" fill="#b4e9ca99" />
            </g>
            <g data-ring="inner">
              <circle cx="100" cy="100" r="50" fill="none" stroke="#b4e9ca77" strokeWidth="1.4" />
              <circle cx="100" cy="100" r="50" fill="none" stroke="#b4e9ca33" strokeWidth="8" strokeDasharray="2 24" />
              <path d="M100 54 L100 42 M100 158 L100 146 M54 100 L42 100 M158 100 L146 100" stroke="#b4e9ca88" strokeWidth="1.4" />
            </g>
            <path d="M100 72 L124 84 L124 108 C124 124 113 136 100 142 C87 136 76 124 76 108 L76 84 Z" fill="#14372d88" stroke="#b4e9caaa" strokeWidth="1.4" />
            <path d="M92 102 L98 108 L112 92" fill="none" stroke="#b4e9ca" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle data-core="1" cx="100" cy="100" r="14" fill="url(#vaultGlow)" />
            <text x="100" y="168" textAnchor="middle" fill="#96b6a3" fontSize="7" fontFamily="monospace" letterSpacing="2">ENCRYPTED CREDENTIAL</text>
          </svg>
        </div>
      </div>
    </section>
  );
}