import DedicatedSceneCanvas from './DedicatedSceneCanvas';
import { CV72_AMBIENT_TOKENS } from '../../config/animationStyle';
import { drawAmbient } from '../home/cv72Canvas';

export default function DedicatedAmbient({ reducedMotion = false, draw = drawAmbient, intensity = CV72_AMBIENT_TOKENS.intensity }) {
  const render = (args) => draw({ ...args, intensity, pointer: args.p });

  return (
    <DedicatedSceneCanvas
      id="dedicated-ambient"
      className="ambient"
      draw={render}
      reducedMotion={reducedMotion}
      drag={false}
      sensitivity={0.72}
      smoothing={7}
      returnRate={1.2}
      sxScale={0}
      syScale={0}
      observe={false}
    />
  );
}
