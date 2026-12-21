import ScenePlaceholder from '../../scenes/ScenePlaceholder';

export default function LegacyPageWrapper({ title, label, scene, children }) {
  return (
    <div className="cv-page">
      <section className="cv-page-hero">
        <div className="cv-page-hero__copy">
          <p className="cv-label">{label}</p>
          <h1 className="cv-page-title">{title}</h1>
          <p className="cv-page-sub">Phase 2 foundation: existing factual content preserved. V7.2 cinematic redesign lands in upcoming phases.</p>
        </div>
        <div className="cv-page-hero__scene" aria-hidden="true">
          <ScenePlaceholder layer="foreground" name={scene.foreground} note="Foreground scene slot (Phase 5)." />
        </div>
      </section>
      <div className="cv-page-content">{children}</div>
    </div>
  );
}
