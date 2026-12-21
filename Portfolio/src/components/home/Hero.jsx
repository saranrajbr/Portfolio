import CyberPhantom from './CyberPhantom';
import { TRANSITION_EFFECTS } from '../../config/motion';

export default function Hero({ reducedMotion, transitionEffect, onTransitionEffectChange, onEnterArchive, onWhoAmI, onScrollNext }) {
  return (
    <div className="hero">
      <CyberPhantom className="hero-visual" reducedMotion={reducedMotion} />
      <div className="shade" />
      <div className="status"><i /> ENCRYPTED ENVIRONMENT<br />AUTHORIZED SECURITY RESEARCH</div>
      <div className="copy">
        <div className="micro">CYBERSECURITY / PORTFOLIO 2026</div>
        <h1>
          <span className="name-line">SARAN</span>{' '}
          <span className="name-line">RAJ B R<span style={{ color: '#b4e9ca' }}>.</span></span>
          <span className="serif">
            <span className="tagline-line">Beyond</span>{' '}
            <span className="tagline-line">the surface.</span>
          </span>
        </h1>
        <p>Exploring vulnerabilities, investigating digital threats and understanding the hidden architecture of cybersecurity.</p>
        <div className="hero-actions">
          <button className="primary" type="button" onClick={onEnterArchive}>Enter the archive <b>↗</b></button>
          <button className="ghost" type="button" onClick={onWhoAmI}>Who am I? ↗</button>
        </div>
      </div>

      <div className="fxcontrol" aria-label="Transition effect control">
        <span>FX:</span>
        <select value={transitionEffect} onChange={(e) => onTransitionEffectChange(e.target.value)} aria-label="Transition preference">
          {TRANSITION_EFFECTS.map((effect) => <option key={effect.id} value={effect.id}>{effect.label}</option>)}
        </select>
        <span aria-hidden="true">◈</span>
      </div>

      <button className="scrollcue" type="button" onClick={onScrollNext}>EXPLORE BELOW <b>↓</b></button>
    </div>
  );
}
