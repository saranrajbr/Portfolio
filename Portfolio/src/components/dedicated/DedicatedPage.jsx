export default function DedicatedPage({ ambient = null, className = '', children }) {
  return (
    <div className={`cv-dedicated ${className}`.trim()}>
      {ambient}
      <div className="content">{children}</div>
    </div>
  );
}
