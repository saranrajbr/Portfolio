import { Link } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  PROJECT_VISUALS,
  drawDarkLeafForensics,
  drawForensicEngine,
  drawRelayAmbient,
} from '../components/projects/projectsCanvas';
import { projects } from '../data/projects';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/projects.css';

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const pad = (value) => String(value).padStart(2, '0');

const visualCaptions = {
  1: 'TCP PORT MAP / SIMULATED SCAN',
  2: 'TRANSACTION ANOMALY GRAPH',
  3: 'DOCUMENT RETRIEVAL FLOW',
  4: 'CIPHER ROUND STRUCTURE',
  5: 'AES IMAGE BLOCK TRANSFORM',
  6: 'UNIDIRECTIONAL TRAFFIC MONITOR',
};

const renderAmbient = (args) => drawRelayAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderForensic = (args) => drawForensicEngine(args);
const renderDarkLeaf = (args) => drawDarkLeafForensics(args);

export default function ProjectPage() {
  const reducedMotion = useReducedMotionPreference();
  const darkLeaf = projects.find((project) => project.title === 'Operation DarkLeaf');
  const remaining = projects.filter((project) => project.id !== darkLeaf?.id);
  const wideProjectIds = new Set([1, 4, 6]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const ambient = (
    <DedicatedSceneCanvas
      id="projects-relay-ambient"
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

  const forensic = (
    <DedicatedSceneCanvas
      id="projects-hero-forensics"
      draw={renderForensic}
      reducedMotion={reducedMotion}
      drag
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.15}
      syScale={1.15}
    />
  );

  const heroActions = (
    <>
      <button className="primary" type="button" onClick={() => scrollTo('projects-featured')}>
        Explore the archive <b>↗</b>
      </button>
      {darkLeaf ? (
        <Link className="ghost" to={`/projects/${slugify(darkLeaf.title)}`}>
          Open featured case file ↗
        </Link>
      ) : null}
    </>
  );

  return (
    <DedicatedPage className="cv-dedicated--projects" ambient={ambient}>
      <DedicatedHero
        eyebrow="02 / DIGITAL ARCHIVE"
        title={(
          <>
            <span className="projects-title-line">THE</span>{' '}
            <span className="projects-title-line">ARCHIVE.</span>
          </>
        )}
        serif="Evidence in motion."
        lead="Existing cybersecurity investigations, security applications and practical projects."
        meta={`CYBERSECURITY / AI/ML · ${projects.length} PROJECT RECORDS`}
        actions={heroActions}
        visual={forensic}
        status={<><i /> DIGITAL ARCHIVE<br />{projects.length} PROJECT RECORDS</>}
        onScroll={() => scrollTo('projects-featured')}
        scrollLabel="ENTER THE ARCHIVE"
      />

      {darkLeaf ? (
        <DedicatedSection
          id="projects-featured"
          eyebrow="FEATURED PROJECT"
          title={darkLeaf.title}
          more={(
            <span className="projects-sim-note">
              <i aria-hidden="true" /> SIMULATED INVESTIGATION — NOT A COMMERCIAL INCIDENT
            </span>
          )}
        >
          <article className="projects-feature glass" data-project-id={darkLeaf.id}>
            <div className="projects-feature__copy">
              <div className="projects-feature__meta">
                <span className="tag">{darkLeaf.category}</span>
                <span className="micro">CASE FILE / {pad(darkLeaf.id)}</span>
              </div>
              <p className="projects-feature__desc">{darkLeaf.description}</p>
              <p className="projects-sim-copy">Simulated investigation — not a commercial incident.</p>
              <div className="projects-feature__tools">
                <span className="micro">TOOLS &amp; FRAMEWORKS</span>
                <div className="project-tags">
                  {darkLeaf.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
              <div className="projects-feature__actions">
                <Link className="primary" to={`/projects/${slugify(darkLeaf.title)}`}>
                  Open case file <b>↗</b>
                </Link>
                <div className="projects-links">
                  {darkLeaf.github && (
                    <a href={darkLeaf.github} target="_blank" rel="noopener noreferrer">Code ↗</a>
                  )}
                  {darkLeaf.report && (
                    <a href={darkLeaf.report} target="_blank" rel="noopener noreferrer">Report ↗</a>
                  )}
                  {darkLeaf.brief && (
                    <a href={darkLeaf.brief} target="_blank" rel="noopener noreferrer">Challenge brief ↗</a>
                  )}
                </div>
              </div>
            </div>
            <div className="projects-feature__visual">
              <DedicatedSceneCanvas
                id="projects-darkleaf-forensics"
                draw={renderDarkLeaf}
                reducedMotion={reducedMotion}
                drag
                sensitivity={1.2}
                smoothing={8}
                returnRate={2.4}
                sxScale={1.05}
                syScale={1.05}
              />
              <div className="projects-visual-caption">
                <span className="micro">FORENSIC EVIDENCE ENGINE</span>
                <span>SIMULATED CASE ARTIFACTS</span>
              </div>
            </div>
          </article>
        </DedicatedSection>
      ) : null}

      <DedicatedSection
        id="projects-archive"
        eyebrow="REMAINING CASE FILES"
        title="The rest of the archive."
        lead={`${remaining.length} more project records across cybersecurity tooling, applied AI/ML and network monitoring.`}
        more={<span className="micro">{remaining.length} OF {projects.length} RECORDS</span>}
      >
        <div className="projects-grid">
          {remaining.map((project) => {
            const slug = slugify(project.title);
            const wide = wideProjectIds.has(project.id);
            const flip = project.id === 4;
            const alias = project.title === 'Encrypting App' ? 'CipherForge' : null;
            const draw = PROJECT_VISUALS[project.id] || renderForensic;
            return (
              <article
                className={`project-card glass ${wide ? 'project-card--wide' : ''} ${flip ? 'project-card--flip' : ''}`.trim()}
                data-project-id={project.id}
                data-project-slug={slug}
                key={project.id}
              >
                <div className="project-card__visual">
                  <DedicatedSceneCanvas
                    id={`project-card-${slug}`}
                    draw={draw}
                    reducedMotion={reducedMotion}
                    drag
                    sensitivity={1.1}
                    smoothing={8}
                    returnRate={2.4}
                    sxScale={1.05}
                    syScale={1.05}
                  />
                  <div className="projects-visual-caption">
                    <span className="micro">{visualCaptions[project.id]}</span>
                  </div>
                </div>
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="tag">{project.category}</span>
                    <span className="micro">PROJECT / {pad(project.id)}</span>
                  </div>
                  <h3>{project.title}</h3>
                  {alias ? <span className="projects-alias micro">{alias}</span> : null}
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-card__actions">
                    <Link className="projects-case-link" to={`/projects/${slug}`}>
                      Open case file <span aria-hidden="true">↗</span>
                    </Link>
                    <div className="projects-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer">Code ↗</a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">Demo ↗</a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <DedicatedRelatedNav
          label="Continue from Projects"
          items={[
            { to: '/about', label: 'About ↗' },
            { to: '/skills', label: 'Skills ↗' },
            { to: '/contact', label: 'Contact ↗' },
          ]}
        />
      </DedicatedSection>
    </DedicatedPage>
  );
}
