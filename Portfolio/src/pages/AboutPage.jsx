import { Link } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  drawIdentityAmbient,
  drawIdentityMap,
  drawIdentityScanner,
  drawJourneySignals,
  drawLearningPath,
  drawUndergroundNetwork,
} from '../components/about/aboutCanvas';
import { certifications } from '../data/certifications';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { education, interests, skillCategories } from '../data/skills';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/about.css';

const focusAreas = [
  { title: 'Network Security', text: 'Understanding traffic, protocols, exposure, and defensive controls through hands-on labs and tooling.' },
  { title: 'Web Security', text: 'Testing application behavior, common weaknesses, and safer implementation patterns with an ethical mindset.' },
  { title: 'Penetration Testing', text: 'Learning structured assessment workflows to identify, validate, and clearly document security issues.' },
  { title: 'Digital Forensics', text: 'Following evidence, timelines, and artifacts to understand what happened inside a system or incident scenario.' },
];

const journeyLabels = experience.modules.map((module) => module.title);
const renderAmbient = (args) => drawIdentityAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderScanner = (args) => drawIdentityScanner(args);
const renderIdentityMap = (args) => drawIdentityMap(args);
const renderLearningPath = (args) => drawLearningPath(args);
const renderJourneySignals = (args) => drawJourneySignals({ ...args, labels: journeyLabels });
const renderUndergroundNetwork = (args) => drawUndergroundNetwork(args);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function AboutPage() {
  const reducedMotion = useReducedMotionPreference();
  const cyberSkills = skillCategories.find((category) => category.title === 'Cybersecurity')?.items || [];

  const ambient = (
    <DedicatedSceneCanvas
      id="about-ambient"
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

  const scanner = (
    <DedicatedSceneCanvas
      id="about-scanner"
      draw={renderScanner}
      reducedMotion={reducedMotion}
      drag
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.4}
      syScale={1.4}
    />
  );

  const heroActions = (
    <>
      <button className="primary" type="button" onClick={() => scrollToSection('about-identity')}>
        Explore my journey <b>↗</b>
      </button>
      <Link className="ghost" to="/projects">View my work ↗</Link>
    </>
  );

  return (
    <DedicatedPage className="cv-dedicated--about" ambient={ambient}>
      <DedicatedHero
        eyebrow="01 / DIGITAL IDENTITY"
        title={(
          <>
            <span className="about-title-line">BEHIND</span>{' '}
            <span className="about-title-line">THE</span>{' '}
            <span className="about-title-line">IDENTITY.</span>{' '}
          </>
        )}
        serif="Beyond the surface."
        lead="I’m Saran Raj B R, a cybersecurity student focused on network security, web security, and penetration testing. I learn by building labs, investigating systems, and documenting what I find with clarity and responsibility."
        meta="CHENNAI, INDIA · B.E. CYBERSECURITY · ETHICAL HACKING FOCUS"
        actions={heroActions}
        visual={scanner}
        status={<><i /> BIOMETRIC IDENTITY<br />SIMULATED AUTHENTICATION</>}
        onScroll={() => scrollToSection('about-identity')}
        scrollLabel="EXPLORE BELOW"
      />

      <DedicatedSection
        id="about-identity"
        eyebrow="PROFILE"
        title="The person behind the screen."
        lead="I learn by building labs, investigating systems, and documenting what I find with clarity and responsibility."
        more={<Link className="more" to="/skills">View skills ↗</Link>}
      >
        <div className="about-editorial">
          <article className="glass panel about-story">
            <span className="tag">WHOAMI</span>
            <h3>Saran Raj B R</h3>
            <p>Cybersecurity student with a strong interest in network security, web security, and penetration testing. Hands-on experience with security tools and technologies through labs, certifications, and personal projects. Eager to apply my skills and learn in real-world cybersecurity environments.</p>
            <span className="tag">CAREER OBJECTIVE</span>
            <p>I’m looking for opportunities to sharpen practical security skills through real work: assessing systems, learning from teams, and contributing to safer digital environments while continuing to build strong technical foundations.</p>
            <ul className="about-interests" aria-label="Areas of interest">
              {interests.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <div className="scene-slot about-identity-slot glass">
            <DedicatedSceneCanvas
              id="about-identity-map"
              draw={renderIdentityMap}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">DIGITAL IDENTITY MAP</span>
              <span>INTENT · FOCUS · DIRECTION</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="about-foundation"
        eyebrow="EDUCATION"
        title="Building my foundation."
        lead="Formal education and applied cybersecurity learning are moving in the same direction."
        more={<Link className="more" to="/experience">View experience ↗</Link>}
      >
        <div className="about-foundation">
          <div className="about-timeline">
            {education.map((item) => (
              <article className="about-education-row" key={item.id}>
                <span className="micro">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </article>
            ))}
          </div>
          <div className="scene-slot about-learning-slot glass">
            <DedicatedSceneCanvas
              id="about-learning-path"
              draw={renderLearningPath}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">CYBERSECURITY LEARNING PATH</span>
              <span>FUNDAMENTALS → APPLIED PRACTICE</span>
            </div>
          </div>
        </div>
        <div className="about-skill-strip" aria-label="Cybersecurity skills">
          {cyberSkills.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="about-journey"
        eyebrow="CYBERSECURITY JOURNEY"
        title="Cybersecurity journey."
        lead={experience.summary}
        more={<Link className="more" to="/certifications">View {certifications.length} certifications ↗</Link>}
      >
        <div className="about-journey">
          <article className="feature glass about-journey-feature">
            <DedicatedSceneCanvas
              id="about-journey-signals"
              className="feature-scene"
              draw={renderJourneySignals}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="info">
              <span className="tag">{experience.type} · {experience.status}</span>
              <h3>{experience.role}</h3>
              <p>{experience.company} · {experience.program}</p>
              <p>{experience.period} · {experience.duration} · {experience.location}</p>
              <Link className="more" to="/experience">Open experience ↗</Link>
            </div>
          </article>
          <div className="about-modules">
            {experience.modules.map((module) => (
              <article className="about-module-row" key={module.title}>
                <div>
                  <span className="micro">{module.days}</span>
                  <h3>{module.title}</h3>
                </div>
                <p>{module.points.join(' · ')}</p>
              </article>
            ))}
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="about-explore"
        eyebrow="EXPLORATION"
        title="Exploring the unseen."
        lead="The areas below are grounded in learning, labs, and projects already present in this portfolio."
        more={<Link className="more" to="/contact">Contact ↗</Link>}
      >
        <div className="about-explore-grid">
          <article className="glass panel about-inquiry">
            <h3>Where curiosity becomes practice.</h3>
            <div className="about-focus-list">
              {focusAreas.map((area) => (
                <div className="about-focus-row" key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              ))}
            </div>
          </article>
          <div className="scene-slot about-network-slot glass">
            <DedicatedSceneCanvas
              id="about-underground-network"
              draw={renderUndergroundNetwork}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">UNDERGROUND NETWORK</span>
              <span>SIMULATED ENCRYPTED RELAY MAP</span>
            </div>
          </div>
        </div>
        <DedicatedRelatedNav
          label="Continue from About"
          items={[
            { to: '/projects', label: `Projects (${projects.length}) ↗` },
            { to: '/contact', label: 'Contact ↗' },
          ]}
        />
      </DedicatedSection>
    </DedicatedPage>
  );
}
