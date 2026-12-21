import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { useReveal } from '../../hooks/useReveal';

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const displayTitle = (project) => (project.title === 'Encrypting App' ? 'CipherForge' : project.title);
const summarize = (text, max = 120) => {
  if (!text) return '';
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trim()}.`;
};

export default function ProjectsPreview() {
  const [ref, visible] = useReveal();
  const darkLeaf = projects.find((p) => p.title === 'Operation DarkLeaf');
  const unishield = projects.find((p) => p.title === 'UniShield AI');
  const cipherforge = projects.find((p) => p.title === 'Encrypting App');
  const secondary = [unishield, cipherforge].filter(Boolean);
  const cubeRef = useRef(null);

  useEffect(() => {
    const svg = cubeRef.current;
    const wrap = svg?.closest('.feature');
    if (!svg || !wrap) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let tx = 0; let ty = 0; let x = 0; let y = 0; let hover = 0; let th = 0; let pulse = 0;
    const onMove = (event) => {
      const rect = wrap.getBoundingClientRect();
      tx = Math.max(-1.2, Math.min(1.2, ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1));
      ty = Math.max(-1.2, Math.min(1.2, ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1));
      th = event.clientX >= rect.left - 30 && event.clientX <= rect.right + 30 && event.clientY >= rect.top - 30 && event.clientY <= rect.bottom + 30 ? 1 : 0;
    };
    const onDown = (event) => {
      const rect = wrap.getBoundingClientRect();
      if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) pulse = 1;
    };
    const onLeave = () => { tx = 0; ty = 0; th = 0; };
    const tick = (now) => {
      raf = window.requestAnimationFrame(tick);
      const k = 1 - Math.exp(-0.016 * 8);
      x += (tx - x) * k; y += (ty - y) * k; hover += (th - hover) * k; pulse *= 0.92;
      const bob = reduced ? 0 : Math.sin(now * 0.0012) * 6;
      svg.style.transform = `perspective(1000px) translate3d(${(x * 24).toFixed(2)}px, ${(y * 16 + bob).toFixed(2)}px, 0) rotateX(${(-y * 18).toFixed(2)}deg) rotateY(${(x * 24).toFixed(2)}deg) scale(${(1 + hover * 0.02 + pulse * 0.03).toFixed(3)})`;
      const ring = svg.querySelector('[data-ring="cube"]');
      if (ring && !reduced) ring.setAttribute('transform', `rotate(${(now * 0.012 + x * 18).toFixed(2)} 180 120)`);
      svg.style.filter = `drop-shadow(0 0 ${10 + hover * 16 + pulse * 18}px rgba(180,233,202,${0.12 + hover * 0.2}))`;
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
      svg.style.transform = '';
      svg.style.filter = '';
    };
  }, []);

  return (
    <section className={`reveal ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="micro">02 / ENCRYPTED ARCHIVE</div>
      <div className="heading">
        <h2>Selected <span className="metal">work.</span></h2>
        <Link className="more" to="/projects">All projects ↗</Link>
      </div>

      {darkLeaf && (
        <div className="feature glass">
          <svg ref={cubeRef} viewBox="0 0 330 280" aria-hidden="true">
            <g transform="translate(180 120)" fill="none" stroke="#a9dfc1">
              <g data-ring="cube">
                <ellipse rx="120" ry="80" transform="rotate(30)" opacity=".3" />
                <ellipse rx="120" ry="80" transform="rotate(-30)" opacity=".3" />
              </g>
              <path d="M0 -95L88 -48 0 0 -88 -48Z" fill="#527f68" />
              <path d="M-88 -48L0 0V95L-88 47Z" fill="#153629" />
              <path d="M0 0L88 -48V47L0 95Z" fill="#37604b" />
              <path d="M-72 -30L-15 0V70L-72 40Z" />
              <path d="M15 8L72 -24V39L15 70Z" />
              <path d="M-65 12L-50 -6 -35 28 -22 10M22 20L65 -4M22 32L65 8M22 44L65 20" />
            </g>
          </svg>
          <div className="info">
            <div className="micro">FEATURED INVESTIGATION</div>
            <h3>{darkLeaf.title}</h3>
            <p>{summarize(darkLeaf.description, 118)}</p>
            <Link className="primary" to={`/projects/${slugify(darkLeaf.title)}`}>Open case file <b>↗</b></Link>
            <div className="project-links">
              {darkLeaf.report && <a href={darkLeaf.report} target="_blank" rel="noopener noreferrer">Report ↗</a>}
              <Link to="/projects">All projects ↗</Link>
            </div>
          </div>
        </div>
      )}

      <div className="smallgrid">
        {secondary.map((project, index) => (
          <Link key={project.id} className="glass" to={`/projects/${slugify(project.title)}`}>
            <small className="micro">PROJECT / 0{index + 2}</small>
            <b>{displayTitle(project)}</b>
            <span style={{ fontSize: 13, color: '#b4e9ca' }}>Explore ↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}