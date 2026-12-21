/**
 * Phase 2 interface placeholder.
 * Real foreground/ambient 3D scenes are implemented in later phases.
 * Props are stable so scene modules can be swapped in without route rewrites.
 */
export default function ScenePlaceholder({ layer = 'foreground', name, note }) {
  return (
    <div
      className={`cv-scene-placeholder cv-scene-placeholder--${layer}`}
      data-scene-layer={layer}
      data-scene-name={name}
      aria-hidden="true"
    >
      <span className="cv-scene-placeholder__label">{layer}</span>
      <span className="cv-scene-placeholder__name">{name}</span>
      {note ? <span className="cv-scene-placeholder__note">{note}</span> : null}
    </div>
  );
}
