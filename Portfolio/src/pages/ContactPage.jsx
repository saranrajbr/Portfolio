import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  drawChannelBoundary,
  drawCollaborationSignal,
  drawContactAmbient,
  drawContactPortalExpanded,
} from '../components/contact/contactCanvas';
import emailIcon from '../assets/Contactgreen.png';
import phoneIcon from '../assets/phone.png';
import locationIcon from '../assets/location.png';
import linkedinIcon from '../assets/linkedin.png';
import githubIcon from '../assets/github.png';
import twitterIcon from '../assets/twitter.png';
import instagramIcon from '../assets/instagram.png';
import facebookIcon from '../assets/facebook.png';
import tryhackmeIcon from '../assets/tryhackme.png';
import resumeFile from '../assets/resume_saran_raj_b_r.png';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/contact.css';

const EMAIL = 'saranrajbr63@gmail.com';
const PHONE = '+91 7826809233';
const LOCATION = 'Chennai, India';
const RESUME_DOWNLOAD = 'Saran_Raj_B_R_Resume.png';

const directChannels = [
  {
    id: 'email',
    label: 'EMAIL',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: emailIcon,
    external: false,
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: PHONE,
    href: 'tel:+917826809233',
    icon: phoneIcon,
    external: false,
  },
  {
    id: 'location',
    label: 'LOCATION',
    value: LOCATION,
    href: null,
    icon: locationIcon,
    external: false,
  },
];

const professionalChannels = [
  {
    id: 'github',
    label: 'GITHUB',
    value: 'github.com/saranrajbr',
    href: 'https://github.com/saranrajbr',
    icon: githubIcon,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'linkedin.com/in/saran-raj-b-r-04913932b',
    href: 'https://www.linkedin.com/in/saran-raj-b-r-04913932b',
    icon: linkedinIcon,
    external: true,
  },
  {
    id: 'twitter',
    label: 'TWITTER',
    value: 'x.com/saranrajbr',
    href: 'https://x.com/saranrajbr',
    icon: twitterIcon,
    external: true,
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: 'instagram.com/saranrajbr',
    href: 'https://www.instagram.com/saranrajbr',
    icon: instagramIcon,
    external: true,
  },
  {
    id: 'facebook',
    label: 'FACEBOOK',
    value: 'facebook.com/share/1CSRrVkdzi/',
    href: 'https://www.facebook.com/share/1CSRrVkdzi/',
    icon: facebookIcon,
    external: true,
  },
  {
    id: 'tryhackme',
    label: 'TRYHACKME',
    value: 'tryhackme.com/p/saranrajbr',
    href: 'https://tryhackme.com/p/saranrajbr',
    icon: tryhackmeIcon,
    external: true,
  },
];

const allChannels = [...directChannels, ...professionalChannels];
const linkCount = allChannels.filter((item) => item.href).length;
const pad = (value) => String(value).padStart(2, '0');

const renderAmbient = (args) => drawContactAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderPortal = (args) => drawContactPortalExpanded(args);
const renderCollaboration = (args) => drawCollaborationSignal(args);
const renderBoundary = (args) => drawChannelBoundary(args);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ChannelRow({ channel, index }) {
  const body = (
    <>
      <span className="contact-channel-index">{pad(index + 1)}</span>
      <span className="contact-channel-icon">
        <img src={channel.icon} alt="" loading="lazy" />
      </span>
      <span className="contact-channel-copy">
        <span className="micro">{channel.label}</span>
        <span className="contact-channel-value">{channel.value}</span>
      </span>
      <span className="contact-channel-action" aria-hidden="true">{channel.href ? '↗' : '—'}</span>
    </>
  );

  const data = {
    'data-contact-id': channel.id,
    'data-contact-label': channel.label,
    'data-contact-value': channel.value,
    'data-contact-href': channel.href || '',
  };

  if (!channel.href) {
    return (
      <article className="contact-channel-row is-static glass panel" {...data}>
        {body}
      </article>
    );
  }

  return (
    <a
      className="contact-channel-row glass panel"
      href={channel.href}
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noreferrer' : undefined}
      {...data}
    >
      {body}
    </a>
  );
}

