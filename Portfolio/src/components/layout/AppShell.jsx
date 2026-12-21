import { Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import ExploreMenu from './ExploreMenu';
import Footer from './Footer';
import RouteFallback from './RouteFallback';
import ScenePlaceholder from '../../scenes/ScenePlaceholder';
import TransitionGateway from '../../transitions/TransitionGateway';
import { TransitionContext } from '../../transitions/TransitionContext';
import { useRouteTransition } from '../../transitions/useRouteTransition';
import { DEFAULT_TRANSITION_EFFECT, ROUTE_SCENE_MAP, TRANSITION_EFFECTS } from '../../config/motion';
import { useVisualQuality } from '../../hooks/useVisualQuality';

const TRANSITION_STORAGE_KEY = 'cv72:transition-effect';

const KNOWN_ROUTES = new Set([
  '/',
  '/about',
  '/projects',
  '/skills',
  '/experience',
  '/certifications',
  '/contact',
  '/home',
]);

function resolveScene(routePath) {
  if (routePath.startsWith('/projects/')) return ROUTE_SCENE_MAP['/projects/:slug'];
  return ROUTE_SCENE_MAP[routePath] || ROUTE_SCENE_MAP['/'];
}

function readStoredTransitionEffect() {
  try {
    const stored = window.localStorage.getItem(TRANSITION_STORAGE_KEY);
    return TRANSITION_EFFECTS.some((item) => item.id === stored) ? stored : DEFAULT_TRANSITION_EFFECT;
  } catch {
    return DEFAULT_TRANSITION_EFFECT;
  }
}

export default function AppShell() {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [transitionEffect, setTransitionEffect] = useState(readStoredTransitionEffect);
  const location = useLocation();
  const quality = useVisualQuality();

  useEffect(() => {
    try {
      window.localStorage.setItem(TRANSITION_STORAGE_KEY, transitionEffect);
    } catch {
      return undefined;
    }
    return undefined;
  }, [transitionEffect]);
  const closeExplore = useCallback(() => setExploreOpen(false), []);
  const transition = useRouteTransition({
    effect: transitionEffect,
    reducedMotion: quality.reducedMotion,
    onNavigationStart: closeExplore,
  });

  const pathname = location.pathname.length > 1 ? location.pathname.replace(/\/+$/, '') : location.pathname;
  const scene = resolveScene(pathname);
  const isHome = pathname === '/';
  const isNotFoundRoute = !KNOWN_ROUTES.has(pathname) && !pathname.startsWith('/projects/');
  const hasCustomAmbient = pathname === '/about'
    || pathname === '/skills'
    || pathname === '/experience'
    || pathname === '/certifications'
    || pathname === '/contact'
    || pathname.startsWith('/projects')
    || isNotFoundRoute;

  const outletContext = {
    ...transition,
    transitionEffect,
    setTransitionEffect,
    quality,
    scene,
  };

  return (
    <TransitionContext.Provider value={transition}>
      <div
        className={`cv-app ${isHome ? 'cv-app--home' : ''}`}
        data-transition={transitionEffect}
        data-transition-state={transition.state.phase}
        data-transition-destination={transition.state.active ? transition.state.destination : ''}
        data-reduced-motion={quality.reducedMotion ? 'true' : 'false'}
      >
        <a className="cv-skip-link" href="#main-content">Skip to content</a>

        {!isHome && !hasCustomAmbient && (
          <div className="cv-ambient-layer" aria-hidden="true">
            <ScenePlaceholder layer="ambient" name={scene.ambient} note="Phase 2 interface placeholder (no WebGL scene mounted)." />
          </div>
        )}

        <Header key={location.pathname} onOpenExplore={() => setExploreOpen(true)} />
        <ExploreMenu
          open={exploreOpen}
          onClose={closeExplore}
          transitionEffect={transitionEffect}
          onTransitionEffectChange={setTransitionEffect}
        />

        <div className="cv-page-frame">
          <TransitionGateway effect={transitionEffect} transition={transition}>
            <main id="main-content" className="cv-main" tabIndex={-1}>
              <Suspense fallback={<RouteFallback />}>
                <Outlet context={outletContext} />
              </Suspense>
            </main>
          </TransitionGateway>
          <Footer />
        </div>

        <div className="cv-transition-live" role="status" aria-live="polite">
          {transition.state.active ? `Navigating to ${transition.state.destination}` : ''}
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
