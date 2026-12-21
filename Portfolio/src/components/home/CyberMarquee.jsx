const ITEMS = ['ETHICAL HACKING', 'CYBER INTELLIGENCE', 'DIGITAL FORENSICS', 'PENETRATION TESTING'];

export default function CyberMarquee() {
  const text = ITEMS.join(' \u00A0 ⟡ \u00A0 ');
  return (
    <div className="ticker" aria-label="Cybersecurity disciplines">
      <div>{text} &nbsp; ⟡ &nbsp; {text} &nbsp; ⟡ &nbsp;</div>
    </div>
  );
}
