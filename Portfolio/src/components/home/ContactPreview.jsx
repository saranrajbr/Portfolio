import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal';
import CommunicationPortal from './CommunicationPortal';

export default function ContactPreview({ reducedMotion = false }) {
  const [ref, visible] = useReveal();
  return (
    <section className={`reveal contact-section ${visible ? 'visible' : ''}`} style={{ background: 'radial-gradient(ellipse at 90% 50%,#214f3c66,transparent 70%)' }} ref={ref}>
      <div className="contact-grid">
        <div className="contact-copy">
          <div className="micro">06 / SECURE CHANNEL</div>
          <h2>Establish a<br /><span className="serif">connection.</span></h2>
          <p>Open to cybersecurity opportunities, professional connections, and collaboration.</p>
          <Link className="primary" to="/contact">Connect with me <b>↗</b></Link>
          <div className="contacts" aria-label="Direct contact links">
            <a href="mailto:saranrajbr63@gmail.com">Email <span>↗</span></a>
            <a href="https://github.com/saranrajbr" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
            <a href="https://www.linkedin.com/in/saran-raj-b-r-04913932b/" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a>
          </div>
        </div>
        <CommunicationPortal reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