export default function ContactPage() {
  const reducedMotion = useReducedMotionPreference();

  const ambient = (
    <DedicatedSceneCanvas
      id="contact-ambient"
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

  const portal = (
    <DedicatedSceneCanvas
      id="contact-portal"
      draw={renderPortal}
      reducedMotion={reducedMotion}
      sensitivity={1.3}
      smoothing={8}
      returnRate={2.4}
      sxScale={1.5}
      syScale={1.5}
    />
  );

  const collaborationVisual = (
    <DedicatedSceneCanvas
      id="contact-collaboration"
      draw={renderCollaboration}
      reducedMotion={reducedMotion}
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1}
      syScale={1}
    />
  );

  const boundaryVisual = (
    <DedicatedSceneCanvas
      id="contact-boundary"
      draw={renderBoundary}
      reducedMotion={reducedMotion}
      sensitivity={1.2}
      smoothing={8}
      returnRate={2.4}
      sxScale={1}
      syScale={1}
    />
  );

  const heroActions = (
    <>
      <button className="primary" type="button" onClick={() => scrollToSection('contact-channels')}>
        Open the channels <b>↗</b>
      </button>
      <a className="ghost" href={`mailto:${EMAIL}`}>Email directly ↗</a>
    </>
  );

  const related = [
    { to: '/about', label: 'Background' },
    { to: '/projects', label: 'Selected work' },
    { to: '/experience', label: 'Field experience' },
  ];

  return (
    <DedicatedPage className="cv-dedicated--contact" ambient={ambient}>
      <DedicatedHero
        eyebrow="06 / SECURE CHANNEL"
        title={(
          <>
            <span className="contact-title-line">ESTABLISH A</span>{' '}
            <span className="contact-title-line">CONNECTION.</span>{' '}
          </>
        )}
        serif="Open to opportunities."
        lead="Open to cybersecurity opportunities, professional connections, and collaboration. Interested in cybersecurity, security research, AI, or building useful technology? Let's connect."
        meta={`${linkCount} source links · 1 resume download · ${LOCATION.toUpperCase()}`}
        actions={heroActions}
        visual={portal}
        status={<>DECORATIVE RELAY VIEW<br />NOT AN ANONYMOUS CHANNEL</>}
        onScroll={() => scrollToSection('contact-channels')}
        scrollLabel="OPEN CHANNELS"
      />

      <DedicatedSection
        id="contact-channels"
        eyebrow="01 / EXISTING CHANNELS"
        title="Choose a channel."
        serif="No form."
        lead="Every contact option below is already present in the portfolio. Email, phone, location, professional profiles, and the resume download are preserved here without adding new contact information."
        more={<a className="more" href={resumeFile} download={RESUME_DOWNLOAD}>Download resume ↗</a>}
      >
        <div className="contact-channels-grid">
          <div className="contact-channel-groups">
            <div className="contact-channel-group">
              <div className="contact-channel-group-head">
                <span className="micro">DIRECT LINES</span>
                <span>{directChannels.filter((item) => item.href).length} links · 1 location</span>
              </div>
              <div className="contact-channel-list">
                {directChannels.map((channel, index) => (
                  <ChannelRow channel={channel} index={index} key={channel.id} />
                ))}
              </div>
            </div>

            <div className="contact-channel-group">
              <div className="contact-channel-group-head">
                <span className="micro">PROFESSIONAL PROFILES</span>
                <span>{professionalChannels.length} existing links</span>
              </div>
              <div className="contact-channel-list">
                {professionalChannels.map((channel, index) => (
                  <ChannelRow channel={channel} index={index + directChannels.length} key={channel.id} />
                ))}
              </div>
            </div>
          </div>

          <aside className="contact-channel-summary glass panel">
            <span className="micro">SOURCE SCOPE</span>
            <h3>What is preserved.</h3>
            <ul>
              <li>The existing email address</li>
              <li>The existing phone number and location</li>
              <li>Six existing professional profile links</li>
              <li>The existing resume file and download name</li>
            </ul>
            <div className="contact-summary-rule" />
            <span className="micro">NOT ADDED</span>
            <p>No contact form. No new address. No new profile. No new availability claim.</p>
          </aside>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="contact-collaboration"
        eyebrow="02 / COLLABORATION SIGNAL"
        title="Build something meaningful."
        serif="Real work, clearly scoped."
        lead="I’m looking for opportunities to sharpen practical security skills through real work: assessing systems, learning from teams, and contributing to safer digital environments while continuing to build strong technical foundations."
      >
        <div className="contact-collaboration-grid">
          <div className="contact-collaboration-copy glass panel">
            <span className="micro">OPEN TO</span>
            <h3>Existing professional context.</h3>
            <ul>
              <li>Cybersecurity opportunities</li>
              <li>Professional connections</li>
              <li>Collaboration</li>
              <li>Security research, AI, and useful technology</li>
            </ul>
            <div className="contact-collaboration-actions">
              <a className="contact-inline-link" href={`mailto:${EMAIL}`}>Start with email ↗</a>
              <a className="contact-inline-link" href="https://www.linkedin.com/in/saran-raj-b-r-04913932b" target="_blank" rel="noreferrer">Open LinkedIn ↗</a>
            </div>
          </div>

          <div className="contact-collaboration-slot scene-slot glass">
            {collaborationVisual}
            <div className="scene-caption">
              <span className="micro">COLLABORATION SIGNAL / DECORATIVE</span>
              <span>NO ANONYMITY CLAIM</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="contact-boundary"
        eyebrow="VISUAL SCOPE"
        title="Decorative, not anonymous."
        serif="The channel is ordinary."
        lead="The onion-inspired layers, relay nodes, packet streams, and cryptographic rings are visual motifs. They do not make email, phone, GitHub, LinkedIn, social profiles, or the resume anonymous or encrypted."
      >
        <div className="contact-boundary-grid">
          <div className="contact-boundary-card glass panel">
            <span className="micro">WHAT THE VISUALS DO</span>
            <h3>Express the theme.</h3>
            <p>The portal and signal scenes respond to pointer and touch movement. They create atmosphere while leaving every contact detail as readable text.</p>
          </div>
          <div className="contact-boundary-card glass panel">
            <span className="micro">WHAT THE VISUALS DO NOT DO</span>
            <h3>Change the channel.</h3>
            <p>They do not encrypt messages, anonymize a profile, verify availability, or replace the existing contact routes.</p>
          </div>
          <div className="contact-boundary-slot scene-slot glass">
            {boundaryVisual}
            <div className="scene-caption">
              <span className="micro">ORDINARY CHANNEL / DECORATIVE SIGNAL</span>
              <span>TEXT REMAINS AVAILABLE</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedRelatedNav items={related} label="Related portfolio pages" />
    </DedicatedPage>
  );
}
