import { useOutletContext } from 'react-router-dom';
import Hero from '../components/home/Hero';
import CyberMarquee from '../components/home/CyberMarquee';
import AboutPreview from '../components/home/AboutPreview';
import ProjectsPreview from '../components/home/ProjectsPreview';
import SkillsPreview from '../components/home/SkillsPreview';
import ExperiencePreview from '../components/home/ExperiencePreview';
import CertificationsPreview from '../components/home/CertificationsPreview';
import ContactPreview from '../components/home/ContactPreview';
import AmbientBackground from '../components/home/AmbientBackground';
import '../styles/home.css';

export default function HomePage() {
  const {
    transitionEffect,
    setTransitionEffect,
    navigateWithTransition,
    quality,
  } = useOutletContext();

  const scrollToAbout = () => {
    document.getElementById('c72about')?.scrollIntoView({ behavior: quality.reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className={`cv-home ${quality.reducedMotion ? 'paused' : ''}`}>
      <AmbientBackground reducedMotion={quality.reducedMotion} />
      <div className="home-content view active" data-view="home">
        <Hero
          reducedMotion={quality.reducedMotion}
          transitionEffect={transitionEffect}
          onTransitionEffectChange={setTransitionEffect}
          onEnterArchive={() => navigateWithTransition('/projects')}
          onWhoAmI={() => navigateWithTransition('/about')}
          onScrollNext={scrollToAbout}
        />
        <CyberMarquee />
        <AboutPreview />
        <ProjectsPreview />
        <SkillsPreview />
        <ExperiencePreview />
        <CertificationsPreview />
        <ContactPreview reducedMotion={quality.reducedMotion} />
      </div>
    </div>
  );
}
