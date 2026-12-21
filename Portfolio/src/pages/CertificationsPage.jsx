import { Link } from 'react-router-dom';
import {
  DedicatedPage,
  DedicatedHero,
  DedicatedSection,
  DedicatedSceneCanvas,
  DedicatedRelatedNav,
} from '../components/dedicated';
import {
  drawCertificationAmbient,
  drawCertificationLedger,
  drawCertificationSeal,
  drawCertificationVault,
} from '../components/certifications/certificationsCanvas';
import { certifications } from '../data/certifications';
import { experience } from '../data/experience';
import { CV72_AMBIENT_TOKENS } from '../config/animationStyle';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import '../styles/certifications.css';

const featured = certifications.find((cert) => cert.id === 10) || certifications[certifications.length - 1];
const matchedCertificate = featured?.link === experience.certificate.pdf ? experience.certificate : null;
const sourceCount = certifications.length;
const linkedCount = certifications.filter((cert) => Boolean(cert.link)).length;
const bundledImageCount = certifications.filter((cert) => cert.link === experience.certificate.pdf).length;
const pad = (value) => String(value).padStart(2, '0');

const renderAmbient = (args) => drawCertificationAmbient({ ...args, intensity: CV72_AMBIENT_TOKENS.intensity });
const renderVault = (args) => drawCertificationVault(args);
const renderSeal = (args) => drawCertificationSeal(args);
const renderLedger = (args) => drawCertificationLedger({ ...args, count: sourceCount });

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function CertificationsPage() {
  const reducedMotion = useReducedMotionPreference();

  const ambient = (
    <DedicatedSceneCanvas
      id="certifications-ambient"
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

  const vault = (
    <DedicatedSceneCanvas
      id="certifications-vault"
      draw={renderVault}
      reducedMotion={reducedMotion}
      sensitivity={1.25}
      smoothing={7}
      returnRate={2.2}
      sxScale={1.4}
      syScale={1.4}
    />
  );

  const heroActions = (
    <>
      <button className="primary" type="button" onClick={() => scrollToSection('certifications-featured')}>
        Review the archive <b>↗</b>
      </button>
      <a className="ghost" href={featured.link} target="_blank" rel="noreferrer">
        Open featured credential ↗
      </a>
    </>
  );

  const related = [
    { to: '/skills', label: 'Recorded skills' },
    { to: '/experience', label: 'Field experience' },
    { to: '/about', label: 'Background' },
  ];

  return (
    <DedicatedPage className="cv-dedicated--certifications" ambient={ambient}>
      <DedicatedHero
        eyebrow="05 / SECURE VAULT"
        title={(
          <>
            <span className="certifications-title-line">PROOF OF</span>{' '}
            <span className="certifications-title-line">PROGRESS.</span>{' '}
          </>
        )}
        serif="Knowledge, documented."
        lead={`${sourceCount} source credential records, presented with their recorded titles, issuers, and existing links. ${bundledImageCount} local certificate image is matched to its own credential record; no certificate image or field has been generated.`}
        meta={`${sourceCount} records · ${linkedCount} viewing links · ${bundledImageCount} bundled image`}
        actions={heroActions}
        visual={vault}
        status={<><i /> SIMULATED VERIFICATION LAYER<br />NO LIVE CHECK</>}
        onScroll={() => scrollToSection('certifications-featured')}
        scrollLabel="OPEN THE VAULT"
      />

      <DedicatedSection
        id="certifications-featured"
        eyebrow="01 / FEATURED CREDENTIAL"
        title="One matched certificate."
        serif="Fields stay together."
        lead="The featured credential is the internship record whose source link matches the existing certificate asset. Title and issuer come from the credential record; the date, ID, and image come from the matching internship certificate record."
        more={<Link className="more" to="/experience">Review the experience record ↗</Link>}
      >
        <div className="certifications-featured-grid">
          {matchedCertificate ? (
            <article className="certifications-featured-image glass panel">
              <div className="certifications-image-head">
                <span className="micro">GENUINE CERTIFICATE IMAGE</span>
                <span className="tag">FULL IMAGE · NO CROP</span>
              </div>
              <img
                src={matchedCertificate.image}
                alt="Cybersecurity and Ethical Hacking internship completion certificate"
                loading="eager"
              />
              <p>The certificate image is shown in full. Important text is never cropped or covered by animation.</p>
            </article>
          ) : (
            <article className="certifications-featured-image glass panel">
              <span className="micro">NO MATCHED LOCAL IMAGE</span>
              <p>The source credential link does not match a bundled certificate asset.</p>
            </article>
          )}

          <div className="certifications-featured-detail glass panel">
            <span className="micro">{featured.issuer}</span>
            <h3>{featured.title}</h3>
            <dl className="certifications-featured-facts">
              <div><dt>Issuer</dt><dd>{featured.issuer}</dd></div>
              <div><dt>Issue date</dt><dd>{matchedCertificate?.issued || 'Not recorded in source data'}</dd></div>
              <div><dt>Credential ID</dt><dd>{matchedCertificate?.id || 'Not recorded in source data'}</dd></div>
              <div><dt>Source link</dt><dd>{featured.link}</dd></div>
            </dl>
            <a className="certifications-cta" href={featured.link} target="_blank" rel="noreferrer">
              View credential ↗
            </a>
          </div>

          <div className="certifications-seal-slot scene-slot glass">
            <DedicatedSceneCanvas
              id="certifications-seal"
              draw={renderSeal}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">CREDENTIAL FIELD / SOURCE MATCH</span>
              <span>SIMULATED VERIFICATION VIEW</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="certifications-archive"
        eyebrow="02 / COMPLETE ARCHIVE"
        title="Every recorded credential."
        serif="Nothing added."
        lead={`All ${sourceCount} source records appear below with each exact title, issuer, and existing viewing link. Date and credential ID are shown only where a matching source record provides them.`}
      >
        <div className="certifications-archive-list">
          {certifications.map((cert, index) => {
            const detail = cert.link === experience.certificate.pdf ? experience.certificate : null;
            return (
              <article
                className="certifications-archive-row glass panel"
                key={cert.id}
                data-cert-id={cert.id}
                data-title={cert.title}
                data-issuer={cert.issuer}
                data-date={detail?.issued || ''}
                data-credential-id={detail?.id || ''}
                data-link={cert.link}
                data-image={detail?.image || ''}
              >
                <span className="certifications-archive-index">{pad(index + 1)}</span>
                <div className="certifications-archive-image">
                  {detail ? (
                    <img src={detail.image} alt={`${cert.title} certificate image`} loading="lazy" />
                  ) : (
                    <span>No bundled image in source data</span>
                  )}
                </div>
                <div className="certifications-archive-copy">
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  <dl>
                    <div><dt>Issued</dt><dd>{detail?.issued || 'Not recorded in source data'}</dd></div>
                    <div><dt>Credential ID</dt><dd>{detail?.id || 'Not recorded in source data'}</dd></div>
                  </dl>
                </div>
                <a className="certifications-archive-link" href={cert.link} target="_blank" rel="noreferrer">
                  View record ↗
                </a>
              </article>
            );
          })}
        </div>
      </DedicatedSection>

      <DedicatedSection
        id="certifications-scope"
        eyebrow="RECORD SCOPE"
        title="Only what the source holds."
        serif="No invented proof."
        lead="The decorative verification layer is simulated. It does not check an issuer, score a credential, or add a status that is absent from the portfolio data."
      >
        <div className="certifications-scope-grid">
          <div className="certifications-scope-card glass panel">
            <span className="micro">PRESENT IN SOURCE</span>
            <h3>What is shown</h3>
            <ul>
              <li>{sourceCount} credential records</li>
              <li>{linkedCount} existing viewing links</li>
              <li>{bundledImageCount} matched local certificate image</li>
              <li>One recorded issue date and credential ID</li>
            </ul>
          </div>
          <div className="certifications-scope-card glass panel">
            <span className="micro">NOT CLAIMED</span>
            <h3>What is not shown</h3>
            <ul>
              <li>No generated certificate images</li>
              <li>No invented dates or credential IDs</li>
              <li>No verification percentages or issuer status</li>
              <li>No fields combined from different records</li>
            </ul>
          </div>
          <div className="certifications-ledger-slot scene-slot glass">
            <DedicatedSceneCanvas
              id="certifications-ledger"
              draw={renderLedger}
              reducedMotion={reducedMotion}
              sensitivity={1.2}
              smoothing={8}
              returnRate={2.4}
              sxScale={1}
              syScale={1}
            />
            <div className="scene-caption">
              <span className="micro">SOURCE LEDGER / LOCAL DATA</span>
              <span>ABSTRACT RECORD VIEW</span>
            </div>
          </div>
        </div>
      </DedicatedSection>

      <DedicatedRelatedNav items={related} label="Related portfolio pages" />
    </DedicatedPage>
  );
}
