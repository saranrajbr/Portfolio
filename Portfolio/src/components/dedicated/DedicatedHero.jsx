export default function DedicatedHero({ eyebrow, title, serif, lead, meta, actions, visual, status, onScroll, scrollLabel = 'EXPLORE BELOW' }) {
  return (
    <div className="hero">
      {visual ? <div className="hero-visual" aria-hidden="true">{visual}</div> : null}
      <div className="shade" aria-hidden="true" />
      {status ? <div className="status">{status}</div> : null}
      <div className="copy">
        {eyebrow ? <div className="micro">{eyebrow}</div> : null}
        <h1>
          {title}
          {serif ? <span className="serif">{serif}</span> : null}
        </h1>
        {lead ? <p>{lead}</p> : null}
        {meta ? <div className="micro">{meta}</div> : null}
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
      {onScroll ? (
        <button className="scrollcue" type="button" onClick={onScroll}>
          {scrollLabel} <b aria-hidden="true">↓</b>
        </button>
      ) : null}
    </div>
  );
}
