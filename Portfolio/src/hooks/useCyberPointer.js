import { useCallback, useEffect, useMemo, useRef } from 'react';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function useCyberPointer({
  id,
  targetRef,
  surfaceRef = null,
  enabled = true,
  drag = true,
  sensitivity = 1,
  smoothing = 8,
  returnRate = 2.2,
  useParentSurface = false,
}) {
  const stateRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    dragX: 0,
    dragY: 0,
    velocityX: 0,
    velocityY: 0,
    hover: 0,
    targetHover: 0,
    down: false,
    dragging: false,
    scrollCancel: false,
    pulse: 0,
    moved: 0,
    pointerType: 'mouse',
    startClientX: 0,
    startClientY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastAt: 0,
    interactive: enabled,
  });

  const sample = useCallback((delta = 0) => {
    const state = stateRef.current;
    const dt = Math.min(0.05, Math.max(0, delta));
    const smooth = 1 - Math.exp(-dt * smoothing);
    const returning = 1 - Math.exp(-dt * returnRate);

    if (!state.down) {
      state.dragX = (state.dragX + state.velocityX * dt) * (1 - returning * 0.55);
      state.dragY = (state.dragY + state.velocityY * dt) * (1 - returning * 0.55);
      const decay = Math.exp(-dt * 3.4);
      state.velocityX *= decay;
      state.velocityY *= decay;
      state.targetX += (0 - state.targetX) * returning;
      state.targetY += (0 - state.targetY) * returning;
    }

    state.x += (clamp(state.targetX + state.dragX, -1.7, 1.7) - state.x) * smooth;
    state.y += (clamp(state.targetY + state.dragY, -1.7, 1.7) - state.y) * smooth;
    state.hover += (state.targetHover - state.hover) * smooth;
    state.pulse *= Math.exp(-dt * 2.7);
    return state;
  }, [returnRate, smoothing]);

  useEffect(() => {
    const state = stateRef.current;
    state.interactive = enabled;

    if (import.meta.env.DEV) {
      const debug = window.__cv72CyberDebug || (window.__cv72CyberDebug = {});
      debug[id] = state;
    }

    if (!enabled) {
      state.x = 0;
      state.y = 0;
      state.targetX = 0;
      state.targetY = 0;
      state.dragX = 0;
      state.dragY = 0;
      state.velocityX = 0;
      state.velocityY = 0;
      state.hover = 0;
      state.targetHover = 0;
      state.pulse = 0;
      state.down = false;
      state.dragging = false;
      state.scrollCancel = false;
      return () => {
        if (import.meta.env.DEV && window.__cv72CyberDebug?.[id] === state) delete window.__cv72CyberDebug[id];
      };
    }

    const resolveSurface = () => {
      if (surfaceRef && typeof surfaceRef.addEventListener === 'function') return surfaceRef;
      if (surfaceRef?.current && typeof surfaceRef.current.addEventListener === 'function') return surfaceRef.current;
      if (useParentSurface && targetRef?.current?.parentElement) return targetRef.current.parentElement;
      return window;
    };

    const rectOf = () => targetRef?.current?.getBoundingClientRect()
      || { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

    const surface = resolveSurface();

    const pointInside = (event, pad = 0) => {
      const rect = rectOf();
      return event.clientX >= rect.left - pad && event.clientX <= rect.right + pad && event.clientY >= rect.top - pad && event.clientY <= rect.bottom + pad;
    };

    const onMove = (event) => {
      if (!targetRef?.current) return;
      const rect = rectOf();
      const inside = pointInside(event, 24);
      const x = clamp(((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1.2, 1.2);
      const y = clamp(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1, -1.2, 1.2);
      state.targetX = x;
      state.targetY = y;
      state.targetHover = inside ? 1 : 0;

      if (state.down && drag && !state.scrollCancel) {
        const now = event.timeStamp || performance.now();
        const elapsed = Math.max(8, Math.min(64, now - (state.lastAt || now)));
        const deltaX = event.clientX - state.lastClientX;
        const deltaY = event.clientY - state.lastClientY;

        if (state.pointerType === 'touch' && Math.abs(event.clientY - state.startClientY) > Math.abs(event.clientX - state.startClientX) * 1.35) {
          state.scrollCancel = true;
          state.down = false;
          state.dragging = false;
          state.velocityX = 0;
          state.velocityY = 0;
          state.targetHover = 0;
        } else {
          const normalizedX = (deltaX / Math.max(1, rect.width)) * 2 * sensitivity;
          const normalizedY = (deltaY / Math.max(1, rect.height)) * 2 * sensitivity;
          state.dragX = clamp(state.dragX + normalizedX, -1.4, 1.4);
          state.dragY = clamp(state.dragY + normalizedY, -1.4, 1.4);
          state.velocityX = clamp(normalizedX / (elapsed / 16), -0.09, 0.09);
          state.velocityY = clamp(normalizedY / (elapsed / 16), -0.09, 0.09);
          state.moved += Math.hypot(deltaX, deltaY);
          state.dragging = state.moved > 5;
          state.lastAt = now;
        }
      }

      state.lastClientX = event.clientX;
      state.lastClientY = event.clientY;
    };

    const onDown = (event) => {
      if (!pointInside(event, 8)) return;
      state.pointerType = event.pointerType || 'mouse';
      state.down = true;
      state.dragging = false;
      state.scrollCancel = false;
      state.pulse = 0;
      state.moved = 0;
      state.velocityX = 0;
      state.velocityY = 0;
      state.startClientX = event.clientX;
      state.startClientY = event.clientY;
      state.lastClientX = event.clientX;
      state.lastClientY = event.clientY;
      state.lastAt = event.timeStamp || performance.now();
      state.targetHover = 1;
    };

    const onUp = (event) => {
      if (state.down && !state.scrollCancel && state.moved < 10) state.pulse = 1;
      state.down = false;
      state.dragging = false;
      state.scrollCancel = false;
      if (!targetRef?.current) return;
      const rect = rectOf();
      const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      state.targetHover = x >= -1.1 && x <= 1.1 && y >= -1.1 && y <= 1.1 ? 1 : 0;
      state.lastClientX = event.clientX;
      state.lastClientY = event.clientY;
    };

    const onCancel = () => {
      state.down = false;
      state.dragging = false;
      state.scrollCancel = false;
      state.velocityX = 0;
      state.velocityY = 0;
    };

    const onLeaveViewport = () => {
      state.down = false;
      state.dragging = false;
      state.scrollCancel = false;
      state.velocityX = 0;
      state.velocityY = 0;
      state.targetHover = 0;
      state.targetX = 0;
      state.targetY = 0;
    };

    surface.addEventListener('pointermove', onMove, { passive: true });
    surface.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onCancel, { passive: true });
    window.addEventListener('blur', onCancel);
    document.addEventListener('mouseleave', onLeaveViewport);

    return () => {
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('blur', onCancel);
      document.removeEventListener('mouseleave', onLeaveViewport);
      onLeaveViewport();
      if (import.meta.env.DEV && window.__cv72CyberDebug?.[id] === state) delete window.__cv72CyberDebug[id];
    };
  }, [drag, enabled, id, sensitivity, surfaceRef, targetRef, useParentSurface]);

  return useMemo(() => ({ stateRef, sample }), [sample]);
}
