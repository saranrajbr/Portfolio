# CYBERVERSE V7.2 — Immersive Underground (Approved Design Spec)

Status: Approved baseline for implementation. Source of truth for visual design. Repository content remains source of truth for factual portfolio data.

## 1. Project intent
Premium, cinematic, immersive, futuristic cybersecurity portfolio inspired by ethical hacking, digital investigations, and underground encrypted networks.

This is a professional cybersecurity portfolio — not a malicious hacking service, gaming interface, or generic hacker dashboard.

## 2. Visual direction

### Color tokens (locked)
- Primary background: `#090B10`
- Secondary background: `#101B21`
- Deep emerald: `#14372D`
- Metallic jade: `#699C83`
- Primary accent: `#B4E9CA`
- Primary text: `#E6E9E3`
- Muted text: `#ADC1B5` (approx.)

Rules:
- Use dark translucent glass surfaces and restrained emerald lighting.
- Do not introduce violet, bright Matrix green, excessive neon, rainbow gradients, or unrelated accent colors.

### Typography (locked direction)
- Oversized contemporary sans-serif headings.
- Tight heading letter spacing.
- Elegant italic serif typography for selected hero phrases.
- Small monospace labels for cybersecurity metadata.
- Comfortable readable body text.
- Initial baseline: existing approved system-font appearance (no new font dependency required in Phase 2).
- Do not introduce excessive terminal-style typography.

### Composition principles
- Full-width cinematic hero, not a boxed dashboard.
- Varied asymmetric layouts, generous spacing, translucent panels, animated visual elements.
- Avoid uniform repetitive card grids.
- All summaries must link to relevant detailed pages.

## 3. Homepage composition (target)
- Top-left: `SR / CYBERVERSE` branding with `INTO THE UNDERGROUND` microtext.
- Top-right: compact rounded navigation capsule with `Work` and `Explore` controls.
- Hero left: `CYBERSECURITY / PORTFOLIO` label; large `SARAN RAJ B R` typography; italic mint phrase `Beyond the surface.`; short factual professional introduction; `Enter the archive` primary action; `Who am I?` secondary action.
- Hero right: large animated hooded Cyber Phantom (metallic mask, subtle glowing eyes, encrypted particles, dimensional network geometry, cursor-responsive perspective), small simulated-security-research metadata, FX transition selector, scroll indicator.
- Below hero: horizontally moving cybersecurity discipline marquee; About summary; Featured projects summary (including Operation DarkLeaf) with access to all existing projects; Skills overview; Experience overview; Certifications overview; Contact summary; minimal footer.

## 4. Navigation (locked)
- No permanent sidebar. No floating bottom dock. No chapter dots.
- Approved V7.2 compact top navigation capsule.
- `Explore` opens a full-screen animated destination directory containing: Home, About, Projects, Skills, Experience, Certifications, Contact.
- Include transition effect selection within the directory.
- Header behavior: hide when scrolling away from top; do NOT reappear merely because scroll direction changes; restore near top.
- Accessible navigation via footer links and contextual page actions.

## 5. Routes (locked)
- `/`
- `/about`
- `/projects`
- `/projects/:slug`
- `/skills`
- `/experience`
- `/certifications`
- `/contact`
- Catch-all `404`

Support browser back/forward navigation and direct URL access. Keep Vercel SPA rewrite.

## 6. Animation architecture (locked)

Every main page eventually requires TWO separate visual layers:
1. Prominent foreground 3D cybersecurity animation.
2. Subtle full-viewport ambient animation behind the entire scrollable content.

Do not replace foreground animations with ambient backgrounds.

### Scene mapping
- Home: Foreground Hooded Cyber Phantom; Background moving encrypted network and data particles.
- About: Foreground biometric fingerprint scanner; Background transparent biometric patterns and scanner effects.
- Projects: Foreground rotating forensic data cubes and hidden network; Background dark-web-inspired relay nodes and encrypted packet movement.
- Skills: Foreground virtual ethical-hacking workstation with simulated terminal screens; Background circuit-board traces with flowing electrical pulses.
- Experience: Foreground rotating cyber intelligence globe; Background subtle surveillance radar.
- Certifications: Foreground cryptographic vault and rotating security mechanism; Background pulsating hexagonal cryptographic lattice.
- Contact: Foreground encrypted communication portal; Background flowing signal waves.

All animations are simulated visual environments, not real hacking activity.

## 7. Cinematic page transitions (locked)
Three selectable effects (eventual full implementation):
1. **Network Warp** (default) — accelerating perspective tunnel and particles.
2. **Decrypt** — animated hexadecimal streams and destination reveal.
3. **Digital Fracture** — geometric fragmentation and reconstruction.

Behavior:
- Cinematic duration ~1.9s.
- Combine destination typography, progress animation, camera-style movement, depth, motion blur, and smooth arrival.
- Support reduced-motion and fast-navigation alternatives.
- Preserve these effects in future versions.

## 8. Performance and accessibility (locked)
- Prefer one active WebGL rendering context.
- Lazy load route-specific scenes and assets.
- Do not initialize every 3D environment simultaneously.
- Adaptive quality; device pixel ratio capped around 1.5.
- Target 60 FPS desktop and stable 30 FPS on supported mobile hardware.
- Provide WebGL failure and reduced-motion fallbacks.
- Pause expensive rendering when hidden or off-screen.
- Avoid memory leaks, uncancelled animation frames, and orphaned event listeners.
- Keep textual content independent of WebGL availability.
- Support keyboard navigation, focus visibility, and accessible menu behavior.
- Preserve semantic landmarks and meaningful headings.
- Do not block interaction while waiting for decorative assets.

## 9. Content preservation constraints
- Preserve all existing factual portfolio information, assets, and links.
- Preserve all 7 projects, 10 certifications, 6 skill categories, internship info, education, and contact details.
- Keep existing resume asset until a verified replacement PDF is provided.
- Keep static contact links functional.
