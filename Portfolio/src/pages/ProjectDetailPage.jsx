import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import { projects } from '../data/projects';
import { getProjectBySlug, getProjectCaseStudy, getRelatedProjects, slugifyProject } from '../data/projectCaseStudies';
import { PROJECT_VISUALS, drawForensicEngine, drawRelayAmbient } from '../components/projects/projectsCanvas';
import { drawProjectCaseAmbient, PROJECT_DETAIL_VISUALS } from '../components/projects/projectCaseStudyCanvas';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/projects.css';
import '../styles/project-detail.css';

const pad = (value) => String(value).padStart(2, '0');

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const reducedMotion = useReducedMotionPreference();
  const project = getProjectBySlug(slug);
  const caseStudy = project ? getProjectCaseStudy(project) : null;
  const related = getRelatedProjects(project, 3);
  const activeSlug = project ? caseStudy.slug : '';

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const id = location.hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, [location.hash, location.pathname, reducedMotion]);

  const renderAmbient = (args) => (project ? drawProjectCaseAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity }) : drawRelayAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity }));
  const ambient = (
    <DedicatedSceneCanvas
      id={`project-detail-ambient-${activeSlug || 'missing'}`}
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

  if (!project || !caseStudy) {
    return (
      <DedicatedPage className="cv-dedicated--project-detail cv-dedicated--project-missing" ambient={ambient}>
        <DedicatedHero
          eyebrow="CASE FILE / NOT FOUND"
          title={<><span className="projects-title-line">SIGNAL</span> <span className="projects-title-line">LOST.</span></>}
          serif="The requested case file is outside the archive."
          lead="This project route does not match an existing project record."
          actions={<Link className="primary" to="/projects">Back to project archive <b>↗</b></Link>}
          visual={<DedicatedSceneCanvas id="project-detail-missing-visual" draw={drawForensicEngine} reducedMotion={reducedMotion} sensitivity={1.1} smoothing={8} returnRate={2.4} sxScale={1} syScale={1} />}
          status={<><i /> CASE FILE<br />MISSING</>}
        />
        <DedicatedSection eyebrow="AVAILABLE CASE FILES" title="Return to the archive." lead="All existing project records remain available from the project archive.">
          <div className="project-detail-links">
            {projects.map((item) => (
              <Link key={item.id} className="project-detail-link" to={`/projects/${slugifyProject(item.title)}`}>
                {item.title} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </DedicatedSection>
      </DedicatedPage>
    );
  }

  const visual = PROJECT_DETAIL_VISUALS[caseStudy.slug] || PROJECT_VISUALS[project.id] || drawForensicEngine;
  const actions = (
    <>
      <Link className="primary" to="/projects">Back to project archive <b>↗</b></Link>
      {project.github && <a className="ghost" href={project.github} target="_blank" rel="noopener noreferrer">Open repository ↗</a>}
      {project.demo && <a className="ghost" href={project.demo} target="_blank" rel="noopener noreferrer">Open demo ↗</a>}
      {project.report && <a className="ghost" href={project.report} target="_blank" rel="noopener noreferrer">Open report ↗</a>}
      {project.brief && <a className="ghost" href={project.brief} target="_blank" rel="noopener noreferrer">Challenge brief ↗</a>}
    </>
  );

  const heroVisual = (
    <DedicatedSceneCanvas
      id={`project-detail-visual-${caseStudy.slug}`}
      draw={visual}
      reducedMotion={reducedMotion}
      drag
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.1}
      syScale={1.1}
    />
  );

  const sectionIds = {
    overview: 'project-overview',
    problem: 'project-problem',
    objectives: 'project-objectives',
    tools: 'project-tools',
    implementation: 'project-implementation',
    evidence: 'project-evidence',
    findings: 'project-findings',
    recommendations: 'project-recommendations',
    lessons: 'project-lessons',
    links: 'project-links',
    related: 'project-related',
  };

  return (
    <DedicatedPage className="cv-dedicated--project-detail" ambient={ambient}>
      <DedicatedHero
        eyebrow={`CASE FILE / ${pad(project.id)} / ${project.category.toUpperCase()}`}
        title={<><span className="projects-title-line">{project.title}</span></>}
        serif={caseStudy.subtitle}
        lead={project.description}
        meta={`${project.category} · ${project.tags.join(' · ')}`}
        actions={actions}
        visual={heroVisual}
        status={<><i /> CASE FILE<br />{project.category.toUpperCase()}</>}
        onScroll={() => document.getElementById(sectionIds.overview)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })}
        scrollLabel="READ CASE FILE"
      />

      {caseStudy.simulated && (
        <div className="project-detail-sim-note" role="note">
          <span className="tag">SIMULATED INVESTIGATION</span>
          <p>Simulated investigation / challenge scenario — not a commercial incident. The evidence and findings below are presented only as documented in the project record.</p>
        </div>
      )}

      <DedicatedSection id={sectionIds.overview} eyebrow="01 / OVERVIEW" title="Project overview." lead="Built from the recorded project scope and implementation details.">
        <div className="project-detail-grid">
          <article className="glass panel project-detail-panel">
            <span className="tag">{project.category}</span>
            <p>{caseStudy.overview}</p>
            {caseStudy.notes.length > 0 && (
              <ul className="project-detail-list">
                {caseStudy.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
            )}
          </article>
          <article className="glass panel project-detail-panel project-detail-panel--meta">
            <div className="project-detail-meta">
              <div><span className="micro">CATEGORY</span><p>{project.category}</p></div>
              <div><span className="micro">CASE FILE</span><p>{pad(project.id)} / {projects.length}</p></div>
              <div><span className="micro">SOURCE RECORD</span><p>Portfolio project data</p></div>
              {project.github && <div><span className="micro">REPOSITORY</span><p><a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a></p></div>}
              {project.demo && <div><span className="micro">DEMO</span><p><a href={project.demo} target="_blank" rel="noopener noreferrer">Live deployment</a></p></div>}
              {project.report && <div><span className="micro">REPORT</span><p><a href={project.report} target="_blank" rel="noopener noreferrer">PDF report</a></p></div>}
              {project.brief && <div><span className="micro">BRIEF</span><p><a href={project.brief} target="_blank" rel="noopener noreferrer">Challenge brief</a></p></div>}
            </div>
          </article>
        </div>
      </DedicatedSection>

      {caseStudy.problem && (
        <DedicatedSection id={sectionIds.problem} eyebrow="02 / PROBLEM" title="Problem statement." lead="What the project is designed to address, based on the recorded scope.">
          <article className="glass panel project-detail-panel project-detail-panel--single">
            <p>{caseStudy.problem}</p>
          </article>
        </DedicatedSection>
      )}

      {caseStudy.objectives.length > 0 && (
        <DedicatedSection id={sectionIds.objectives} eyebrow="03 / OBJECTIVES" title="Objectives." lead="Concrete goals stated by the source project record.">
          <div className="project-detail-objectives">
            {caseStudy.objectives.map((objective, index) => (
              <article key={objective} className="glass panel project-detail-objective">
                <span className="micro">OBJECTIVE {pad(index + 1)}</span>
                <p>{objective}</p>
              </article>
            ))}
          </div>
        </DedicatedSection>
      )}

      <DedicatedSection id={sectionIds.tools} eyebrow="04 / TECHNOLOGIES" title="Technologies and tools." lead="Tools and technologies recorded for this project.">
        <div className="project-detail-tags">
          {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </DedicatedSection>

      {caseStudy.implementation.length > 0 && (
        <DedicatedSection id={sectionIds.implementation} eyebrow="05 / IMPLEMENTATION" title="Methodology / implementation." lead="Implementation details preserved from the source record without added claims.">
          <div className="project-detail-steps">
            {caseStudy.implementation.map((step, index) => (
              <article key={step} className="project-detail-step">
                <span className="micro">STEP {pad(index + 1)}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </DedicatedSection>
      )}

      {(caseStudy.evidence.length > 0 || caseStudy.evidenceGroups.length > 0) && (
        <DedicatedSection id={sectionIds.evidence} eyebrow="06 / EVIDENCE" title="Evidence and artifacts." lead={caseStudy.simulated ? 'Documented evidence sources are separated by type. No incident timeline, business impact, or unrecorded artifact is added.' : 'Documented evidence and available artifacts.'}>
          {caseStudy.evidenceGroups.length > 0 && (
            <div className="project-detail-grid project-detail-grid--evidence">
              {caseStudy.evidenceGroups.map((group) => (
                <article key={group.title} className="glass panel project-detail-panel">
                  <span className="tag">{group.title}</span>
                  <ul className="project-detail-list">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          )}
          {caseStudy.evidence.length > 0 && (
            <div className="project-detail-evidence-list">
              {caseStudy.evidence.map((item) => (
                <article key={item.label} className="glass panel project-detail-evidence-item">
                  <div>
                    <span className="micro">{item.kind || 'EVIDENCE'}</span>
                    <h3>{item.label}</h3>
                    <p>{item.detail}</p>
                  </div>
                  {item.href ? <a className="project-detail-link" href={item.href} target="_blank" rel="noopener noreferrer">Open artifact <span aria-hidden="true">↗</span></a> : <span className="micro">Source record</span>}
                </article>
              ))}
            </div>
          )}
        </DedicatedSection>
      )}

      {caseStudy.findings.length > 0 && (
        <DedicatedSection id={sectionIds.findings} eyebrow="07 / FINDINGS" title={caseStudy.simulated ? 'Documented findings.' : 'Findings / results.'} lead={caseStudy.simulated ? 'Only findings explicitly recorded in the project description are shown.' : 'Recorded outcomes from the project source.'}>
          <div className="project-detail-findings">
            {caseStudy.findings.map((finding) => (
              <article key={finding} className="glass panel project-detail-finding">
                <p>{finding}</p>
              </article>
            ))}
          </div>
        </DedicatedSection>
      )}

      {caseStudy.recommendations.length > 0 && (
        <DedicatedSection id={sectionIds.recommendations} eyebrow="08 / RECOMMENDATIONS" title="Recommendations." lead="Recommendations recorded in the source material.">
          <ul className="project-detail-list project-detail-list--panel glass panel">
            {caseStudy.recommendations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </DedicatedSection>
      )}

      {caseStudy.lessons.length > 0 && (
        <DedicatedSection id={sectionIds.lessons} eyebrow="09 / LESSONS LEARNED" title="Lessons learned." lead="Lessons recorded in the source material.">
          <ul className="project-detail-list project-detail-list--panel glass panel">
            {caseStudy.lessons.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </DedicatedSection>
      )}

      <DedicatedSection id={sectionIds.links} eyebrow="10 / LINKS" title="Repository, report, and demos." lead="Available project links from the source record.">
        <div className="project-detail-links">
          {project.github && <a className="project-detail-link" href={project.github} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>}
          {project.demo && <a className="project-detail-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
          {project.report && <a className="project-detail-link" href={project.report} target="_blank" rel="noopener noreferrer">Report (PDF) <span aria-hidden="true">↗</span></a>}
          {project.brief && <a className="project-detail-link" href={project.brief} target="_blank" rel="noopener noreferrer">Challenge brief (PDF) <span aria-hidden="true">↗</span></a>}
          {!project.github && !project.demo && !project.report && !project.brief && <p className="project-detail-empty">No repository, report, or demo link is recorded for this project.</p>}
        </div>
      </DedicatedSection>

      <DedicatedSection id={sectionIds.related} eyebrow="11 / RELATED" title="Related projects." lead="Other case files from the same archive.">
        <div className="project-detail-related-grid">
          {related.map((item) => {
            const itemSlug = slugifyProject(item.title);
            return (
              <Link key={item.id} className="glass panel project-detail-related-card" to={`/projects/${itemSlug}`}>
                <span className="micro">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="project-detail-link">Open case file <span aria-hidden="true">↗</span></span>
              </Link>
            );
          })}
        </div>
        <DedicatedRelatedNav
          label="Continue from case file"
          items={[
            { to: '/projects', label: 'Project archive ↗' },
            { to: '/about', label: 'About ↗' },
            { to: '/contact', label: 'Contact ↗' },
          ]}
        />
      </DedicatedSection>
    </DedicatedPage>
  );
}
