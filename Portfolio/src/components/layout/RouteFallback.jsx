export default function RouteFallback() {
  return (
    <div className="cv-route-fallback" role="status" aria-live="polite">
      <span className="cv-label">LOADING</span>
      <p>Decrypting destination…</p>
    </div>
  );
}
