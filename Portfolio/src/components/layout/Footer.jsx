import { Link } from 'react-router-dom';
import { NAV_DESTINATIONS } from '../../config/navigation';
import resume from '../../assets/resume_saran_raj_b_r.png';

export default function Footer() {
  return (
    <footer className="cv-footer">
      <div className="cv-footer__inner">
        <div className="cv-footer__brand">
          <p className="cv-brand__mark">SR / CYBERVERSE</p>
          <p className="cv-footer__tag">Immersive cybersecurity portfolio.</p>
        </div>
        <nav className="cv-footer__nav" aria-label="Footer navigation">
          {NAV_DESTINATIONS.map((item) => (
            <Link key={item.path} to={item.path} className="cv-footer__link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="cv-footer__utils" aria-label="Professional links">
          <a href={resume} download="Saran_Raj_B_R_Resume.png" className="cv-footer__link">Resume</a>
          <a href="https://github.com/saranrajbr" target="_blank" rel="noopener noreferrer" className="cv-footer__link">GitHub</a>
          <a href="https://www.linkedin.com/in/saran-raj-b-r-04913932b" target="_blank" rel="noopener noreferrer" className="cv-footer__link">LinkedIn</a>
          <a href="https://tryhackme.com/p/saranrajbr" target="_blank" rel="noopener noreferrer" className="cv-footer__link">TryHackMe</a>
        </div>
        <p className="cv-footer__meta">© {new Date().getFullYear()} Saran Raj B R. Static portfolio. No tracking.</p>
      </div>
    </footer>
  );
}
