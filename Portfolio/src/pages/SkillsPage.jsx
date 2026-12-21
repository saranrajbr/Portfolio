import { Link } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  SKILL_SUPPORT_VISUALS,
  SKILL_VISUALS,
  drawHackingWorkstation,
  drawSkillsAmbient,
} from '../components/skills/skillsCanvas';
import { skillCategories } from '../data/skills';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/skills.css';

const CATEGORY_INTROS = {
  Cybersecurity: 'Security fundamentals, network basics, web security, penetration testing and hands-on tooling are the core of this category. The visualization is a simulated workstation view: network discovery, packet inspection, monitoring and vulnerability review are all decorative research signals, not live system activity.',
  'AI / ML': 'Generative AI, TensorFlow, RAG and AI agents are recorded here as the current applied AI/ML skill set. The side view presents retrieval and model signal movement as an abstract workflow, without claiming proficiency levels or performance results.',
  'Web Development': 'HTML, JavaScript, React, Node.js and Express.js are the recorded web stack. The visualization separates the browser surface from the server-side stack so each tool remains readable in context without adding unrecorded technologies.',
  Programming: 'Python, C, C++ and Java are the recorded programming languages. The side view shows a code editor with language layers and a shell prompt; it does not imply scores, rankings or expert-level claims.',
  Databases: 'MongoDB and MySQL are the recorded database technologies. The visualization maps them into a schema and query-path diagram, keeping the category editorial and avoiding small badge-only presentation.',
  Tools: 'Git, GitHub, Docker and Postman are the recorded workflow tools. The side view connects version control, repository work, containers and API inspection as a simple tooling chain.',
};

const SUPPORT_PAIRS = {
  Cybersecurity: [
    { label: 'Firewall and threat monitoring', draw: SKILL_SUPPORT_VISUALS.firewall },
    { label: 'Evidence scanner', draw: SKILL_SUPPORT_VISUALS.evidence },
  ],
  'AI / ML': [
    { label: 'Packet routing visualization', draw: SKILL_SUPPORT_VISUALS.packet },
    { label: 'Evidence scanning signal', draw: SKILL_SUPPORT_VISUALS.evidence },
  ],
  'Web Development': [
    { label: 'Packet routing visualization', draw: SKILL_SUPPORT_VISUALS.packet },
    { label: 'System architecture', draw: SKILL_SUPPORT_VISUALS.system },
  ],
  Programming: [
    { label: 'Terminal and system architecture', draw: SKILL_SUPPORT_VISUALS.system },
    { label: 'Firewall monitoring', draw: SKILL_SUPPORT_VISUALS.firewall },
  ],
  Databases: [
    { label: 'Evidence scanner', draw: SKILL_SUPPORT_VISUALS.evidence },
    { label: 'Packet routing visualization', draw: SKILL_SUPPORT_VISUALS.packet },
  ],
  Tools: [
    { label: 'Network scanner terminal', draw: SKILL_VISUALS.Cybersecurity },
    { label: 'System architecture', draw: SKILL_SUPPORT_VISUALS.system },
  ],
};

