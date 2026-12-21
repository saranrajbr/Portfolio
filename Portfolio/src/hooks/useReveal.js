import { useEffect, useRef, useState } from 'react';

function getInitialVisible() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return true;
  if (!('IntersectionObserver' in window)) return true;
  return false;
}

export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(getInitialVisible);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return undefined;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px', ...options }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [options, visible]);

  return [ref, visible];
}
