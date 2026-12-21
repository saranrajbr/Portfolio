import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ onOpenExplore }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Prototype behavior: hide after 100px scroll, restore near top.
      setHidden(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`cv-header ${hidden ? 'is-hidden' : ''}`}>
      <div className="cv-header__inner">
        <Link to="/" className="cv-brand" aria-label="Cyberverse home">
          <span className="cv-brand__badge" aria-hidden="true">⟡</span>
          <span>
            <strong className="cv-brand__mark">SR / CYBERVERSE</strong>
            <small className="cv-brand__micro">INTO THE UNDERGROUND</small>
          </span>
        </Link>

        <nav className="cv-nav-capsule" aria-label="Primary">
          <NavLink to="/projects" className={({ isActive }) => `cv-nav-capsule__link${isActive ? ' is-active' : ''}`}>
            Work ↗
          </NavLink>
          <button type="button" className="cv-nav-capsule__explore" onClick={onOpenExplore} aria-haspopup="dialog">
            Explore &nbsp; ⊞
          </button>
        </nav>
      </div>
    </header>
  );
}
