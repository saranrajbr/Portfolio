import { createContext, useContext } from 'react';

export const TransitionContext = createContext(null);

export function useRouteTransition() {
  const value = useContext(TransitionContext);
  if (!value) throw new Error('useRouteTransition must be used inside TransitionContext');
  return value;
}
