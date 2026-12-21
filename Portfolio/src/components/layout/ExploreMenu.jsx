import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_DESTINATIONS } from '../../config/navigation';
import { TRANSITION_EFFECTS } from '../../config/motion';

export default function ExploreMenu({ open, onClose, transitionEffect, onTransitionEffectChange }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
    focusables?.[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement && !previous.hasAttribute('inert')) previous.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="cv-explore" role="dialog" aria-modal="true" aria-label="Explore destinations" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cv-explore__panel" ref={panelRef}>
        <div className="cv-explore__top">
          <div>
            <p className="cv-label">CYBERVERSE / NETWORK DIRECTORY</p>
            <h2 className="cv-explore__title">Choose your destination.</h2>
          </div>
          <button type="button" className="cv-explore__close" onClick={onClose} aria-label="Close menu">×</button>
        </div>

        <p className="cv-label">PAGE TRANSITION EFFECT</p>
        <div className="cv-explore__fx-list" role="radiogroup" aria-label="Transition effect">
          {TRANSITION_EFFECTS.map((effect) => (
            <label key={effect.id} className={`cv-fx-option ${transitionEffect === effect.id ? 'is-active' : ''}`}>
              <input
                type="radio"
                name="transition-effect"
                value={effect.id}
                checked={transitionEffect === effect.id}
                onChange={() => onTransitionEffectChange(effect.id)}
              />
              <span className="cv-fx-option__name">{effect.label}</span>
            </label>
          ))}
        </div>

        <div className="cv-explore__grid">
          {NAV_DESTINATIONS.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `cv-explore__item ${isActive ? 'is-active' : ''}`}
              onClick={onClose}
            >
              <span className="cv-explore__index">0{index} / {item.note}</span>
              <span className="cv-explore__label">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}
