export const CV72_ANIMATION_COLORS = {
  obsidian: '#090B10',
  emerald: '#14372D',
  mint: '#B4E9CA',
  mintBright: '#D6FFDF',
  mintDeep: '#699C83',
  steel: '#ADC1B5',
};

export const CV72_ANIMATION_MATERIALS = {
  hood: ['#799E89', '#263E31', '#071210', '#345943', '#10281E'],
  mask: ['#183229', '#07100E', '#142A22', '#355944'],
  facet: ['#527F68', '#153629', '#37604B'],
  portal: ['#204A37', '#0C241B', '#173C2E', '#63A982'],
  glass: 'rgba(20, 55, 45, 0.42)',
};

export const CV72_ANIMATION_STROKES = {
  primary: 'rgba(180, 233, 202, 0.68)',
  secondary: 'rgba(143, 223, 173, 0.42)',
  tertiary: 'rgba(111, 156, 131, 0.24)',
  highlight: 'rgba(214, 255, 223, 0.82)',
  hairline: 0.8,
  fine: 1,
  standard: 1.4,
  accent: 2,
};

export const CV72_ANIMATION_GLOW = {
  eyeBlur: 12,
  coreBlur: 16,
  signalBlur: 9,
  color: 'rgba(180, 233, 202, 0.55)',
  brightColor: 'rgba(214, 255, 223, 0.72)',
};

export const CV72_ANIMATION_MOTION = {
  rotationSpeed: 0.14,
  slowRotation: 0.055,
  floatAmplitude: 0.05,
  perspectiveStrength: 5,
  timeScale: 1.08,
  particleOpacity: 0.38,
};

export const CV72_AMBIENT_TOKENS = {
  intensity: 0.42,
  streamCount: 84,
  streamSpeeds: [0.035, 0.058, 0.086, 0.125],
  streamGlyphs: ['0', '1', 'A', 'F', '3', 'C', '7', 'D'],
  networkNodeCount: 24,
  terrainRows: 13,
  terrainColumns: 19,
  particleCount: 44,
};

export function cv72Rgba(hex, alpha) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const n = Number.parseInt(full, 16);
  const a = Math.max(0, Math.min(1, alpha));
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
