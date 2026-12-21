export const TRANSITION_EFFECTS = [
  { id: 'network-warp', label: 'Network Warp', description: 'Accelerating perspective tunnel and particles.' },
  { id: 'decrypt', label: 'Decrypt', description: 'Animated hexadecimal streams and destination reveal.' },
  { id: 'digital-fracture', label: 'Digital Fracture', description: 'Geometric fragmentation and reconstruction.' },
];

export const DEFAULT_TRANSITION_EFFECT = 'network-warp';
export const TRANSITION_DURATION_MS = 1900;

export const QUALITY_DEFAULTS = {
  maxDpr: 1.5,
  targetFpsDesktop: 60,
  targetFpsMobile: 30,
  singleActiveWebGLContext: true,
  pauseWhenHidden: true,
};

export const ROUTE_SCENE_MAP = {
  '/': { foreground: 'cyber-phantom', ambient: 'encrypted-network' },
  '/about': { foreground: 'biometric-fingerprint-scanner', ambient: 'biometric-patterns' },
  '/projects': { foreground: 'forensic-data-cubes', ambient: 'darkweb-relay-nodes' },
  '/projects/:slug': { foreground: 'forensic-data-cubes', ambient: 'darkweb-relay-nodes' },
  '/skills': { foreground: 'ethical-hacking-workstation', ambient: 'circuit-traces' },
  '/experience': { foreground: 'cyber-intelligence-globe', ambient: 'surveillance-radar' },
  '/certifications': { foreground: 'cryptographic-vault', ambient: 'hex-lattice' },
  '/contact': { foreground: 'encrypted-communication-portal', ambient: 'signal-waves' },
};
