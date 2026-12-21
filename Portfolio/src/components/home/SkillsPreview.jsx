import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal';
import { useCyberTilt } from '../../hooks/useCyberTilt';

const DOMAINS = [
  { name: 'Offensive', note: 'ETHICAL HACKING', icon: '⌘' },
  { name: 'Defensive', note: 'THREAT ANALYSIS', icon: '⛨' },
  { name: 'Forensics', note: 'INVESTIGATION', icon: '◎' },
];

function DomainCard({ domain }) {
  const ref = useCyberTilt({ maxRotate: 10, maxShift: 14, scale: 1.02 });
  return (
    <Link ref={ref} className="glass domain-card" to="/skills">
      <i>{domain.icon}</i>
      <b>{domain.name}</b>
      <small className="micro">{domain.note}</small>
    </Link>
  );
}

export default function SkillsPreview() {
  const [ref, visible] = useReveal();
  return (
    <section className={`reveal ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="micro">03 / HACKING LAB</div>
      <div className="heading">
        <h2>Digital <span className="metal">arsenal.</span></h2>
        <Link className="more" to="/skills">All skills ↗</Link>
      </div>
      <div className="domains">
        {DOMAINS.map((domain) => <DomainCard key={domain.name} domain={domain} />)}
      </div>
    </section>
  );
}