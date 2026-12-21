import { Link } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  drawCredentialSeal,
  drawEvidenceInvestigation,
  drawExperienceAmbient,
  drawSocMonitoring,
  drawThreatAnalysis,
  drawThreatGlobe,
} from '../components/experience/experienceCanvas';
import { experience } from '../data/experience';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/experience.css';

const { certificate, modules, skills } = experience;
const trainingModules = modules.filter((module) => module.days.startsWith('Days'));
const capstone = modules.find((module) => module.days === 'Final assessment') || modules[modules.length - 1];
const pad = (value) => String(value).padStart(2, '0');
const renderAmbient = (args) => drawExperienceAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderGlobe = (args) => drawThreatGlobe(args);
const renderSoc = (args) => drawSocMonitoring(args);
const renderAnalysis = (args) => drawThreatAnalysis(args);
const renderEvidence = (args) => drawEvidenceInvestigation(args);
const renderCredential = (args) => drawCredentialSeal(args);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ExperiencePage() {
  const reducedMotion = useReducedMotionPreference();

  const ambient = (
    <DedicatedSceneCanvas
      id="experience-ambient"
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

  const globe = (
    <DedicatedSceneCanvas
      id="experience-globe"
      draw={renderGlobe}
      reducedMotion={reducedMotion}
      drag
      sensitivity={1.5}
      smoothing={7}
      returnRate={2.2}
      sxScale={1.4}
      syScale={1.4}
    />
  );

  const heroActions = (
    <>
      <button className="primary" type="button" onClick={() => scrollToSection('experience-record')}>
        Review the record <b>↗</b>
      </button>
      <a className="ghost" href={certificate.pdf} target="_blank" rel="noreferrer">
        Open certificate ↗
      </a>
    </>
  );

  const related = [
    { to: '/skills', label: 'Recorded skills' },
    { to: '/about', label: 'Background' },
    { to: '/certifications', label: 'Certifications' },
  ];

  return (
    <DedicatedPage className="cv-dedicated--experience" ambient={ambient}>
      <DedicatedHero
        eyebrow="04 / FIELD EXPERIENCE"
        title={(
          <>
            <span className="experience-title-line">INTO</span>{' '}
            <span className="experience-title-line">THE FIELD.</span>{' '}
          </>
        )}
        serif="Learning through action."
        lead="One verified internship record. Four recorded training modules and one graded capstone assessment, presented from the source data. Simulated exercises are labelled as training, not commercial work."
        meta={`${experience.company} · ${experience.period} · ${experience.location} · ${experience.status}`}
        actions={heroActions}
        visual={globe}
        status={<><i /> SIMULATED THREAT INTELLIGENCE<br />TRAINING ENVIRONMENT</>}
        onScroll={() => scrollToSection('experience-record')}
        scrollLabel="EXPLORE THE RECORD"
      />

      <DedicatedSection
        id="experience-record"
        eyebrow="01 / VERIFIED RECORD"
        title="One documented field experience."
        serif="No invented roles."
        lead={experience.summary}
        more={<Link className="more" to="/skills">Review recorded skills ↗</Link>}
      >
        <div className="experience-record-grid">
          <article className="experience-record-card glass panel">
            <div className="experience-record-marker">
              <span className="experience-year">2026</span>
              <div>
                <span className="tag">{experience.type} · {experience.status}</span>
                <h3>{experience.role}</h3>
                <p className="experience-company">{experience.company}</p>
                <p className="experience-program">{experience.program}</p>
              </div>
            </div>
            <dl className="experience-facts">
              <div><dt>Company</dt><dd>{experience.company}</dd></div>
              <div><dt>Role</dt><dd>{experience.role}</dd></div>
              <div><dt>Dates</dt><dd>{experience.period}</dd></div>
              <div><dt>Duration</dt><dd>{experience.duration}</dd></div>
              <div><dt>Location</dt><dd>{experience.location}</dd></div>
              <div><dt>Program</dt><dd>{experience.program}</dd></div>
              <div><dt>Type</dt><dd>{experience.type}</dd></div>
              <div><dt>Status</dt><dd>{experience.status}</dd></div>
            </dl>
            <p className="experience-record-note">This is the only experience record in the source data. No employer, role, date, or achievement has been added.</p>
          </article>
          <div className="experience-soc-slot scene-slot glass">
            <DedicatedSceneCanvas
              id="experience-soc"
              draw={renderSoc}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">SOC MONITORING / TRAINING FEED</span>
              <span>SIMULATED TELEMETRY · NOT LIVE</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="experience-training"
        eyebrow="02 / PRACTICAL TRAINING"
        title="Modules with dates."
        serif="Recorded, not embellished."
        lead="The source lists five modules. The four dated modules below preserve every recorded practical activity with its exact source wording and day range."
      >
        <div className="experience-training-grid">
          <div className="experience-module-list">
            {trainingModules.map((module, index) => (
              <article className="experience-module-row" key={module.title}>
                <span className="experience-module-index">{pad(index + 1)}</span>
                <div>
                  <div className="experience-module-heading">
                    <h3>{module.title}</h3>
                    <span className="experience-days">{module.days}</span>
                  </div>
                  <ul className="experience-point-list">
                    {module.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="experience-analysis-card glass panel">
            <div className="experience-analysis-head">
              <span className="micro">PRACTICAL ACTIVITY MAP</span>
              <span className="tag">SOURCE WORDING PRESERVED</span>
            </div>
            <ul>
              <li>Defensive security</li>
              <li>Offensive testing</li>
              <li>Digital forensics</li>
              <li>Governance and incident response</li>
            </ul>
            <p>The side visualization is a correlation map for recorded training themes. It is not evidence of a live incident or client engagement.</p>
          </div>
        </div>
        <div className="experience-analysis-slot scene-slot glass">
          <DedicatedSceneCanvas
            id="experience-analysis"
            draw={renderAnalysis}
            reducedMotion={reducedMotion}
            sensitivity={1.2}
            smoothing={8}
            returnRate={2.4}
            sxScale={1}
            syScale={1}
          />
          <div className="scene-caption">
            <span className="micro">THREAT ANALYSIS / TRAINING THEMES</span>
            <span>ABSTRACT CORRELATION VIEW</span>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="experience-capstone"
        eyebrow="03 / CAPSTONE ASSESSMENT"
        title="The final challenge."
        serif="Graded exercise, not a client engagement."
        lead="The source records one capstone and final assessment with three components. The exercise names are preserved exactly as written."
      >
        <div className="experience-capstone-grid">
          <article className="experience-capstone-card glass panel">
            <div className="experience-capstone-heading">
              <span className="micro">{capstone.days}</span>
              <h3>{capstone.title}</h3>
            </div>
            <ol className="experience-capstone-list">
              {capstone.points.map((point, index) => (
                <li key={point}><span>{pad(index + 1)}</span><strong>{point}</strong></li>
              ))}
            </ol>
            <div className="experience-training-callout">
              <span className="micro">TRAINING CONTEXT</span>
              <p>BrightLeaf Organics and Operation DarkLeaf are recorded capstone exercise components within this internship. No real commercial engagement is claimed.</p>
            </div>
          </article>
          <div className="experience-evidence-slot scene-slot glass">
            <DedicatedSceneCanvas
              id="experience-evidence"
              draw={renderEvidence}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">EVIDENCE INVESTIGATION / CAPSTONE</span>
              <span>RECORDED EXERCISE · SIMULATED VIEW</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="experience-tools"
        eyebrow="04 / TOOLCHAIN & CREDENTIAL"
        title="What the record names."
        serif="No proficiency claims."
        lead="The source lists these skills and tools and one completion credential. The certificate image and PDF use the existing repository assets."
      >
        <div className="experience-evidence-grid">
          <article className="experience-tools-panel glass panel">
            <span className="micro">RECORDED SKILLS & TOOLS</span>
            <h3>Named in the source</h3>
            <ol className="experience-tool-list">
              {skills.map((skill, index) => (
                <li key={skill}><span>{pad(index + 1)}</span>{skill}</li>
              ))}
            </ol>
          </article>
          <article className="experience-credential-panel glass panel">
            <span className="micro">COMPLETION CREDENTIAL</span>
            <h3>Internship certificate</h3>
            <img
              className="experience-certificate-image"
              src={certificate.image}
              alt="Tekloomy internship completion certificate"
              loading="lazy"
            />
            <dl className="experience-credential-facts">
              <div><dt>Certificate ID</dt><dd>{certificate.id}</dd></div>
              <div><dt>Issued</dt><dd>{certificate.issued}</dd></div>
              <div><dt>Issuer context</dt><dd>{experience.company}</dd></div>
              <div><dt>Program</dt><dd>{experience.program}</dd></div>
            </dl>
            <div className="experience-credential-actions">
              <a className="more" href={certificate.pdf} target="_blank" rel="noreferrer">Open PDF ↗</a>
              <a className="more" href={certificate.image} target="_blank" rel="noreferrer">Open certificate image ↗</a>
            </div>
          </article>
          <div className="experience-credential-slot scene-slot glass">
            <DedicatedSceneCanvas
              id="experience-credential"
              draw={renderCredential}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">CREDENTIAL RECORD / SOURCE DATA</span>
              <span>NO VERIFICATION CLAIM</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="experience-scope"
        eyebrow="RECORD SCOPE"
        title="Verified only."
        serif="Simulation stays labelled."
        lead="This page contains the single internship record in the portfolio data. It does not add employers, roles, dates, achievements, or client work."
      >
        <div className="experience-scope-grid">
          <div className="experience-scope-card glass panel">
            <span className="micro">SOURCE BOUNDARY</span>
            <h3>What is present</h3>
            <ul>
              <li>One completed internship record</li>
              <li>Five recorded modules and their exact points</li>
              <li>Fifteen recorded skills and tools</li>
              <li>One completion credential with its source assets</li>
            </ul>
          </div>
          <div className="experience-scope-card glass panel">
            <span className="micro">WHAT IS NOT CLAIMED</span>
            <h3>Simulation is not employment history</h3>
            <ul>
              <li>No unverified commercial engagements</li>
              <li>No live-security incident reporting</li>
              <li>No proficiency scores or seniority labels</li>
              <li>No additional internships or roles</li>
            </ul>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedRelatedNav items={related} label="Related portfolio pages" />
    </DedicatedPage>
  );
}
