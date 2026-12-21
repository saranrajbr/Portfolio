import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRANSITION_DURATION_MS } from '../config/motion';
import {
  destinationLabel,
  isModifiedClick,
  isSameRoute,
  parseRouteTarget,
  routeFromAnchor,
  routeFromLocation,
} from './transitionNavigation';

const COVER_SWAP_MS = 950;
const ARRIVAL_MS = 1250;
const MAX_READY_WAIT_MS = 4500;
const IDLE_STATE = {
  active: false,
  phase: 'idle',
  destination: '',
  to: '',
  startedAt: 0,
  duration: TRANSITION_DURATION_MS,
};

export function useRouteTransition({ effect, reducedMotion, onNavigationStart }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = useState(IDLE_STATE);
  const locationRef = useRef(location);
  const navigateRef = useRef(navigate);
  const effectRef = useRef(effect);
  const reducedRef = useRef(reducedMotion);
  const callbackRef = useRef(onNavigationStart);
  const activeRef = useRef(false);
  const pendingRef = useRef(null);
  const timersRef = useRef(new Set());
  const scrollPositionsRef = useRef(new Map());
  const lockRef = useRef(null);

  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    effectRef.current = effect;
  }, [effect]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    callbackRef.current = onNavigationStart;
  }, [onNavigationStart]);

  const schedule = useCallback((callback, delay) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      callback();
    }, delay);
    timersRef.current.add(id);
    return id;
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current.clear();
  }, []);

  const lockBackground = useCallback(() => {
    if (lockRef.current) return;
    const elements = Array.from(document.querySelectorAll('.cv-skip-link, .cv-header, .cv-main, .cv-footer, .cv-explore'));
    const inertState = elements.map((element) => [element, element.hasAttribute('inert')]);
    elements.forEach((element) => element.setAttribute('inert', ''));
    const lock = { overflow: document.body.style.overflow, inertState, timer: 0 };
    lockRef.current = lock;
    const applyLock = () => {
      if (lockRef.current === lock) document.body.style.overflow = 'hidden';
    };
    window.requestAnimationFrame(applyLock);
    lock.timer = window.setTimeout(applyLock, 0);
  }, []);

  const unlockBackground = useCallback(() => {
    const lock = lockRef.current;
    if (!lock) return;
    lockRef.current = null;
    window.clearTimeout(lock.timer);
    lock.inertState.forEach(([element, hadInert]) => {
      if (!hadInert) element.removeAttribute('inert');
    });
    document.body.style.overflow = lock.overflow;
    window.requestAnimationFrame(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    });
  }, []);

  const applyScroll = useCallback((pending) => {
    const restored = pending.history === 'pop' && pending.targetKey
      ? scrollPositionsRef.current.get(pending.targetKey)
      : 0;
    window.scrollTo({ top: Number.isFinite(restored) ? restored : 0, left: 0, behavior: 'auto' });
    if (!pending.hash) return;
    try {
      const id = decodeURIComponent(pending.hash.replace(/^#/, ''));
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    } catch {
      document.getElementById(pending.hash.replace(/^#/, ''))?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const finish = useCallback(() => {
    if (!activeRef.current || !pendingRef.current) return;
    const pending = pendingRef.current;
    if (!pending.scrollApplied) {
      applyScroll(pending);
      pending.scrollApplied = true;
    }
    pendingRef.current = null;
    activeRef.current = false;
    clearTimers();
    setState((current) => ({ ...current, active: false, phase: 'idle' }));
    unlockBackground();
    window.dispatchEvent(new CustomEvent('cv72:transition-complete', {
      detail: { to: pending.to, history: pending.history, duration: TRANSITION_DURATION_MS },
    }));
  }, [applyScroll, clearTimers, unlockBackground]);

  const waitForReady = useCallback((pending) => {
    if (pending.ready) return;
    const check = () => {
      if (!activeRef.current || pendingRef.current !== pending) return;
      if (document.querySelector('.cv-route-fallback') && performance.now() - pending.startedAt < MAX_READY_WAIT_MS) {
        schedule(check, 50);
        return;
      }
      pending.ready = true;
      applyScroll(pending);
      pending.scrollApplied = true;
      const elapsed = performance.now() - pending.startedAt;
      schedule(() => finish(), Math.max(180, TRANSITION_DURATION_MS - elapsed));
    };
    check();
  }, [applyScroll, finish, schedule]);

  const beginTransition = useCallback((value, options = {}) => {
    const target = typeof value === 'string' ? parseRouteTarget(value) : value;
    if (!target) return false;
    const current = locationRef.current;
    const currentRoute = {
      pathname: current.pathname,
      search: current.search,
      hash: current.hash,
    };
    if (!options.force && isSameRoute(target, currentRoute)) return false;

    if (activeRef.current) {
      clearTimers();
      pendingRef.current = null;
      activeRef.current = false;
      unlockBackground();
      setState(IDLE_STATE);
    }

    callbackRef.current?.();

    if (reducedRef.current) {
      navigateRef.current(target.to, { replace: options.history === 'replace' });
      return true;
    }

    const startedAt = performance.now();
    const pending = {
      ...target,
      history: options.history || 'push',
      skipNavigate: Boolean(options.skipNavigate),
      startedAt,
      fromKey: current.key,
      targetKey: null,
      ready: false,
      scrollApplied: false,
      scrollY: window.scrollY,
    };
    scrollPositionsRef.current.set(current.key, pending.scrollY);
    activeRef.current = true;
    pendingRef.current = pending;
    setState({
      active: true,
      phase: 'cover',
      destination: destinationLabel(target),
      to: target.to,
      startedAt,
      duration: TRANSITION_DURATION_MS,
    });
    lockBackground();
    window.dispatchEvent(new CustomEvent('cv72:transition-start', {
      detail: {
        to: target.to,
        history: pending.history,
        effect: effectRef.current,
        scrollY: pending.scrollY,
      },
    }));

    schedule(() => {
      if (!activeRef.current || pendingRef.current !== pending) return;
      if (!pending.skipNavigate) {
        navigateRef.current(target.to, { replace: pending.history === 'replace' });
      }
      setState((currentState) => currentState.active ? { ...currentState, phase: 'covered' } : currentState);
    }, COVER_SWAP_MS);

    schedule(() => {
      if (!activeRef.current || pendingRef.current !== pending) return;
      setState((currentState) => currentState.active ? { ...currentState, phase: 'arrival' } : currentState);
    }, ARRIVAL_MS);

    return true;
  }, [clearTimers, lockBackground, schedule, unlockBackground]);

  const navigateWithTransition = useCallback((to, options = {}) => beginTransition(to, options), [beginTransition]);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || isModifiedClick(event) || activeRef.current) return;
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      const target = routeFromAnchor(anchor);
      if (!target) return;
      if (isSameRoute(target, {
        pathname: locationRef.current.pathname,
        search: locationRef.current.search,
        hash: locationRef.current.hash,
      })) return;
      event.preventDefault();
      event.stopPropagation();
      beginTransition(target.to, { history: 'push' });
    };

    const onPopState = () => {
      const target = routeFromLocation(window.location);
      if (!target) return;
      const started = beginTransition(target.to, { history: 'pop', skipNavigate: true, force: true });
      if (!started || !pendingRef.current) return;
      const current = locationRef.current;
      if (isSameRoute(target, {
        pathname: current.pathname,
        search: current.search,
        hash: current.hash,
      })) {
        pendingRef.current.targetKey = current.key;
        waitForReady(pendingRef.current);
      }
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState, true);
      clearTimers();
      unlockBackground();
    };
  }, [beginTransition, clearTimers, unlockBackground, waitForReady]);

  useEffect(() => {
    const pending = pendingRef.current;
    if (!pending || !activeRef.current) return;
    if (pending.targetKey && pending.targetKey !== location.key) return;
    pending.targetKey = location.key;
    waitForReady(pending);
  }, [location.key, waitForReady]);

  return useMemo(() => ({ state, navigateWithTransition }), [state, navigateWithTransition]);
}
