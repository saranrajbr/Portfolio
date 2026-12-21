import { useMemo } from 'react';
import { QUALITY_DEFAULTS } from '../config/motion';
import { useReducedMotionPreference } from './useReducedMotionPreference';

export function useVisualQuality() {
  const reducedMotion = useReducedMotionPreference();

  return useMemo(() => {
    const isBrowser = typeof window !== 'undefined';
    const deviceMemory = isBrowser ? navigator.deviceMemory || 4 : 4;
    const cores = isBrowser ? navigator.hardwareConcurrency || 4 : 4;
    const lowPower = deviceMemory <= 4 || cores <= 4;
    return {
      ...QUALITY_DEFAULTS,
      reducedMotion,
      lowPower,
      dprCap: QUALITY_DEFAULTS.maxDpr,
      enableForegroundScene: !reducedMotion,
      enableAmbientScene: !reducedMotion,
      transitionDurationMs: reducedMotion ? 0 : QUALITY_DEFAULTS.targetFpsDesktop ? 1900 : 1900,
    };
  }, [reducedMotion]);
}
