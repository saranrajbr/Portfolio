export default function DedicatedSection({ id, eyebrow, title, serif, lead, more, className = '', children }) {
  return (
    <section id={id} className={className}>
      <div className="heading">
        <div>
          {eyebrow ? <div className="micro">{eyebrow}</div> : null}
          <h2>
            {title}
            {serif ? <span className="serif">{serif}</span> : null}
          </h2>
          {lead ? <p>{lead}</p> : null}
        </div>
        {more}
      </div>
      {children}
    </section>
  );
}
