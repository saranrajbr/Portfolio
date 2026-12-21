import { Link, useLocation } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
} from '../components/dedicated';
import { drawNotFoundAmbient, drawRelayFailure } from '../components/notfound/notFoundCanvas';
import { NAV_DESTINATIONS } from '../config/navigation';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/notFound.css';

const renderAmbient = (args) => drawNotFoundAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderRelay = (args) => drawRelayFailure(args);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function NotFoundPage() {
  const reducedMotion = useReducedMotionPreference();
  const location = useLocation();

  const ambient = (
    <DedicatedSceneCanvas
      id="not-found-ambient"
      className="ambient"
      draw={renderAmbient}
      reducedMotion={reducedMotion}
      drag={false}
      sensitivity={0.72}
      smoothing={7}
      returnRate={1.2}
      sxScale={0}
      syScale={0}
      observe={false}
    />
  );

  const relay = (
    <DedicatedSceneCanvas
      id="not-found-relay"
      draw={renderRelay}
      reducedMotion={reducedMotion}
      sensitivity={1.25}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.25}
      syScale={1.25}
    />
  );

  const heroActions = (
    <>
      <Link className="primary" to="/">Return to homepage <b>↗</b></Link>
      <button className="ghost" type="button" onClick={() => scrollToSection('not-found-explore')}>Explore navigation ↗</button>
    </>
  );

  return (
    <DedicatedPage className="cv-dedicated--not-found" ambient={ambient}>
      <DedicatedHero
        eyebrow="NETWORK ERROR / 404"
        title={<span className="not-found-title-line">SIGNAL LOST.</span>}
        serif="Unknown network destination."
        lead="This address is not one of the published Cyberverse destinations. It may be mistyped, moved, or outside the current archive. The relay view is a decorative simulation; no live network scan was performed."
        meta="ROUTE RESOLUTION FAILED · KNOWN DESTINATIONS BELOW"
        actions={heroActions}
        visual={relay}
        status={<>ROUTE RESOLUTION FAILED<br />NO LIVE NETWORK SCAN</>}
        onScroll={() => scrollToSection('not-found-explore')}
        scrollLabel="FIND A ROUTE"
      />

      <DedicatedSection
        id="not-found-explore"
        eyebrow="RECOVERY / EXPLORE"
        title="Return to a known route."
        serif="Pick a destination."
        lead="Use Return to homepage, the header Explore menu, or any published destination below to re-enter the portfolio archive."
      >
        <div className="not-found-recovery">
          <div className="not-found-request glass panel">
            <span className="micro">REQUESTED PATH</span>
            <code>{location.pathname}</code>
            <p>The route was not matched to a published page. No portfolio content was changed to satisfy this address.</p>
            <Link className="more" to="/projects">Open the project archive ↗</Link>
          </div>

          <nav className="not-found-nav glass panel" aria-label="Explore navigation">
            <span className="micro">PUBLISHED DESTINATIONS</span>
            <div className="not-found-nav-list">
              {NAV_DESTINATIONS.map((item, index) => (
                <Link key={item.path} to={item.path}>
                  <span className="not-found-nav-index">{String(index).padStart(2, '0')}</span>
                  <span className="not-found-nav-copy">
                    <strong>{item.label}</strong>
                    <small>{item.note}</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </DedicatedSection>
    </DedicatedPage>
  );
}