const pad = (value) => String(value).padStart(2, '0');
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const renderAmbient = (args) => drawSkillsAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderWorkstation = (args) => drawHackingWorkstation(args);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function SkillsPage() {
  const reducedMotion = useReducedMotionPreference();
  const totalSkills = skillCategories.reduce((sum, category) => sum + category.items.length, 0);

  const ambient = (
    <DedicatedSceneCanvas
      id="skills-ambient"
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

  const workstation = (
    <DedicatedSceneCanvas
      id="skills-workstation"
      draw={renderWorkstation}
      reducedMotion={reducedMotion}
      drag
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.3}
      syScale={1.3}
    />
  );

  return (
    <DedicatedPage className="cv-dedicated--skills" ambient={ambient}>
      <DedicatedHero
        eyebrow="03 / TECHNICAL ARSENAL"
        title={<><span className="skills-title-line">THE</span> <span className="skills-title-line">ARSENAL.</span></>}
        serif="Tools of the trade."
        lead="A factual inventory of the recorded technical stack: six categories and twenty-seven named skills and tools, presented as an editable working arsenal rather than proficiency scores."
        meta="CYBERSECURITY · AI / ML · WEB · PROGRAMMING · DATABASES · TOOLS"
        actions={(
          <>
            <button className="primary" type="button" onClick={() => scrollToSection('skills-categories')}>
              Explore the arsenal <b>↗</b>
            </button>
            <Link className="ghost" to="/projects">See applied work ↗</Link>
          </>
        )}
        visual={workstation}
        status={<><i /> ETHICAL WORKSTATION<br />SIMULATED SIGNALS</>}
        onScroll={() => scrollToSection('skills-categories')}
        scrollLabel="EXPLORE BELOW"
      />

      <DedicatedSection
        id="skills-categories"
        eyebrow="CAPABILITY MAP / 06"
        title="The recorded stack."
        lead="Every category and every item below comes from the existing skills data. Each category has its own cybersecurity-informed visual language and remains fully readable without the canvas."
      >
        <div className="skills-index">
          {skillCategories.map((category, index) => (
            <a key={category.title} className="skills-index-row" href={`#skills-${slug(category.title)}`}>
              <span className="micro">{pad(index + 1)}</span>
              <strong>{category.title}</strong>
              <span>{category.items.length} recorded items</span>
            </a>
          ))}
        </div>
      </DedicatedSection>

      {skillCategories.map((category, index) => {
        const visual = SKILL_VISUALS[category.title];
        const support = SUPPORT_PAIRS[category.title] || [];
        const categoryId = `skills-${slug(category.title)}`;
        const renderVisual = (args) => visual(args);
        return (
          <DedicatedSection
            key={category.title}
            id={categoryId}
            className={`skills-category skills-category--${slug(category.title)}`}
            eyebrow={`${pad(index + 2)} / CATEGORY`}
            title={category.title}
            lead={CATEGORY_INTROS[category.title] || `Recorded category: ${category.title}.`}
          >
            <div className="skills-editorial">
              <article className="glass panel skills-copy">
                <span className="tag">{category.items.length} RECORDED ITEMS</span>
                <ul className="skills-list">
                  {category.items.map((item, itemIndex) => (
                    <li key={item}>
                      <span className="micro">{pad(itemIndex + 1)}</span>
                      <strong>{item}</strong>
                    </li>
                  ))}
                </ul>
              </article>
              <div className="skills-visual-column">
                <div className="scene-slot glass skills-primary-visual">
                  <DedicatedSceneCanvas
                    id={`skills-${slug(category.title)}-visual`}
                    draw={renderVisual}
                    reducedMotion={reducedMotion}
                    drag
                    sensitivity={1.2}
                    smoothing={8}
                    returnRate={2.4}
                    sxScale={1}
                    syScale={1}
                  />
                  <div className="scene-caption">
                    <span className="micro">DOMAIN VISUALIZATION</span>
                    <span>{category.title.toUpperCase()} / SIMULATED</span>
                  </div>
                </div>
                <div className="skills-support-grid">
                  {support.map((item) => {
                    const renderSupport = (args) => item.draw(args);
                    const supportId = `skills-${slug(category.title)}-${slug(item.label)}`;
                    return (
                      <div key={item.label} className="scene-slot glass skills-support-visual">
                        <DedicatedSceneCanvas
                          id={supportId}
                          draw={renderSupport}
                          reducedMotion={reducedMotion}
                          drag
                          sensitivity={1.1}
                          smoothing={7}
                          returnRate={2.2}
                          sxScale={0.9}
                          syScale={0.9}
                        />
                        <div className="scene-caption">
                          <span className="micro">SUPPORT VIEW</span>
                          <span>{item.label.toUpperCase()}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </DedicatedSection>
        );
      })}

      <DedicatedSection
        id="skills-summary"
        eyebrow="CLOSING / INVENTORY"
        title="Facts, not levels."
        lead="This page intentionally avoids invented percentages, rankings, and expert-level labels. The inventory is exactly the source data: six categories and twenty-seven recorded skills and tools."
      >
        <div className="skills-summary-grid">
          <article className="glass panel skills-summary-panel">
            <span className="micro">SOURCE STRUCTURE</span>
            <strong>{skillCategories.length}</strong>
            <p>existing categories preserved</p>
          </article>
          <article className="glass panel skills-summary-panel">
            <span className="micro">RECORDED ITEMS</span>
            <strong>{totalSkills}</strong>
            <p>named skills and tools retained</p>
          </article>
          <article className="glass panel skills-summary-panel">
            <span className="micro">PROFICIENCY CLAIMS</span>
            <strong>00</strong>
            <p>percentages or levels invented</p>
          </article>
        </div>
        <DedicatedRelatedNav
          label="Continue from arsenal"
          items={[
            { to: '/projects', label: 'Projects ↗' },
            { to: '/about', label: 'About ↗' },
            { to: '/contact', label: 'Contact ↗' },
          ]}
        />
      </DedicatedSection>
    </DedicatedPage>
  );
}
