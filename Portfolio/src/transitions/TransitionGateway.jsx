import WarpOverlay from '../components/home/WarpOverlay';

export default function TransitionGateway({ effect, transition, children }) {
  return (
    <>
      <div
        className="cv-transition-gateway"
        data-transition={effect}
        data-phase={transition.state.phase}
        aria-hidden={transition.state.active ? 'true' : undefined}
      >
        {children}
      </div>
      <WarpOverlay state={transition.state} effect={effect} />
    </>
  );
}
