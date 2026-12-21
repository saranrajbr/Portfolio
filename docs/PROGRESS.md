# PROGRESS — Cyberverse V7.2

## Phase 2 — Architecture and design foundation (completed)
Date: 2026-12-15 (local session)

### Completed
- Verified clean working tree on `main`, then created/switched to branch `cyberverse-v7.2` (no changes to `main`).
- Created persistent project docs at repo root: `AGENTS.md`, `docs/CYBERVERSE_V7_2.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/PROGRESS.md`.
- Established modular foundation under `Portfolio/src/`: `styles/`, `config/`, `hooks/`, `components/layout/`, `components/ui/`, `scenes/`, `transitions/`, `pages/legacy/`.
- Added centralized V7.2 design tokens (`src/styles/tokens.css`) and motion/quality config (`src/config/motion.js`, `src/config/navigation.js`).
- Added reduced-motion/quality hooks (`useReducedMotionPreference`, `useVisualQuality`).
- Built initial V7.2 shell: `AppShell`, `Header` (hide on scroll-away-from-top, restore near top), `ExploreMenu` (full-screen directory + transition FX selector + focus trap/Escape/overlay close), `Footer`.
- Implemented locked route structure with lazy loading and catch-all 404: `/`, `/about`, `/projects`, `/projects/:slug`, `/skills`, `/experience`, `/certifications`, `/contact`, `*`.
- Reused existing factual page content by wrapping legacy pages/components under `pages/legacy/*Legacy.jsx` (data imports preserved; no factual edits).
- Added Phase 2 interfaces/placeholders for foreground/ambient scene slots and transition gateway (no real 3D scenes implemented).
- Fixed favicon reference by copying existing `src/assets/p.png` to `Portfolio/public/p.png`; updated `index.html` theme color to V7.2 background (`#090B10`) and added `color-scheme: dark`.
- Preserved Vercel SPA rewrite (`Portfolio/vercel.json`) and existing data/assets.

### Pending (next phases)
- Phase 3: cinematic V7.2 homepage composition, hero/CTA/marquee/summary sections, refined nav behavior polish.
- Phase 4: dedicated V7.2 redesigns for About/Projects/Skills/Experience/Certifications/Contact + project detail content design.
- Phase 5: real per-page foreground + ambient 3D scenes (R3F/Three/Drei/GSAP), single-context strategy, perf/fallbacks.
- Phase 6: full Network Warp/Decrypt/Digital Fracture transitions (~1.9s), QA/perf/accessibility hardening.

### Technical decisions
- Kept stack unchanged: React 19 + Vite 7 + React Router 7 + JS/JSX + npm. No new dependencies installed.
- Used modular CSS foundation layered over existing `App.css` for Phase 2 compatibility (legacy styles retained to avoid content regressions; refactor continues in later phases).
- Route-level code splitting via `React.lazy` + `Suspense`.
- Scene/transition contracts defined now (`ScenePlaceholder`, `TransitionGateway`, `ROUTE_SCENE_MAP`) to avoid route rewrites later.
- Explore menu stores selected transition effect in app state (default: Network Warp); cinematic execution deferred.

### Blockers / risks
- `Portfolio/.env` is tracked in git (currently only `VITE_BASE_URL=/`); remediation proposed but not applied (needs approval/policy decision).
- `Portfolio/src/App.css` remains monolithic (2274 lines) and is still imported; Phase 2 added a foundation layer but did not fully decompose legacy styles.
- No 3D/animation libraries installed yet (by design). Visual quality is architectural/foundation only; no final cinematic scenes.
- Project detail page uses slugified title matching (works for current 7 projects) but has no explicit slug field in data.
- Existing `dist/` and `node_modules/` exist locally (untracked) from prior state.

### Testing / verification
- `npm run lint` (Portfolio): PASS (after fixing one `react-hooks/set-state-in-effect` error in `Header.jsx`).
- `npm run build` (Portfolio): PASS (Vite production build; chunked lazy routes visible in output).
- Preview smoke check (`vite preview` + curl): `/`, `/about`, `/projects`, `/projects/port-scanner`, `/skills`, `/experience`, `/certifications`, `/contact`, `/nope` all returned HTTP 200 (SPA fallback behavior).
- Not run: manual browser interaction QA, Lighthouse/perf profiling, screen-reader pass, mobile device testing, deploy.

## Phase 3 — Premium homepage (completed, foundation-level cinematic pass)
Date: 2026-12-15 (local session)

### Completed
- Built V7.2 homepage composition in `Portfolio/src/pages/HomePage.jsx` with reusable components under `Portfolio/src/components/home/`.
- Implemented hero: `CYBERSECURITY / PORTFOLIO 2026`, `SARAN / RAJ B R.` headline, italic serif `Beyond / the surface.`, exact supporting description, `Enter the archive ↗` (`/projects`) and `Who am I? ↗` (`/about`) CTAs, FX selector (3 modes), scroll indicator to About.
- Added animated cybersecurity marquee (4 required disciplines) below hero.
- Added homepage sections in required order: Hero, Marquee, About, Selected projects, Skills overview, Experience overview, Certifications overview, Contact summary (footer remains global).
- Implemented procedural Cyber Phantom foreground preview (SVG/CSS/JS): hooded figure, metallic mask, subtle mint eyes, scan sweep, encrypted particles, rotating network geometry, cursor-responsive perspective, continuous motion (reduced-motion guarded).
- Implemented full-page ambient homepage background (fixed canvas): moving interconnected nodes, packets/binary particles, low-opacity emerald lighting, vignette, behind content; independent from foreground.
- Reused existing factual data for About/Projects/Skills/Experience/Certifications/Contact summaries and links. Featured Operation DarkLeaf with case-file route `/projects/operation-darkleaf`; secondary UniShield AI and CipherForge; all 7 projects remain on Projects page.
- Added Network Warp skeleton overlay for homepage hero CTA navigations (only when Network Warp selected and reduced motion is off). Decrypt/Digital Fracture remain preference-only.
- Preserved header behavior (hide on scroll away from top; restore near top). Footer now includes resume/professional links.
- Added `src/styles/home.css` (homepage-scoped) and `src/hooks/useReveal.js`.

### Pending
- Phase 4: redesign About/Projects/Skills/Experience/Certifications/Contact detail pages to final V7.2 quality.
- Phase 5: real WebGL/R3F foreground + ambient scenes per route, single-context lifecycle/perf.
- Phase 6/7 plan alignment: complete ambient per-route system and full cinematic transitions (Network Warp/Decrypt/Digital Fracture, ~1.9s, route-wide).
- Refactor/decompose legacy `App.css`; remove unused legacy files after migration.

### Decisions / risks
- No new dependencies installed.
- Home CTA transition is a skeleton only (no fake asset-loading progress); not full route transition system.
- Headless Chrome screenshots were generated but not visually validated in-session; no interactive browser console capture.

### Verification
- `npm run lint` PASS.
- `npm run build` PASS (Vite build succeeded; homepage chunk emitted).
- Headless screenshot artifacts generated: `/tmp/cv-shots/home-desktop.png`, `/tmp/cv-shots/home-mobile.png`, `/tmp/cv-shots/home-about-route.png`, `/tmp/cv-shots/home-projects-route.png` (visual validation not confirmed).

## Phase 3 — Source-based visual reconstruction (completed, pending owner visual approval)
Date: 2026-12-15 (local session)

### Completed
- Read authoritative reference package (`reference/cyberverse-v72-reference/*`) and ported homepage visual structure from `prototype-v7.2.html` into existing React home route.
- Replaced interpreted homepage visuals with prototype-aligned implementation:
  - `Portfolio/src/styles/home.css`: prototype CSS values ported/scoped to `.cv-home` (colors, typography, hero/section spacing, panel radii/padding, ticker, feature/project/skills/experience/cert grid proportions, warp overlay styles).
  - `Portfolio/src/styles/tokens.css` + `Portfolio/src/styles/foundation.css`: prototype tokens (bg/text/mint/meta, Arial/Georgia/monospace, header 78px, 5% gutter) and prototype-style header/menu shell.
  - `Portfolio/src/components/layout/Header.jsx` + `ExploreMenu.jsx`: prototype nav/menu appearance/behavior (compact capsule, hide after scroll >100px / restore near top, fullscreen directory, FX selection, focus trap/Escape preserved).
  - `Portfolio/src/components/home/cv72Canvas.js`: ported prototype canvas algorithms for ambient scene 0 and foreground scene 0 (Cyber Phantom) with DPR cap 1.5 and RAF loop; preserved geometry/gradients/position math (`X=w*.72+sx*15`, `Y=h*.47+sy*12`, `R=min(w*.31,h*.33)`).
  - `Portfolio/src/components/home/AmbientBackground.jsx` + `CyberPhantom.jsx`: canvas refs/effects, resize handling, pointer smoothing, RAF cleanup, reduced-motion static frame.
  - `Portfolio/src/components/home/{Hero,CyberMarquee,AboutPreview,ProjectsPreview,SkillsPreview,ExperiencePreview,CertificationsPreview,ContactPreview,WarpOverlay}.jsx` + `pages/HomePage.jsx`: prototype section hierarchy/markup adapted to React/router/data bindings.
- Preserved factual content and prior corrections: all 7 projects / 10 certifications / 6 skill categories / education/experience data bindings; featured cert mapping to Tekloomy cert #10 with corrected image/link/ID; CipherForge display label; concise homepage summaries; resume/professional links; existing routes/detail routing.

### CSS conflicts addressed
- Scoped prototype homepage styles under `.cv-home` to avoid global legacy leakage.
- Replaced Phase 3 interpreted home CSS with prototype-ported home CSS.
- Kept legacy `App.css` for non-home legacy routes (not removed) while making foundation/body tokens match V7.2 baseline.

### Verification
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS.
- Headless screenshots captured (quick check): `/tmp/cv72-impl/hero-1440x900.png`, `/tmp/cv72-impl/hero-390x844.png`, `/tmp/cv72-impl/home-1440-full.png`.
- Not completed: full required reference-vs-implementation screenshot matrix/comparison at all 7 reference sizes and interactive console QA.

### Risks / remaining differences
- Visual comparison against reference screenshots not fully completed in-session; owner visual approval required.
- Home warp overlay is functional skeleton styled closer to prototype (not full route-wide transition system; Phase 6).
- Non-home pages still use legacy styles/content structure (Phase 4).
- Some old unused Phase 3 home files remain unreferenced (e.g. `FingerprintScanner.jsx`); harmless, cleanup later.

## Phase 3 — Targeted visual correction (completed, owner review pending)
Date: 2026-12-15 (local session)

### Completed
- Captured mandatory before evidence for `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x720`, `1440x900`, `1920x1080`: hero + About/projects/skills/experience/certifications/contact sections + full page + computed layout metrics at `/tmp/cv72-refinement/before/`.
- Corrected hero composition only: dedicated right-side canvas container, left copy at ~50%, right animation at ~52%, controlled overlap instead of an empty centre gap; canvas sizing now based on its actual container.
- Corrected hero geometry mismatch: `cv72Canvas.js` drawScene accepts layout overrides; hero uses `centerX=.5`, `centerY=.5`, `radiusX=.46`, `radiusY=.44` instead of applying the prototype full-canvas `.72/.47/.31/.33` values to a nested canvas.
- Corrected typography/readability: hero name `123.84px` at 1440x900, italic tagline `94.12px`, hero body `17.28px`, section headings `73.44px`, featured project heading `36px`, card/cert headings `24–32px`, metadata/buttons/links raised into the requested 10–16px ranges.
- Corrected hero markup for responsive fitting: desktop name/tagline remain stacked; at <=900px container width the name renders on one line and the tagline on one line, with micro above and the animation stacked naturally.
- Repositioned FX selector/status to the hero top-right area below the fixed header while retaining scroll cue bottom-right; retained prototype colors, glass surfaces, section order, nav architecture, data, links, and CTA destinations.
- Corrected internal section proportions/text width without redesigning outer boxes: About text/art `1.15fr/.85fr` with closer art and wider paragraphs; Featured project text `56%` with `58%` animation; larger Experience watermark; larger Skills/cert/metadata text.
- Added independent contact foreground portal from prototype `scene 6`: `CommunicationPortal.jsx` + `drawContactPortal()` with rings, secure communication core, radial links, encrypted packets, network signal paths, floating binary/hex particles, DPR cap 1.5, RAF/listener cleanup, reduced-motion static frame, and IntersectionObserver pause off-screen. Portal is pointer-transparent and separate from the ambient layer.
- Fixed a pre-existing integration defect: `Portfolio/src/main.jsx` now imports `index.css`, so `tokens.css`, `App.css`, and `foundation.css` load. Without this, `--cv-header-h` was empty and prototype `calc()` positioning/canvas bounds failed.
- Preserved factual data and prior corrections; no data/project/cert/contact facts were invented or changed.

### Files changed / created / retained
- Changed: `Portfolio/src/components/home/Hero.jsx`, `CyberPhantom.jsx`, `cv72Canvas.js`, `ContactPreview.jsx`, `ProjectsPreview.jsx`, `CertificationsPreview.jsx`, `AboutPreview.jsx`.
- Changed: `Portfolio/src/styles/home.css`, `Portfolio/src/pages/HomePage.jsx`, `Portfolio/src/main.jsx`.
- Created: `Portfolio/src/components/home/CommunicationPortal.jsx`.
- Retained unchanged: `SkillsPreview.jsx`, `ExperiencePreview.jsx`, `CyberMarquee.jsx`, `WarpOverlay.jsx`, `AmbientBackground.jsx`, `Portfolio/src/data/*.js`, assets, routes, header/menu architecture, footer, palette, reference package, and all factual portfolio information.

### Verification
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS (Vite build; homepage, index CSS, and lazy route chunks emitted).
- Captured final after evidence at `/tmp/cv72-refinement/after/` for all seven viewports, hero + six sections + full page + `metrics.json`.
- Key computed checks: 1440x900 hero canvas `748.8x653.9` (was `1424x640` with small centred figure), copy `633.6x597.9`, canvas left `705.6` vs copy right `720` (14.4px controlled overlap); contact portal `621.6x360` at 1440x900; 390x844 hero canvas `343.2x290` stacked above copy, h1 `38.22px`, tagline `31.2px`; no horizontal overflow at any tested viewport.
- Browser console/runtime check through Chrome DevTools at 1440x900 with full-page scroll: no logged errors/warnings and no captured runtime exceptions.

### Risks / remaining differences
- Screenshots were generated and measured, but image previews are not viewable by this model; final aesthetic approval remains with the owner.
- Only homepage targeted corrections were made; detail pages remain legacy/Phase 4 scope.
- Full Network Warp/Decrypt/Digital Fracture route transitions, real WebGL scene pairs, and per-route ambient systems remain planned phases.
- No commit, push, merge, deploy, or destructive Git command was performed.

## Phase 3 — Final homepage animation refinement (implemented, owner approval pending)
Date: 2026-12-15 (local session)

### Completed
- Replaced the ambient scene-0 algorithm with a layered cybersecurity environment: encrypted binary/hex streams at four depth/speed tiers, hidden relay network nodes with gradually changing connections and moving packets, perspective digital mesh with wireframe structures and gentle cursor parallax, emerald fog/lighting, and sparse floating particles.
- Kept the ambient canvas fixed for the entire homepage and independent of foreground canvases; approved obsidian/emerald palette retained.
- Refined Cyber Phantom inside the approved container: layered hood facets, dimensional metallic mask, brighter but restrained eye glow, edge highlights, four rotating ring/node structures, scan sweep, and encrypted particle depth. Concept remains the same hacker/phantom; no generic shield or sphere substitution.
- Refined Communication Portal inside the approved container: 13 tilted cryptographic rings with dashed rotation, outer tick ring, side signal paths with moving packets, six-sided front/back core with connecting facets, restrained glow, and retained `SECURE CHANNEL / CONNECT` label.
- Added centralized animation tokens in `src/config/animationStyle.js` for palette, hood/mask/portal/facet materials, primary/secondary/highlight strokes, glow, rotation/float/perspective speeds, and ambient stream/network/particle settings.
- Reused the tokens across ambient, Cyber Phantom, and Communication Portal; fingerprint and forensic cube references were audited but not modified.
- Added off-screen IntersectionObserver pausing to Cyber Phantom, retained it for Communication Portal, added document-visibility pausing to all three animation hosts, preserved DPR cap 1.5, reduced-motion static frames, RAF/listener/observer cleanup, resizing, and pointer smoothing.
- No layout, typography, color, data, routing, content, navigation, project/certification record, professional link, or container-size changes were made.

### Files changed / created / retained
- Changed: `Portfolio/src/components/home/cv72Canvas.js`, `AmbientBackground.jsx`, `CyberPhantom.jsx`, `CommunicationPortal.jsx`.
- Created: `Portfolio/src/config/animationStyle.js`.
- Retained unchanged: `HomePage.jsx`, `Hero.jsx`, `ContactPreview.jsx`, `SkillsPreview.jsx`, `ExperiencePreview.jsx`, `CyberMarquee.jsx`, `WarpOverlay.jsx`, `FingerprintScanner.jsx`, `Portfolio/src/styles/home.css`, `Portfolio/src/styles/tokens.css`, `Portfolio/src/data/*.js`, assets, routes, header/menu architecture, footer, palette, reference package, and all factual portfolio information.
- Hosted evidence under `/tmp/cv72-animation/{before,after}/` and comparison sheets under `/tmp/cv72-animation/comparison/`.

### Verification
- Before/after screenshots captured at 1440x900 desktop and 390x844 mobile: hero, all six homepage sections, full page, fingerprint reference, forensic cube reference, and portal.
- Short WebM recordings captured via canvas `captureStream` + `MediaRecorder` for ambient, Cyber Phantom, Communication Portal, fingerprint reference, and forensic cube reference in both phases.
- Side-by-side sheets generated: `/tmp/cv72-animation/comparison/foreground-comparison.png` and `/tmp/cv72-animation/comparison/ambient-comparison.png`; brightness statistics in `/tmp/cv72-animation/comparison/brightness-stats.json`.
- Layout signature comparison over 95 selected DOM nodes at each viewport: desktop `0` diffs, mobile `0` diffs; desktop page `1440x4100` before/after; mobile page `390x4836` before/after.
- Mean background brightness stayed dark from before to after (desktop hero RGB mean `25.52,36.14,34.96` -> `26.47,37.06,36.18`; mobile hero `26.98,37.84,36.57` -> `28.54,40.02,38.62`).
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS (102 modules transformed; homepage/index CSS and lazy route chunks emitted).
- Browser console/runtime check after final changes through Chrome DevTools at 1440x900 with full-page scroll: `events: []`.

### Risks / remaining differences
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Full screen-reader and real mobile-device QA were not performed.
- Recording generation used browser-native WebM because no external video encoder dependency was installed; no dependency added.
- Phase 4, route-wide transitions, WebGL scene pairs, and per-route ambient systems remain planned and were not started.
- No commit, push, merge, deploy, or destructive Git command was performed.

## Phase 4A — Shared dedicated-page foundation + About page (implemented, pending owner approval)
Date: 2026-12-16 (local session)

### Completed
- Audited existing dedicated routes: all non-home routes still used `LegacyPageWrapper` + legacy/placeholder content; `AppShell` rendered a generic ambient `ScenePlaceholder` for non-home routes.
- Captured homepage baseline screenshots (7 required viewports) to `/tmp/cv72-phase4/homepage-baseline/` before Phase 4A changes.
- Recorded factual data counts (source files): projects 7, certifications 10, skill categories 6, education records 2, interests 4, experience entries 1.
- Added shared Phase 4A page styling foundation: `Portfolio/src/styles/pages.css` (editorial hero/layout/cards/facts/nav, responsive grid collapse, reused V7.2 tokens/palette).
- Rebuilt `/about` as a dedicated V7.2 page (`Portfolio/src/pages/AboutPage.jsx`) using verified existing content only (identity, education, interests, career objective, existing internship record link, factual counts from data files).
- Added page-specific foreground animation: `Portfolio/src/components/about/IdentityScanner.jsx` + `drawIdentityScanner()` in `aboutCanvas.js` (interactive biometric fingerprint/authentication rings/scan beam/encrypted identity nodes; pointer-reactive tilt/parallax/scan boost/pulse; reduced-motion static frame; RAF/listener/observer cleanup; DPR cap via shared canvas util).
- Added page-specific ambient background: `Portfolio/src/components/about/IdentityAmbient.jsx` + `drawIdentityAmbient()` (fixed full-page identity matrix: auth-signal lattice, encrypted fragments/bits, node network, scan wash, cursor parallax, scroll drift; reduced-motion static frame; visibility pause; pointer-events none).
- Reused final working homepage pointer system (`useCyberPointer`) and shared canvas/token utilities; no new dependencies.
- Added `Portfolio/src/hooks/useReducedMotionPreference.js` for non-home reduced-motion support.
- Updated `Portfolio/src/components/layout/AppShell.jsx` to suppress generic ambient placeholder only for `/about` (About renders its own ambient); homepage behavior unchanged.

### Pending
- Owner visual/interaction approval of About page (Phase 4A gate).
- After approval: Phase 4B Projects archive + project details; 4C Skills + Experience; 4D Certifications + Contact + 404; 4E cross-route regression/perf/a11y hardening.
- Real browser interaction recordings, measured pointer/geometry evidence, mobile-device QA, and screen-reader QA.

### Risks / limitations
- Headless Chrome screenshots captured for About (7 viewports) but no visual inspection by model; no pointer-interaction video recordings (Playwright/ffmpeg not available in environment).
- Pointer responsiveness is implemented by reusing the same working global-pointer/ref/RAF pattern as homepage, but was not verified with recorded cursor-movement evidence in this session.
- Homepage baseline layout measurements (numeric DOM metrics) were not captured; only baseline screenshots were captured.
- No commit/push/merge/deploy/destructive git commands performed.

## Recovery — Dedicated-page audit + scoped shared foundation (completed, no page implemented)
Date: 2026-12-16 (local session)

### Audit findings
- Owner confirmed the approved homepage is the only authoritative V7.2 visual/technical reference; remaining dedicated pages are unsatisfactory and Phase 4A must not be extended as-is.
- Read `AGENTS.md`, `docs/CYBERVERSE_V7_2.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/PROGRESS.md`, and all homepage source/token/canvas/pointer files before changes.
- Existing non-home routes were verified as legacy wrappers/placeholders except the already-built Phase 4A About page; `Portfolio/src/styles/pages.css` is the unsuccessful Phase 4A foundation and was retained but not extended.
- Recorded approved homepage computed/source values: `.cv-home` `#090b10`/`#edf5ef`/Arial; hero `min-height:760px`, `margin-top:-78px`, `padding:calc(78px + 118px) 6% 98px`; visual `width:52%`, `right:-1%`, `top:90px`, `bottom:68px`; copy `width:50%`, `margin-left:3%`; `h1 clamp(58px,8.6cqw,132px)`, `h2 clamp(46px,5.1cqw,76px)`, `p clamp(15px,1.2cqw,18px)`, `micro 11px/1.65 monospace`.
- Recorded approved animation tokens/colors/strokes/glow/motion in `src/config/animationStyle.js` and working pointer presets in `AmbientBackground.jsx`, `CyberPhantom.jsx`, and `CommunicationPortal.jsx`.
- Captured approved homepage baseline screenshots at `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x720`, `1440x900`, `1920x1080` under `/tmp/opencode/cv72-recovery/homepage-baseline/` and computed metrics under `/tmp/opencode/cv72-recovery/evidence/homepage-metrics.json`.
- CDP mouse evidence at `1280x720` showed pointer/hover/pulse response and return-to-idle; mobile touch evidence at `390x844` showed touch pointer movement and transform changes. No horizontal overflow was recorded at sampled viewports.

### Completed shared foundation
- Created `Portfolio/src/styles/dedicated.css`: all selectors scoped under `.cv-dedicated`; copies approved homepage hero/typography/section/glass/grid/card/scene geometry and responsive container queries without changing homepage selectors.
- Created reusable primitives under `Portfolio/src/components/dedicated/`: `DedicatedPage`, `DedicatedHero`, `DedicatedSection`, `DedicatedAmbient`, `DedicatedSceneCanvas`, `DedicatedRelatedNav`, and `index.js`.
- `DedicatedSceneCanvas` centralizes the approved RAF/Pointer/IntersectionObserver/visibility/reduced-motion lifecycle and DPR-capped drawing callback contract; `DedicatedAmbient` reuses the approved homepage `drawAmbient()` renderer while allowing page-specific draw functions.
- Updated `Portfolio/src/index.css` only to import the scoped dedicated stylesheet.
- No existing page implementation was changed; no About/Projects/Skills/Experience/Certifications/Contact rebuild was attempted in this phase.

### Files changed / created / retained
- Changed: `Portfolio/src/index.css`.
- Created: `Portfolio/src/styles/dedicated.css`; `Portfolio/src/components/dedicated/DedicatedPage.jsx`, `DedicatedHero.jsx`, `DedicatedSection.jsx`, `DedicatedAmbient.jsx`, `DedicatedSceneCanvas.jsx`, `DedicatedRelatedNav.jsx`, `index.js`.
- Retained unchanged in this recovery phase: `HomePage.jsx`, `src/components/home/*`, `src/styles/home.css`, `src/styles/pages.css`, `AboutPage.jsx`, all other route pages, all `src/data/*.js`, assets, routes, header/menu/footer architecture, and all factual portfolio information.
- Audit/test artifacts: `/tmp/opencode/cv72-recovery/capture-homepage.mjs`, `/tmp/opencode/cv72-recovery/homepage-baseline/`, `/tmp/opencode/cv72-recovery/evidence/`, `/tmp/opencode/cv72-recovery/postfoundation/`.

### Verification
- `curl http://127.0.0.1:5174/`: `dev=200`.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS, 107 modules transformed; index CSS, homepage CSS, About CSS, and lazy route chunks emitted.
- Re-ran the CDP homepage capture after the foundation import into `/tmp/opencode/cv72-recovery/postfoundation/`; all seven viewport DOM/style metric objects matched baseline exactly (`viewportMetricDiffs:0`).
- Browser events: baseline `6` warnings; post-foundation `9` warnings. All were `Canvas2D: Multiple readback operations using getImageData...` caused by the audit script's canvas signature sampling; no runtime exceptions were captured.
- `git status --short` and `git diff --stat` inspected; only `src/index.css` was modified by this recovery phase. No commit, push, merge, deploy, or destructive Git command performed.

### Pending / decisions / risks
- Pending: wait for the individual About page prompt before implementing any dedicated page; then complete and verify one page at a time.
- The unsuccessful Phase 4A `pages.css` and About implementation remain uncommitted and retained; they are superseded by this foundation but were not deleted or rewritten without approval.
- Screenshots and canvas signatures were generated, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device QA, screen-reader QA, and interaction video recordings were not performed; no Playwright/ffmpeg dependency is installed. CDP metrics/screenshots were used instead.

## Recovery — About page rebuild on scoped dedicated foundation (implemented, owner approval pending)
Date: 2026-12-16 (local session)

### Completed
- Rebuilt `/about` on the shared `DedicatedPage`, `DedicatedHero`, `DedicatedSection`, `DedicatedSceneCanvas`, and `DedicatedRelatedNav` foundation; no homepage files were modified.
- Used only repository facts: identity/objective/education/interests from `src/data/skills.js`, internship record from `src/data/experience.js`, and Projects/Certifications counts from their source data files.
- Implemented hero `01 / DIGITAL IDENTITY`, `BEHIND THE IDENTITY.`, italic `Beyond the surface.`, concise factual intro, `Explore my journey`, and `View my work`.
- Implemented sections `The person behind the screen.`, `Building my foundation.`, `Cybersecurity journey.`, and `Exploring the unseen.` with identity map, learning path, journey signals, and underground network visualizations.
- Rewrote `src/components/about/aboutCanvas.js` with `drawIdentityAmbient`, `drawIdentityScanner`, `drawIdentityMap`, `drawLearningPath`, `drawJourneySignals`, and `drawUndergroundNetwork`; all use approved colors/tokens, DPR cap, RAF cleanup, visibility/off-screen pausing, reduced-motion guard, and pointer response through `useCyberPointer`.
- Added `src/styles/about.css` with scoped layout/responsive container queries; retained homepage selectors and shared header/menu behavior unchanged.
- Fixed mobile horizontal overflow found in first browser pass by scoping the approved homepage footer wrap styles to `/about` with `.cv-app:has(.cv-dedicated--about)`; fixed h1 text content spacing while preserving three-line visual hierarchy.
- Captured final browser evidence at `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x720`, `1440x900`, `1920x1080`: viewport/full-page screenshots, DOM metrics, pointer samples, pulse/return samples, mobile touch samples, and WebM recordings.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/AboutPage.jsx`, `Portfolio/src/components/about/aboutCanvas.js`.
- Created: `Portfolio/src/styles/about.css`.
- Retained unchanged in this phase: `Portfolio/src/pages/HomePage.jsx`, `Portfolio/src/components/home/*`, `Portfolio/src/styles/home.css`, `Portfolio/src/styles/dedicated.css`, `Portfolio/src/components/dedicated/*`, `Portfolio/src/components/layout/*`, `Portfolio/src/data/*.js`, all assets, routes, header/menu architecture, and all factual portfolio information.
- Retained but unused by current About implementation: `Portfolio/src/components/about/IdentityScanner.jsx` and `Portfolio/src/components/about/IdentityAmbient.jsx` from Phase 4A.
- Evidence: `/tmp/cv72-recovery/about/about-evidence.json`, `/tmp/cv72-recovery/about/viewports/`, `/tmp/cv72-recovery/about/recordings/`, `/tmp/cv72-recovery/about/capture-about.mjs`, `/tmp/cv72-recovery/about/find-overflow.mjs`, `/tmp/cv72-recovery/about/overflow-diagnostic.json`.
- Homepage regression evidence: `/tmp/cv72-recovery/about/homepage-post/homepage-baseline/`, `/tmp/cv72-recovery/about/homepage-post/evidence/homepage-metrics.json`.

### Verification
- Dev server/CDP: `curl http://127.0.0.1:5174/about` returned `dev=200`; raw CDP target Chrome `157.0.8103.78`.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; `112 modules transformed`; `AboutPage-DQkUtSrz.css 5.04 kB`; `AboutPage-C5soQW34.js 25.48 kB`; `built in 2.18s`.
- Final About evidence: no horizontal overflow at all seven viewports; six canvases present at every viewport; h1 textContent is `BEHIND THE IDENTITY. Beyond the surface.`; two hero actions; all four required headings present.
- Interaction evidence: scanner/ambient idle animation changed; all pointer samples changed x/y/hover; pulse reached `0.6672`; scanner returned to `hover 0.0007`; mobile touch produced `pointerType:"touch"`, `moved:138.29`, `dragX:0.6958`, and `dragX:0.1513` after release.
- Recordings: all four WebM captures supported and written (`about-scanner-desktop`, `about-ambient-desktop`, `about-underground-network-desktop`, `about-scanner-mobile`).
- Homepage regression: `OUT=/tmp/cv72-recovery/about/homepage-post node /tmp/opencode/cv72-recovery/capture-homepage.mjs` completed; all seven viewport metric objects matched baseline exactly. Interaction/canvas signature values differed only by animation timing/sampling; console events were warnings only (`6` baseline -> `9` post), all `Canvas2D getImageData` messages caused by the audit script, with no runtime exceptions.
- `node /home/saranraj/.config/opencode/skill/design-taste-frontend/scripts/lint.mjs` on the three changed About source files: `5 FAIL, 0 WARN` (2 gradients, 3 hairlines). These patterns were retained because the approved homepage source uses the same gradients/hairlines and visual design must match that reference.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/about`; do not start Projects/Skills/Experience/Certifications/Contact until approved.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device QA, screen-reader QA, and accessibility audit were not performed.
- Generic design skill lint conflicts with the approved homepage visual system; approved reference takes precedence for this phase.
- No new dependencies installed; no commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Projects archive rebuild on scoped dedicated foundation (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Completed
- Rebuilt `/projects` on the approved dedicated foundation using the approved homepage/About patterns; no homepage or About files were modified.
- Hero preserves `02 / DIGITAL ARCHIVE`, `THE ARCHIVE.`, italic `Evidence in motion.`, and exact description `Existing cybersecurity investigations, security applications and practical projects.`; large copy is left and interactive forensic evidence engine is right.
- Implemented featured `Operation DarkLeaf` with its actual description/category/tags, explicit `SIMULATED INVESTIGATION — NOT A COMMERCIAL INCIDENT` and simulated-case copy, case-file route, report, brief, and code links.
- Implemented remaining six actual project cards (`Port Scanner`, `Payment Fraud Detection`, `RAG Assistant AI`, `Encrypting App` with `CipherForge` alias, `Image Encryption`, `UniShield AI`) with preserved categories, descriptions, tags, repository/demo links, and related navigation.
- Added `Portfolio/src/components/projects/projectsCanvas.js` with `drawRelayAmbient`, `drawForensicEngine`, `drawDarkLeafForensics`, `drawPortScanner`, `drawFraudDetection`, `drawRagAssistant`, `drawCipherForge`, `drawImageEncryption`, `drawUniShield`, and `PROJECT_VISUALS`.
- Added domain-specific animations: persistent relay-network ambient; evidence analysis/artifacts timeline; unidirectional traffic monitor; TCP port map; transaction anomaly graph; document retrieval flow; cipher round/ciphertext blocks; AES image block transform. All scenes use approved tokens, DPR cap, pointer/touch response, drag/return, pulse, reduced-motion static frames, visibility/offscreen pausing, and RAF/listener cleanup.
- Added `Portfolio/src/styles/projects.css` with Projects-scoped editorial feature layout, 12-column card grid, wide/flip card variants, scoped footer treatment, focus-visible styles, container queries at 900/680/440px, and `touch-action: pan-y` on interactive visual containers so horizontal drag works while vertical touch scrolling remains available.
- Updated `Portfolio/src/components/layout/AppShell.jsx` so custom ambient rendering is enabled for `/projects` as it is for `/about`; no other routes changed.
- Fixed defects found during browser verification: removed an unused pointer variable in `drawCipherForge`; corrected `cardBackdrop` argument order that caused non-finite radial-gradient runtime exceptions in the six card canvases; corrected the `UniShield` backdrop call that passed misplaced center arguments; added touch-action handling for mobile drag.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/ProjectPage.jsx`, `Portfolio/src/components/layout/AppShell.jsx`.
- Created: `Portfolio/src/components/projects/projectsCanvas.js`, `Portfolio/src/styles/projects.css`.
- Retained unchanged: `Portfolio/src/pages/HomePage.jsx`, `Portfolio/src/components/home/*`, `Portfolio/src/styles/home.css`, `Portfolio/src/styles/dedicated.css`, `Portfolio/src/components/dedicated/*`, `Portfolio/src/pages/AboutPage.jsx`, `Portfolio/src/components/about/*`, `Portfolio/src/styles/about.css`, `Portfolio/src/styles/tokens.css`, `Portfolio/src/pages/ProjectDetailPage.jsx`, all `Portfolio/src/data/*.js`, assets, routes, header/menu architecture, footer, all factual portfolio information, and all seven project records.
- Verification artifacts: `/tmp/opencode/projects-verify.mjs`, `/tmp/opencode/projects-record.mjs`, `/tmp/cv72-recovery/projects/viewports/`, `/tmp/cv72-recovery/projects/evidence/`, `/tmp/cv72-recovery/projects/recordings/`, `/tmp/cv72-recovery/projects/evidence/projects-evidence.json`.

### Verification
- `curl http://127.0.0.1:5174/projects`: HTTP 200; headless Chrome/CDP available at `127.0.0.1:9222` (Chrome `156.0.8078.47`); Node `v24.21.0` with global WebSocket used for CDP.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 113 modules transformed; `ProjectPage-DwK4cAx1.css 10.21 kB`, `ProjectPage-BUj0NG50.js 26.30 kB`; built in 2.04s.
- Browser matrix `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: full-page screenshots captured for every viewport; no horizontal overflow, no clipped text, no off-viewport candidates at any size.
- Content checks: 9 canvas instances (ambient + hero + featured + 6 cards); 6 remaining cards plus featured DarkLeaf; all source titles/categories/descriptions/tags including `CipherForge` alias; all external links present with `target="_blank"` and `rel` containing `noopener`; all 7 `/projects/:slug` routes resolve to matching existing detail pages; featured disclaimer and simulated-case copy present.
- Interaction checks: all 9 interactive scene debug targets responded to pointer movement (hover and x/y changed); hero canvas pixel signature changed after pointer movement (`2084576154` -> non-identical hash in each run); click pulse registered (`pulse` ~`0.835`); mobile touch drag registered while pressed (`down:true`, `dragX:0.3288`, `scrollCancel:false`) and remained within mobile layout without overflow.
- Regression checks: homepage at 1440x900 tested with no overflow and expected hero text intact; `/about` tested at 1440x900 and 390x844 with no overflow, 6 canvases, custom ambient, and all four sections intact; Projects footer computed styles match About footer exactly at 1440x900.
- Accessibility/reduced-motion checks: one `<main>`, one `<h1>`, heading order `H1,H2,H2,H3...`, 40 interactive elements with no unnamed controls, all canvases `aria-hidden="true"`, skip link present; under `prefers-reduced-motion: reduce`, all 9 debug scenes inactive/zeroed, CSS animation `none`, transition `0s`, all 9 canvases rendered static frames, and all textual content remained present. No browser runtime exceptions or console errors were recorded in the final verification run.
- Recordings: `/tmp/cv72-recovery/projects/recordings/projects-desktop-interactions.webm` (`855,406` bytes, 111 frames, `9.866s`, `1280x800`) and `/tmp/cv72-recovery/projects/recordings/projects-mobile-touch-scroll.webm` (`1,413,275` bytes, 240 frames, `8.416s`, `390x844`) captured with raw CDP screencast frames and browser-native MediaRecorder WebM (no ffmpeg/Playwright dependency installed); metadata in `recordings-metadata.json`.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/projects`; do not start Skills/Experience/Certifications/Contact until approved.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner. Real mobile-device, screen-reader, and cross-browser QA were not performed.
- The earlier `/tmp/cv72-recovery` baseline artifacts from previous phases were not present when this phase began; the directory was recreated. Homepage/About regressions were therefore verified with fresh functional, layout, canvas, footer-style, and error checks rather than a pixel diff against the prior baseline.
- Recording/video encoding used browser-native WebM because `ffmpeg` and Playwright/Puppeteer were unavailable; no dependencies were installed.
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Project detail case-study architecture (`/projects/:slug`) (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Completed
- Replaced the legacy `/projects/:slug` placeholder with a reusable dedicated V7.2 case-study architecture driven by existing project data; no hardcoded unrelated per-project page templates.
- Added `Portfolio/src/data/projectCaseStudies.js` as a factual mapping layer over `Portfolio/src/data/projects.js` (slug helpers, case-study fields, related-project selection). Content is derived only from existing recorded project fields/descriptions/links; missing sections are omitted rather than fabricated.
- Built reusable `ProjectDetailPage` with approved hero proportions/layout pattern: back-to-archive action, actual category eyebrow, large project title, relevant editorial subtitle, concise recorded description, project-specific interactive foreground canvas, and actions for recorded links only (repo/demo/report/brief as available).
- Rendered case-study sections conditionally from available facts: overview, problem statement, objectives, technologies/tools, methodology/implementation, evidence/artifacts, documented findings/results, recommendations (only when recorded), lessons learned (only when recorded), links, and related projects. No screenshots/evidence images were fabricated because no project evidence images exist in repo assets.
- Operation DarkLeaf is presented as a simulated SOC/digital forensic investigation / challenge scenario (not a commercial incident). Evidence is separated by source type (packet capture/network, authentication log, disk image) and findings are limited to documented record statements; no incident timeline, attack outcome, or business-impact claims were added.
- Added `Portfolio/src/components/projects/projectCaseStudyCanvas.js` with project-specific detail visuals layered over existing project-domain canvases (`port-scanner`, `payment-fraud-detection`, `rag-assistant-ai`, `encrypting-app`, `image-encryption`, `unishield-ai`, `operation-darkleaf`) plus a dedicated detail ambient (`drawProjectCaseAmbient`) using approved tokens/DPR cap.
- Added `Portfolio/src/styles/project-detail.css` (scoped) for hero/layout/sections/evidence/related cards, responsive behavior, and focus-visible states. Interactive hero visuals use `touch-action: none` for deliberate drag interaction; vertical page scrolling remains available outside the canvas.
- Updated `Portfolio/src/components/layout/AppShell.jsx` so custom ambient is enabled for all `/projects` routes (`/projects` and `/projects/:slug`), preventing the global ambient placeholder from stacking behind detail pages.
- Unknown slugs now render a dedicated case-file not-found state inside the detail architecture (with back-to-archive and existing case-file links), not the legacy placeholder.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/ProjectDetailPage.jsx`, `Portfolio/src/components/layout/AppShell.jsx`.
- Created: `Portfolio/src/data/projectCaseStudies.js`, `Portfolio/src/components/projects/projectCaseStudyCanvas.js`, `Portfolio/src/styles/project-detail.css`.
- Retained unchanged: `Portfolio/src/data/projects.js`, `Portfolio/src/pages/ProjectPage.jsx`, `Portfolio/src/components/projects/projectsCanvas.js`, `Portfolio/src/styles/projects.css`, `Portfolio/src/pages/HomePage.jsx`, `Portfolio/src/pages/AboutPage.jsx`, approved layout/header/menu/footer behavior, assets, and all factual portfolio records.

### Verification
- `npm run lint` (Portfolio): PASS (after fixing 3 unused-variable lint errors in new detail files).
- `npm run build` (Portfolio): PASS; 116 modules transformed; `ProjectDetailPage--NDRo122.css 5.56 kB`; `ProjectDetailPage-D_AjeU5Y.js 27.22 kB`; built in 1.96s.
- CDP browser checks (headless Chrome at `127.0.0.1:9222`, Vite dev server `http://127.0.0.1:5174`) covered all 7 existing routes: `/projects/port-scanner`, `/projects/payment-fraud-detection`, `/projects/rag-assistant-ai`, `/projects/encrypting-app`, `/projects/image-encryption`, `/projects/unishield-ai`, `/projects/operation-darkleaf`.
- Per-route checks confirmed: correct H1/category/lead/actions, back-to-archive link, hero canvas + ambient canvas present, no global ambient layer, section sets matched available factual content (7 sections for non-DarkLeaf records; 9 for DarkLeaf including evidence/findings), source links present, related project links present.
- Interaction evidence (`/tmp/cv72-recovery/project-details/evidence/interactions.json`): desktop pointer move/click updated debug state for all 7 heroes (`hover ~0.996`, `pulse ~0.466-0.487` after click); mobile touch drag updated debug state for all 7 heroes (`dragX ~0.237`, `dragY ~0.075`, `scrollCancel:false`).
- Navigation checks: direct URL load worked for all 7 slugs; refresh preserved route/content/canvases (an initial batched script reported false-negative refresh flags for 3 routes, but direct CDP reload recheck confirmed all 3 rendered hero/ambient/sections correctly); browser back/forward returned `/projects` then `/projects/operation-darkleaf` as expected.
- Unknown slug `/projects/not-a-real-slug` rendered dedicated not-found case-file state with back-to-archive action and no global ambient.
- Regression checks: `/`, `/about`, `/projects` captured at desktop/mobile with footer present and no global-ambient regressions; only `cv-skip-link` was reported as off-viewport (expected accessible skip-link pattern). No browser runtime exceptions were recorded by the CDP checks.
- Reduced-motion emulation (`prefers-reduced-motion: reduce`) on `/projects/operation-darkleaf` rendered hero canvas/content with debug state inactive (`hover/down/pulse` zero).

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/projects/:slug` case-study pages; do not start Skills/Experience/Certifications/Contact redesigns until approved.
- Screenshots were generated but not visually inspected by this model; final aesthetic approval remains with the owner.
- Source records contain no project screenshots/evidence images and limited structured fields; unsupported sections were intentionally omitted. DarkLeaf evidence is represented as documented source-type artifacts/links only (no fabricated screenshots/timelines).
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Skills page rebuild on scoped dedicated foundation (`/skills`) (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Implemented
- Rebuilt `/skills` on the approved dedicated-page foundation. The hero uses `03 / TECHNICAL ARSENAL`, `THE ARSENAL.`, italic `Tools of the trade.`, the exact source-derived six-category/twenty-seven-item description, and an interactive ethical-hacking workstation with simulated terminal, network discovery, packet inspection, monitoring, and vulnerability signals.
- Preserved all factual skills data: 6 categories and 27 named items from `Portfolio/src/data/skills.js`. No proficiency percentages, rankings, expert-level labels, technologies, or achievements were invented.
- Built an editorial capability map and one spacious section per category. Each section renders the exact recorded items plus category-specific, cybersecurity-informed interactive visuals and two support views, with no tiny-badge-only presentation and no empty visual columns.
- Added a unique full-page cyber-circuitry ambient for Skills: moving circuit traces, encrypted signals, terminal fragments, network paths, cursor/scroll parallax across depth layers, reduced-motion static frame, visibility/off-screen pause, DPR cap 1.5, and RAF/listener cleanup.
- Added pointer/touch response to all 20 scene debug targets (ambient, hero workstation, six primary category visuals, twelve support visuals). Desktop pointer, drag/click pulse, and mobile touch drag were verified.
- All canvas scenes are decorative and `aria-hidden`; full text content remains available without WebGL. Keyboard focus styles, index anchors, and related navigation were preserved.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/SkillsPage.jsx`, `Portfolio/src/components/layout/AppShell.jsx`, `Portfolio/src/components/dedicated/DedicatedSceneCanvas.jsx`.
- Created: `Portfolio/src/components/skills/skillsCanvas.js`, `Portfolio/src/styles/skills.css`.
- `AppShell.jsx` now suppresses the generic ambient placeholder on `/skills` (`/about` and `/projects` behavior retained).
- `DedicatedSceneCanvas.jsx` now emits `data-cv-scene-id` for stable verification targeting; no drawing or interaction behavior changed.
- Retained unchanged: `Portfolio/src/data/skills.js`, all other `Portfolio/src/data/*.js`, assets, routes, `HomePage.jsx`, `AboutPage.jsx`, `ProjectPage.jsx`, `ProjectDetailPage.jsx`, homepage/About/Projects/detail styles, layout/header/menu/footer architecture, reference package, and all factual portfolio information.
- Evidence/scripts: `/tmp/opencode/skills-verify.mjs`, `/tmp/opencode/skills-audit.mjs`, `/tmp/opencode/skills-audit2.mjs`, `/tmp/opencode/skills-final-verify.mjs`, `/tmp/opencode/skills-record.mjs`; `/tmp/cv72-recovery/skills/viewports/`, `/tmp/cv72-recovery/skills/evidence/`, `/tmp/cv72-recovery/skills/recordings/`.

### Verification
- Dev server/CDP were restarted after the prior session ended: `curl http://127.0.0.1:5174/skills` returned `dev=200`; raw CDP browser was Chrome `157.0.8103.78`; Node `v24.21.0` with global `WebSocket` was used.
- Fixed three initial `no-unused-vars` errors in `skillsCanvas.js` (`i` at line 115; `a`/`b` in the pulse `ring` callback at line 162), then `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 117 modules transformed; final `SkillsPage-DDx4p5yl.js 20.50 kB`, `SkillsPage-DuZ9GTjT.css 4.39 kB`; `built in 2.00s`.
- Final viewport evidence at `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: 20 canvases/20 scene targets at every size, all 6 categories and all 27 source items present, no horizontal overflow, no runtime exceptions, generic ambient absent, footer present.
- Fixed a 1920px decorative hero-visual overflow by scoping `right: 0` to Skills; final re-verification reported `overflow 0` at all seven viewports.
- Interaction audit: 20/20 debug targets changed under pointer movement; click registered `down:true`/pulse states; mobile touch produced `dragX:0.335646`, `dragY:0.099310`, `moved:49.477`, `scrollCancel:false`.
- Navigation checks: refresh retained 20 canvases/6 categories and no global ambient; `/about` -> `/skills` back/forward resolved to `/about` then `/skills`.
- Reduced motion: all 20 debug scenes inactive/zeroed, 20 static canvases rendered, and textual category/skill content remained present.
- Regression checks: `/`, `/about`, `/projects`, `/projects/operation-darkleaf` retained expected headings, canvases, footers, and no generic ambient; no runtime errors. Homepage still reports known decorative off-viewport elements (marquee/domain cards) but no document horizontal scroll; those were not changed in this phase.
- Recordings: `/tmp/cv72-recovery/skills/recordings/skills-desktop-interactions.webm` (386 frames, 2,112,421 bytes), `skills-mobile-touch.webm` (228 frames, 1,012,993 bytes), and `skills-ambient-workstation.webm` (148 frames, 715,912 bytes), captured via raw CDP screencast frames plus browser-native MediaRecorder WebM (no ffmpeg/Playwright dependency).

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/skills`; do not start Experience/Certifications/Contact redesigns until approved.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- Recording used browser-native WebM because ffmpeg and Playwright/Puppeteer were unavailable; no dependency was added.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Experience page rebuild on scoped dedicated foundation (`/experience`) (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Implemented
- Rebuilt `/experience` on the approved dedicated-page foundation with the exact requested hero labels: `04 / FIELD EXPERIENCE`, `INTO THE FIELD.`, and italic mint `Learning through action.`
- Added an interactive threat-intelligence globe using dimensional globe geometry, latitude/longitude grid, land paths, radar sweeps, simulated signal nodes, animated network arcs, and explicit `SIMULATED THREAT INTELLIGENCE / TRAINING ENVIRONMENT` labelling. Movement responds to horizontal and vertical pointer position plus drag/touch; no live incident or real-engagement claim is made.
- Preserved the single verified internship record exactly from `Portfolio/src/data/experience.js`: role, company, program, type, period, duration, location, status, and summary. Added a large `2026` year marker, role/company/date hierarchy, and complete fact list.
- Rendered every recorded module and every exact point from the data: four dated training modules (`Days 1–5` through `Days 17–21`) and the `Final assessment` capstone with `BrightLeaf Organics security assessment`, `Operation DarkLeaf SOC threat analysis`, and `Executive reporting`.
- Preserved all 15 recorded skills/tools and the completion credential: ID `TL/AICTE/CC/2026/0457`, issued `7 December 2026`, existing PDF, and existing certificate image. Added an explicit boundary section stating that no additional employers, roles, dates, achievements, or client work were added.
- Clearly distinguished graded internship exercises from real commercial engagements; the capstone callout states `No real commercial engagement is claimed.` and all canvas telemetry is labelled simulated or abstract.
- Added a unique continuous cyber-surveillance ambient: radar sweeps, security telemetry streams, moving network nodes/packets, and perspective digital terrain, all pointer-responsive through shared depth/parallax logic.
- Added pointer-responsive side scenes for SOC monitoring, threat analysis, evidence investigation, and credential record verification. All six scenes (`experience-ambient`, `experience-globe`, `experience-soc`, `experience-analysis`, `experience-evidence`, `experience-credential`) keep textual content available without canvas.
- Retained reduced-motion static frames, DPR cap 1.5, RAF/listener/observer cleanup, keyboard focus styles, semantic headings/links, route-level lazy loading, and the global header/menu/footer architecture.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/ExperiencePage.jsx` (replaced legacy wrapper markup with the dedicated V7.2 page).
- Changed: `Portfolio/src/components/layout/AppShell.jsx` (generic ambient placeholder is now suppressed on `/experience`; prior `/about`, `/skills`, and `/projects` behavior retained).
- Created: `Portfolio/src/components/experience/experienceCanvas.js` (ambient + five interactive foreground/context renderers).
- Created: `Portfolio/src/styles/experience.css` (scoped page/hero/section/grid/credential/footer styles, responsive container queries, focus states; scope-specific footer rule fixed a pre-existing generic-footer overflow on narrow viewports without changing other routes).
- Retained unchanged: `Portfolio/src/data/experience.js` and all other `Portfolio/src/data/*.js`, certificate assets, routes, homepage/About/Projects/project-detail/Skills implementations and styles, `DedicatedSceneCanvas.jsx`, pointer/quality/reduced-motion hooks, config tokens, assets, reference package, and all factual portfolio information.
- Note: `Portfolio/src/pages/legacy/ExperiencePageLegacy.jsx` does not exist in this repository; the previous `ExperiencePage.jsx` was the legacy source and was replaced without inventing content.
- Evidence/scripts: `/tmp/opencode/experience-final-verify.mjs`, `/tmp/opencode/experience-record.mjs`, `/tmp/opencode/experience-layout-audit.mjs`, `/tmp/opencode/footer-overflow-check.mjs`; evidence under `/tmp/cv72-recovery/experience/`.

### Verification
- `curl http://127.0.0.1:5174/experience` returned `dev=200`; CDP browser was Chrome `157.0.8103.78`.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 119 modules transformed; final `ExperiencePage-DsRnXIhb.js 23.49 kB`, `ExperiencePage-cS6RSFdP.css 10.87 kB`; `built in 2.20s`.
- Final browser matrix `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: six canvases/six scene targets at every size, all required labels/facts present, no runtime exceptions, generic ambient absent, footer present, and zero off-viewport candidates. Desktop `bodyScroll 1425` at `vw 1440` and mobile `bodyScroll 360/390` confirm no horizontal document overflow after the scoped footer fix.
- Exact fact audit: no missing required strings among hero labels, role/company/program/dates/duration/location/status, certificate ID/issue date, all module titles/days/points, capstone points, all 15 skills/tools, and the commercial-engagement disclaimer. Confirmed 4 dated module rows, 20 dated-module points, 3 capstone points, and 15 tool rows.
- Certificate asset check after scrolling into view: image complete at `1012x701`, source `/certificate/tekloomy-internship-certificate.png`; PDF link `/certificate/TL-AICTE-CC-2026-0457-9F40B0FC0C.pdf` opens in `_blank` with `rel="noreferrer"`.
- Interaction audit: all 6/6 debug targets changed under pointer movement, hover, drag, and canvas pixel signatures. Globe response measured in both axes (`horizontal:true`, `vertical:true`) with distinct canvas signatures at upper-right, lower-right, and lower-left pointer positions. Mobile touch drag produced `dragX:0.349709`, `dragY:0.122633`, `moved:56.321`, `scrollCancel:false`.
- Navigation checks: refresh retained `INTO THE FIELD. Learning through action.`, six canvases, four modules, and no generic ambient; `/about` → `/experience` back/forward resolved to `/about` then `/experience`.
- Reduced motion: six static canvases rendered, all six debug scenes inactive/zeroed, and all key textual content remained present.
- Regression checks: `/`, `/about`, `/skills`, `/projects`, and `/projects/operation-darkleaf` retained expected headings, canvases, footers, and no generic-ambient regressions at desktop/mobile; all other routes reported zero off-viewport candidates. Homepage still reports its known pre-existing decorative off-viewport marquee/domain elements but no horizontal document scroll; those were not changed in this phase.
- Recordings: `/tmp/cv72-recovery/experience/recordings/experience-desktop-interactions.webm` (526 frames, 2,391,723 bytes), `experience-mobile-touch.webm` (222 frames, 987,647 bytes), and `experience-ambient.webm` (150 frames, 714,947 bytes), captured via raw CDP screencast frames plus browser-native MediaRecorder WebM (no ffmpeg/Playwright dependency).
- Screenshots and JSON reports: `/tmp/cv72-recovery/experience/viewports/`, `/tmp/cv72-recovery/experience/evidence/experience-final-verification.json`, `experience-layout-audit.json`, and interaction/globe/touch/reduced-motion evidence images.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/experience`; do not start Certifications or Contact redesigns until approved.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- The page uses decorative 2D canvas scenes rather than WebGL/R3F; this remains consistent with the current no-new-dependency approach and preserves text without scenes.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Certifications page rebuild on scoped dedicated foundation (`/certifications`) (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Implemented
- Rebuilt `/certifications` on the approved dedicated-page foundation with the exact requested hero labels: `05 / SECURE VAULT`, `PROOF OF PROGRESS.`, and italic mint `Knowledge, documented.`
- Ported the approved homepage vault appearance into an expanded foreground canvas scene: metallic jade rings, rotating authentication markers, cryptographic keys, encrypted signatures, verification pulses, shield/check core, and `SIMULATED VERIFICATION LAYER / NO LIVE CHECK` labelling. The vault geometry and pointer behavior follow the approved homepage credential preview while adding the expanded cryptographic mechanism.
- Added a continuous encrypted hexagonal-lattice ambient with cryptographic structures, encrypted fragments, authentication sweeps, and subtle digital key patterns. All four scenes (`certifications-ambient`, `certifications-vault`, `certifications-seal`, `certifications-ledger`) respond to pointer position and keep all textual content outside the canvas.
- Featured the internship credential whose source link exactly matches the existing certificate asset. Title and issuer come from `Portfolio/src/data/certifications.js`; issue date, credential ID, PDF link, and genuine image come from the matching `Portfolio/src/data/experience.js` certificate record. No fields from different credential records were combined.
- Displayed the genuine certificate image in full with `object-fit: contain`, no crop, no overlay animation, and links to both the PDF and image where present in source data.
- Preserved all 10 original certification records in a complete archive with exact source titles, issuers, and existing viewing links. Issue date and credential ID are shown only for the one record that has a matching source record; the other nine records explicitly state that no date, ID, or bundled image is recorded in source data. No certificate image was generated or invented.
- Added a source-scope section that separates what is present in source data from what is not claimed: no generated certificate images, no invented dates or IDs, no verification percentages or issuer status, and no mixed record fields.
- Retained reduced-motion static frames, DPR cap 1.5, RAF/listener/observer cleanup, keyboard focus styles, semantic headings/links, route-level lazy loading, the global header/menu/footer architecture, and the single active ambient layer strategy.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/CertificationsPage.jsx` (replaced the legacy credential grid with the dedicated V7.2 page).
- Changed: `Portfolio/src/components/layout/AppShell.jsx` (generic ambient placeholder is now suppressed on `/certifications`; prior `/about`, `/skills`, `/experience`, and `/projects` behavior retained).
- Created: `Portfolio/src/components/certifications/certificationsCanvas.js` (ambient hex lattice plus vault, seal, and ledger scene renderers).
- Created: `Portfolio/src/styles/certifications.css` (scoped hero/section/featured/archive/scope styles, responsive container queries, focus states, and scoped footer styling).
- Changed: `docs/PROGRESS.md` (this phase report).
- Retained unchanged: `Portfolio/src/data/certifications.js`, `Portfolio/src/data/experience.js`, all certificate/image assets, routes, homepage/About/Projects/project-detail/Skills/Experience implementations and styles, `DedicatedSceneCanvas.jsx`, pointer/quality/reduced-motion hooks, config tokens, reference package, and all factual portfolio information.
- Evidence/scripts: `/tmp/opencode/certifications-final-verify.mjs`, `/tmp/opencode/certifications-record.mjs`, `/tmp/opencode/certifications-accessibility-audit.mjs`; evidence under `/tmp/cv72-recovery/certifications/`.

### Verification
- `curl http://127.0.0.1:5174/certifications` returned `dev=200`; CDP browser was Chrome `157.0.8103.78`.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 120 modules transformed; final `CertificationsPage-DcdrWMT9.js 16.57 kB`, `CertificationsPage-bMzEu_Xj.css 9.24 kB`, shared `cv72Canvas-XwGjInwT.js 18.82 kB`; `built in 2.29s`.
- Final browser matrix `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: four canvases/four scene targets at every size, 10 archive rows, zero runtime errors, generic ambient absent, footer present, and zero document horizontal overflow.
- Exact source audit: 10/10 archive rows matched source `title`, `issuer`, and `link`. The only date, credential ID, and local image (`7 December 2026`, `TL/AICTE/CC/2026/0457`, `/certificate/tekloomy-internship-certificate.png`) matched credential record 10 and the internship certificate record. Record mismatches: 0.
- Featured certificate check: image source `/certificate/tekloomy-internship-certificate.png`, natural width `1012`, computed `object-fit: contain`; featured facts text showed the exact issuer, issue date, credential ID, and source link.
- Interaction audit: 4/4 debug scenes changed pointer state and canvas pixel signature under pointer movement and press. Mobile touch drag on the hero vault produced `dragX:0.400902`, `dragY:0.095401`, `moved:77.795`, and `scrollCancel:false`.
- Navigation checks: `/about` → `/certifications` back/forward resolved to `/about` then `/certifications`; direct URL access retained the hero, four scenes, and all 10 records.
- Reduced motion: four static canvases rendered, all four debug scenes reported zeroed pointer state, and key textual content remained present.
- Accessibility audit: one `main`, one skip link, one `h1`, no links/buttons without accessible names, all images with `alt`, all 15 external `_blank` links with `rel` containing `noreferrer`, all four canvases `aria-hidden="true"`, and reduced-motion CSS present.
- Regression checks: `/`, `/about`, `/skills`, `/experience`, `/projects`, and `/projects/operation-darkleaf` retained expected headings, canvases, footers, and no generic ambient; all reported zero runtime errors.
- Recordings: `/tmp/cv72-recovery/certifications/recordings/certifications-desktop-interactions.webm` (492 frames, 2,007,666 bytes), `certifications-mobile-touch.webm` (224 frames, 833,250 bytes), and `certifications-ambient.webm` (141 frames, 795,920 bytes), captured via raw CDP screencast frames plus browser-native MediaRecorder WebM (no ffmpeg/Playwright dependency).
- Screenshots and JSON reports: `/tmp/cv72-recovery/certifications/viewports/`, `evidence/certifications-final-verification.json`, `evidence/certifications-accessibility-audit.json`, and evidence screenshots for the hero, featured credential, archive, and mobile vault touch.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/certifications`; do not start Contact redesign until approved.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- Nine source credential records have no bundled certificate image, date, or credential ID in repository data; the page states this instead of adding invented fields or generated images.
- The decorative verification layer is simulated and does not query or verify an issuer; no live security check is performed.
- The page uses decorative 2D canvas scenes rather than WebGL/R3F; this remains consistent with the current no-new-dependency approach and preserves text without scenes.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Contact page rebuild on scoped dedicated foundation (`/contact`) (implemented, owner approval pending)
Date: 2026-12-17 (local session)

### Implemented
- Rebuilt `/contact` on the approved dedicated-page foundation with the exact requested hero labels: `06 / SECURE CHANNEL`, `ESTABLISH A CONNECTION.`, and italic mint `Open to opportunities.`
- Reused the approved homepage communication-portal geometry and pointer system in an expanded foreground scene: layered onion-routing-inspired shells, relay nodes, encrypted packet streams, rotating cryptographic rings, a glowing core, and `ONION-LAYERED VISUAL / DECORATIVE` labelling. The portal follows pointer position and supports drag/touch.
- Preserved every existing contact fact found in `Portfolio/src/pages/legacy/ContactPageLegacy.jsx` and `Portfolio/src/components/home/ContactPreview.jsx`: email `saranrajbr63@gmail.com`, phone `+91 7826809233`, location `Chennai, India`, GitHub, LinkedIn, Twitter/X, Instagram, Facebook, TryHackMe, and the resume file with `download="Saran_Raj_B_R_Resume.png"`.
- Presented nine source-bound editorial rows plus the existing resume download. No contact form, new address, new profile, new availability claim, or invented detail was added.
- Added the collaboration section with the exact heading `Build something meaningful.` and existing professional context: cybersecurity opportunities, professional connections, collaboration, and security research, AI, or useful technology. Its right-side collaboration-signal scene responds to pointer movement and keeps all text outside the canvas.
- Added a continuous encrypted-signal ambient with relay paths, moving communication waves, encrypted glyph packets, atmospheric depth, and pointer response. Added a channel-boundary scope scene and explicit wording that the anonymous-network visuals are decorative and do not make email, phone, profiles, or the resume anonymous or encrypted.
- Retained reduced-motion static frames, DPR cap 1.5, RAF/listener/observer cleanup, keyboard focus styles, semantic headings/links, route-level lazy loading, the global header/menu/footer architecture, and the single active ambient layer strategy.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/ContactPage.jsx` (replaced the legacy wrapper markup with the dedicated V7.2 page).
- Changed: `Portfolio/src/components/layout/AppShell.jsx` (generic ambient placeholder is now suppressed on `/contact`; prior `/about`, `/skills`, `/experience`, `/certifications`, and `/projects` behavior retained).
- Created: `Portfolio/src/components/contact/contactCanvas.js` (ambient, portal, collaboration, and boundary renderers).
- Created: `Portfolio/src/styles/contact.css` (scoped hero/section/channel/grid/scope styles, responsive container queries, focus states, and reduced-motion overrides).
- Changed: `docs/PROGRESS.md` (this phase report).
- Retained unchanged: all `Portfolio/src/data/*.js`, `Portfolio/src/pages/legacy/ContactPageLegacy.jsx`, all contact/social icons and `resume_saran_raj_b_r.png`, homepage/About/Projects/project-detail/Skills/Experience/Certifications implementations and styles, `DedicatedSceneCanvas.jsx`, pointer/quality/reduced-motion hooks, config tokens, reference package, and all factual portfolio information.
- Evidence/scripts: `/tmp/opencode/contact-final-verify.mjs`, `/tmp/opencode/contact-accessibility-audit.mjs`, `/tmp/opencode/contact-link-fallback.mjs`, `/tmp/opencode/contact-record.mjs`; evidence under `/tmp/cv72-recovery/contact/`.
- Decision: the previous note not to start Contact until Certifications approval was superseded by the explicit owner request to implement Contact. Certifications and all other completed pages were retained as regression baselines.

### Verification
- `curl http://127.0.0.1:5174/contact` returned `dev=200`; CDP browser was Chrome `157.0.8103.78`.
- `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 121 modules transformed; final `ContactPage-FMlLUoUq.js 32.47 kB`, `ContactPage-CkdPTqfq.css 7.09 kB`, shared `cv72Canvas-D7Yi_LCP.js 18.82 kB`; `built in 2.66s`.
- Final browser matrix `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: four canvases/four scene targets and nine contact rows at every size, zero runtime errors, generic ambient absent, footer present, and zero document horizontal overflow.
- Exact content audit: required hero/lead/section strings all present; zero missing strings. No contact form was found.
- Exact link audit: 9/9 contact rows matched source id, label, value, and href; 0 mismatches. All six external profile rows used `_blank` with `rel` containing `noreferrer`; email used `mailto:`, phone used `tel:`, and location remained non-link text.
- Resume check: local asset returned HTTP 200 with `1,554,994` bytes and the exact `download="Saran_Raj_B_R_Resume.png"` reference.
- External liveness: GitHub, X, Instagram, and Facebook returned HTTP 200 to automated HEAD checks. LinkedIn returned HEAD 405 and GET 999; TryHackMe returned HEAD/GET 429 with a Vercel security checkpoint. These are anti-bot responses to automated requests, not source mismatches; exact source hrefs are preserved and should be clicked in a normal browser for final owner confirmation.
- Interaction audit: 4/4 debug scenes changed pointer state and canvas pixel signature under pointer movement and press. Mobile touch drag on the hero portal produced `dragX:0.234389`, `dragY:0.089968`, `moved:77.795`, and `scrollCancel:false`.
- Navigation checks: `/about` → `/contact` back/forward resolved to `/about` then `/contact`; direct URL access retained the hero, four scenes, nine rows, and resume download.
- Reduced motion: four static canvases rendered, all four debug scenes reported zeroed pointer state, and key textual content remained present.
- Accessibility audit: one `main`, one skip link, one `h1`, no links or buttons without accessible names, all nine images with `alt`, all 10 external `_blank` links with `rel` containing `noreferrer`, all four canvases `aria-hidden="true"`, textual facts available without WebGL, and reduced-motion CSS present.
- Regression checks: `/`, `/about`, `/skills`, `/experience`, `/certifications`, `/projects`, and `/projects/operation-darkleaf` retained expected headings, canvases, footers, and no generic ambient; all reported zero runtime errors.
- Recordings: `/tmp/cv72-recovery/contact/recordings/contact-desktop-interactions.webm` (517 frames, 2,086,800 bytes), `contact-mobile-touch.webm` (220 frames, 819,180 bytes), and `contact-ambient.webm` (140 frames, 806,398 bytes), captured via raw CDP screencast frames plus browser-native MediaRecorder WebM (no ffmpeg/Playwright dependency).
- Screenshots and JSON reports: `/tmp/cv72-recovery/contact/viewports/`, `/tmp/cv72-recovery/contact/evidence/contact-final-verification.json`, `/tmp/cv72-recovery/contact/evidence/contact-accessibility-audit.json`, and evidence screenshots for the desktop hero, channels, collaboration, boundary, mobile channels, and mobile portal touch.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of `/contact`; final link confirmation for LinkedIn and TryHackMe in a normal browser because automated requests were anti-bot blocked.
- Screenshots and recordings were generated and measured, but image/video previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- The anonymous-network appearance is decorative only; the page explicitly avoids claiming that email, phone, profiles, or the resume are anonymous, encrypted, or a live secure channel.
- The page uses decorative 2D canvas scenes rather than WebGL/R3F; this remains consistent with the current no-new-dependency approach and preserves text without scenes.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Recovery — Custom 404 not-found page (implemented, owner approval pending)
Date: 2026-12-20 (local session)

### Implemented
- Replaced the legacy catch-all fallback with a dedicated Cyberverse V7.2 not-found page using exact labels `NETWORK ERROR / 404`, `SIGNAL LOST.`, and italic mint `Unknown network destination.`
- Added a clear explanation that the address is not a published destination and that the relay visual is decorative with no live network scan; no facts, routes, or achievements were invented.
- Added `Return to homepage` and `Explore navigation` recovery paths. The Explore section lists all seven existing `NAV_DESTINATIONS` entries and keeps the existing header `Explore` menu and footer through `AppShell`.
- Added a restrained encrypted-fragment ambient and a disconnected relay foreground with broken paths, relay nodes, broken cryptographic rings, a central `NO SIGNAL` indicator, and simulated-view labelling. Both scenes respond to pointer position; the hero supports drag/touch.
- Kept the page simple and text-safe: all key messaging is HTML/canvas-independent, scenes are decorative and hidden from assistive technology, reduced motion renders static frames, and no new dependency, WebGL context, form, or backend was added.
- Preserved the approved `/projects/:slug` invalid-slug case-file not-found state; only the shared shell's ambient suppression was extended to catch-all unknown routes.

### Files changed / created / retained
- Changed: `Portfolio/src/pages/NotFoundPage.jsx` (legacy fallback replaced with the dedicated page).
- Changed: `Portfolio/src/components/layout/AppShell.jsx` (path normalization and generic ambient suppression extended to unknown catch-all routes; prior suppression behavior retained).
- Created: `Portfolio/src/components/notfound/notFoundCanvas.js` (ambient and relay-failure renderers).
- Created: `Portfolio/src/styles/notFound.css` (scoped hero, recovery, navigation, responsive, focus, and reduced-motion styles).
- Changed: `docs/PROGRESS.md` (this phase report).
- Retained unchanged: all `Portfolio/src/data/*.js`, assets, header/menu/footer source, route definitions, homepage/About/Projects/project-detail/Skills/Experience/Certifications/Contact implementations and styles, `DedicatedSceneCanvas.jsx`, pointer/quality/reduced-motion hooks, config tokens, reference package, all factual portfolio information, and the existing project invalid-slug page.
- Evidence/scripts: `/tmp/opencode/404-final-verify.mjs`, `/tmp/opencode/404-accessibility-audit.mjs`; evidence under `/tmp/cv72-recovery/404/`.
- Decision: shared `AppShell.jsx` was changed only to prevent the generic ambient from stacking behind the new catch-all page; previously approved page content/components were not changed.

### Verification
- Dev server and CDP were restarted after the prior session ended: `curl http://127.0.0.1:5174/this-route-does-not-exist` returned `dev=200`, `curl http://127.0.0.1:5174/projects/not-a-real-slug` returned `invalid-slug=200`, and CDP browser was Chrome `157.0.8103.78`.
- Initial `npm run lint` failed with one `no-unused-vars` error in `notFoundCanvas.js`; the unused callback argument was removed. Final `npm run lint` (Portfolio): PASS.
- `npm run build` (Portfolio): PASS; 122 modules transformed; final `NotFoundPage-Dterzbyh.js 8.65 kB`, `NotFoundPage-CAwejRB0.css 3.71 kB`, shared `cv72Canvas-CF9eC1wc.js 18.82 kB`; `built in 2.52s`.
- Final browser matrix `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1440x900`, `1920x1080`: two canvases/two scene targets, seven Explore links, `Return to homepage` href `/`, header and footer present, generic ambient absent, zero runtime errors, and zero off-viewport elements at every size.
- Content audit: all nine required strings present; zero missing strings; requested path `/this-route-does-not-exist` displayed; no contact form; `aria-label="Explore navigation"` present; all seven destination hrefs present in order.
- Unknown-route checks `/definitely-not-a-page`, `/about/not-real`, `/network/error/state`, and `/projects/nope/extra` all rendered the new catch-all page with the requested path, two scenes, no generic ambient, header/footer, and zero errors.
- Invalid project slug `/projects/not-a-real-slug` remained the existing case-file state (`CASE FILE / NOT FOUND`, `SIGNAL LOST.The requested case file is outside the archive.`, back-to-archive href `/projects`, seven project links), with no new 404 path and no global ambient.
- Interaction audit: 2/2 scenes (`not-found-ambient`, `not-found-relay`) changed pointer/debug state and canvas pixel signature under pointer movement and press. Mobile touch drag on the relay produced `dragX:0.213191`, `dragY:0.079299`, `moved:73.376`, and `scrollCancel:false`.
- Navigation checks: `Return to homepage` changed the path to `/`, restored homepage text/three canvases/header/footer with no errors, browser back returned `/this-route-does-not-exist` with the 404 heading, and forward returned `/`. On the 404 page, the header `Explore` button opened a dialog with seven items and three effects; choosing `/about` navigated to `/about` and closed the dialog.
- Reduced motion: two static canvases rendered, both debug targets reported zeroed pointer/press state, and key text remained present.
- Accessibility audit: one `main`, one skip link, one `h1`, 23 links and three buttons with no unlabeled controls, three external links with `rel` containing `noreferrer`, zero images without `alt`, two canvases hidden from assistive technology, and all key text still present after scene containers were removed.
- Regression checks: `/`, `/about`, `/skills`, `/experience`, `/certifications`, `/contact`, `/projects`, and `/projects/operation-darkleaf` retained expected headings, canvases, footers, no generic ambient, and zero runtime errors.
- Screenshots and JSON reports: `/tmp/cv72-recovery/404/viewports/`, `/tmp/cv72-recovery/404/evidence/404-final-verification.json`, `/tmp/cv72-recovery/404/evidence/404-accessibility.json`, and evidence screenshots for desktop/mobile hero, desktop/mobile recovery, invalid project slug, mobile relay touch, and homepage recovery.

### Pending / decisions / risks
- Pending: owner visual/interaction approval of the custom 404 page; stop here until approved.
- Screenshots were generated and measured, but image previews are not viewable by this model; final aesthetic approval remains with the owner.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- The relay and encrypted-fragment visuals are decorative simulated states and do not perform a live scan, route trace, or network diagnosis.
- The page uses decorative 2D canvas scenes rather than WebGL/R3F; this remains consistent with the current no-new-dependency approach and preserves text without scenes.
- Existing pre-phase risk remains: `Portfolio/.env` is tracked in git (policy decision needed; not changed).
- No commit, push, merge, deploy, or destructive Git command performed.

## Final cross-route QA audit (evidence only, no redesign)
Date: 2026-12-20 (local session)

### Scope
- Performed the requested complete final verification after owner approval of all individual pages. No page, component, style, factual record, asset, or route was redesigned or modified.
- Tested 16 routes: `/`, `/about`, `/projects`, seven project-detail slugs, `/skills`, `/experience`, `/certifications`, `/contact`, one unknown catch-all route, and one invalid project slug.
- Used dev `http://127.0.0.1:5174/` for interactive diagnostics and production preview `http://127.0.0.1:4174/` for built-output and direct-route checks. `4173` was already occupied by a stale light-theme app, so the preview server moved to `4174`; the first screenshots against `4173` were discarded. Browser: Chrome `157.0.8103.78`.

### Files changed / created / retained
- Changed: `docs/PROGRESS.md` (this final-QA phase report).
- Retained unchanged: all `Portfolio/src/**` source files, `Portfolio/src/data/*.js`, all assets, route definitions, config tokens, header/menu/footer, all approved page implementations and styles, `DedicatedSceneCanvas.jsx`, hooks, `vite.config.js`, `vercel.json`, and package files.
- Created only under `/tmp/cv72-recovery/final-qa/`: `screenshots/`, `evidence/`, `logs/`, `reports/`, and the acceptance matrix at `reports/final-acceptance-matrix.md`.
- Helper/scripts created under `/tmp/opencode/`: `final-qa-lib.mjs`, `final-qa-visual.mjs`, `final-qa-summarize-visual.mjs`, `final-qa-interactions.mjs`, `final-qa-motion-modes.mjs`, `final-qa-touch-recheck.mjs`, `final-qa-cleanup-recheck.mjs`, `final-qa-navigation.mjs`, `final-qa-content.mjs`, `final-qa-performance.mjs`, `final-qa-production-preview.mjs`, `final-qa-offscreen-recheck.mjs`, `final-qa-build-matrix.mjs`, and `final-qa-probe-workstation.mjs`.
- Decision: findings were documented, not patched, because the user requested verification without redesign and required owner approval before any remaining production phase or deployment.

### Commands run
- Screenshots/visual: `node /tmp/opencode/final-qa-visual.mjs` and `node /tmp/opencode/final-qa-summarize-visual.mjs`.
- Interactions: `node /tmp/opencode/final-qa-interactions.mjs`, `node /tmp/opencode/final-qa-motion-modes.mjs`, `node /tmp/opencode/final-qa-touch-recheck.mjs`, `node /tmp/opencode/final-qa-offscreen-recheck.mjs`, and `node /tmp/opencode/final-qa-probe-workstation.mjs`.
- Navigation/content/performance: `node /tmp/opencode/final-qa-navigation.mjs`, `node /tmp/opencode/final-qa-content.mjs`, `node /tmp/opencode/final-qa-performance.mjs`, and `node /tmp/opencode/final-qa-cleanup-recheck.mjs`.
- Production: `npm run lint`, `npm run build`, a 16-route `curl` loop against `127.0.0.1:4174`, `node /tmp/opencode/final-qa-production-preview.mjs`, and `node /tmp/opencode/final-qa-build-matrix.mjs`.
- All command outputs were retained in `/tmp/cv72-recovery/final-qa/logs/`.

### Verification
- Visual: 112 complete-page screenshots (16 routes × 7 viewports) were captured. Results: zero document overflow, zero DPR-cap violations, zero palette outliers, and zero missing header/footer/main. Heuristic candidates were retained as evidence: off-viewport 17 captures/61 instances, clipping 47 captures/57 instances, <10px text 112 captures/936 instances, large gaps 25 captures/31 instances, empty columns 7 captures/12 instances. Samples were decorative marquee/SVG/hero visuals, contained glass panels, and micro labels; image previews were not viewable by this model, so aesthetic approval remains with the owner.
- Visual consistency: 77 captures across 11 routes showed 154 footer property mismatches versus homepage baseline: footer `background-color` `rgba(0, 0, 0, 0)` vs `rgb(9, 11, 16)` and `border-top-color` `rgb(237, 245, 239)` vs `rgba(180, 233, 202, 0.133)`. Affected routes: seven project-detail routes, `/skills`, `/contact`, `/this-route-does-not-exist`, and `/projects/not-a-real-slug`.
- Pointer/animation: 69/70 scene targets responded to real CDP pointer movement and direction changes; `skills-workstation` was 0/1 after a runtime exception. 67/67 debug-enabled press cycles released cleanly; three homepage canvases were pixel-checked only because they have no debug keys.
- Motion modes: reduced motion was stable, zeroed, and text-safe on 16/16 routes; mobile vertical scrolling worked on 16/16 routes with zero horizontal overflow; ambient layers were fixed, visible, and pixel-changing during scroll on 16/16 routes; document-hidden pausing and resume-on-visible passed; offscreen pausing passed on all 15 testable scenes, while the invalid-slug scene remained partially visible at max scroll and was marked N/A.
- Touch: drag, release, cancellation cleanup, and pixel response were verified; rechecks covered `home-phantom` and the invalid-slug `project-detail-missing-visual` scene.
- Navigation: direct Work link PASS; Explore menu 6/6 destinations through SPA navigation with no full reload; 7/7 project cards; back/forward PASS; footer internal links all known routes/assets; invalid routes 2/2 stayed on the requested path and offered recovery links.
- Content: 16/16 routes passed exact text/href checks against source data with zero placeholders, duplicate IDs, broken images, unknown internal links, or unsafe external links. Data integrity: 7 unique projects, 6 skill categories/27 unique skill items, 10 unique certifications, 5 experience modules/15 experience skills.
- Performance/cleanup: 16/16 routes had zero WebGL contexts, zero DPR violations, and 2–20 active 2D canvases; sampled FPS ranged 27–61. Three navigation cycles returned to exact per-route canvas, DOM, and debug-key scopes (15/15 checks). Heap size fluctuated and was not treated as a leak signal.
- Runtime error: `/skills` produced two identical `TypeError: Cannot read properties of undefined (reading 'slice')` exceptions in `src/components/skills/skillsCanvas.js:80` via `drawHackingWorkstation` in both dev and production. The error stops the workstation RAF loop, leaving that scene static; other Skills scenes and all textual content remain present.
- Lint/build: `npm run lint` PASS. `npm run build` PASS, 122 modules transformed, built in 2.52s; main chunks included `index-CSf62-XE.js 242.37 kB`, `HomePage-BHJO0A3f.js 30.30 kB`, `ContactPage-pVRwQewx.js 32.52 kB`, `ProjectDetailPage-C8YELyCU.js 27.30 kB`, `ExperiencePage-CMcS6V6_.js 23.54 kB`, `AboutPage-BgT_7tyU.js 22.43 kB`, `SkillsPage-BMAvLRcO.js 20.55 kB`, `projects-DacEjG8l.js 20.33 kB`, and `NotFoundPage-Dterzbyh.js 8.65 kB`.
- Production preview: all 16 direct URLs returned HTTP 200 through the SPA rewrite and rendered one `h1` with zero failed requests, HTTP errors, DPR violations, or debug keys. The same Skills runtime exception appeared in the production bundle.

### Acceptance matrix
| Route | Visual/layout | Animation/motion | Content/navigation | Performance/production | Acceptance | Notes |
|---|---|---|---|---|---|---|
| `/` | PASS | PASS (3/3 pointer scenes) | PASS/PASS | PASS | PASS | 3 canvases, 0 WebGL, DPR 0, FPS 27 |
| `/about` | PASS | PASS (6/6 pointer scenes) | PASS/PASS | PASS | PASS | 6 canvases, 0 WebGL, DPR 0, FPS 37 |
| `/projects` | PASS | PASS (9/9 pointer scenes) | PASS/PASS | PASS | PASS | 9 canvases, 0 WebGL, DPR 0, FPS 52 |
| `/projects/port-scanner` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/payment-fraud-detection` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/rag-assistant-ai` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/encrypting-app` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/image-encryption` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/unishield-ai` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/operation-darkleaf` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/skills` | WARN | FAIL (19/20 pointer scenes) | PASS/PASS | WARN | FAIL | footer mismatch plus workstation runtime exception |
| `/experience` | PASS | PASS (6/6 pointer scenes) | PASS/PASS | PASS | PASS | 6 canvases, 0 WebGL, DPR 0, FPS 45 |
| `/certifications` | PASS | PASS (4/4 pointer scenes) | PASS/PASS | PASS | PASS | 4 canvases, 0 WebGL, DPR 0, FPS 41 |
| `/contact` | WARN | PASS (4/4 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/this-route-does-not-exist` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer differs from home |
| `/projects/not-a-real-slug` | WARN | PASS (2/2 pointer scenes) | PASS/PASS | PASS | CONDITIONAL | footer mismatch; offscreen pause N/A because scene remains visible at max scroll |

### Pending / decisions / risks
- Pending: owner decision on the two unresolved findings: fix the Skills workstation runtime exception and normalize the footer styling on the 11 affected routes. No fix was attempted in this phase.
- Pending: final owner aesthetic approval from screenshots; image previews were not viewable by this model and heuristic candidates were not judged as defects without owner review.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- The <10px labels are deliberate micro-copy/SVG/footer labels in the current approved design; they are recorded, not changed.
- Heap measurements fluctuated across navigation cycles; no leak conclusion is claimed.
- Existing pre-phase risks remain: `Portfolio/.env` is tracked in git, and earlier automated LinkedIn/TryHackMe liveness checks returned anti-bot responses rather than definitive reachability.
- No commit, push, merge, deploy, or destructive Git command performed; stop here until explicit owner approval for any fix phase or deployment.

## Global cinematic route transitions (implemented, browser-verified, owner approval pending)
Date: 2026-12-21 (local session)

### Scope and decisions
- Implemented one central global route-transition system for every internal navigation entry point: header, logo, Explore menu, footer, homepage hero buttons, project/case cards, browser back/forward, and programmatic internal links.
- No page redesign, content rewrite, factual-record change, asset replacement, or dependency addition was made.
- Reused React Router, existing canvas/2D rendering, existing design tokens, and existing lazy-route setup. The old homepage-local warp overlay was removed rather than left as a competing system.
- Central lifecycle is `IDLE → EXIT → COVERED → ROUTE CHANGE → DESTINATION READY → ENTER → IDLE`; route change happens under the opaque overlay.
- Timing constants: `COVER_SWAP_MS = 950`, `ARRIVAL_MS = 1250`, `MAX_READY_WAIT_MS = 4500`, `TRANSITION_DURATION_MS = 1900`.
- FX choices are `network-warp`, `decrypt`, and `digital-fracture`; the selected effect now persists in `localStorage` under `cv72:transition-effect` with safe fallback to the default.
- Reduced motion bypasses the overlay and navigates immediately.
- Accessibility: decorative overlay is `aria-hidden`, live region announces destination, background is inert/locked during active transition, and focus returns to `#main-content`.

### Files changed / created / retained
- Created: `Portfolio/src/transitions/transitionNavigation.js`, `Portfolio/src/transitions/TransitionContext.jsx`, `Portfolio/src/transitions/useRouteTransition.js`, and `Portfolio/src/transitions/TransitionGateway.jsx`.
- Created: `Portfolio/src/components/layout/RouteFallback.jsx` and `Portfolio/src/styles/transitions.css`.
- Modified: `Portfolio/src/index.css`, `Portfolio/src/App.jsx`, `Portfolio/src/components/layout/AppShell.jsx`, `Portfolio/src/components/layout/ExploreMenu.jsx`, `Portfolio/src/components/home/WarpOverlay.jsx`, `Portfolio/src/pages/HomePage.jsx`, and `Portfolio/src/styles/home.css`.
- Retained unchanged: all `Portfolio/src/data/*.js`, assets, route definitions, factual portfolio content, config tokens, header/footer/page implementations, scene implementations, hooks, package files, and `vite.config.js`.
- Created under `/tmp/cv72-global-transitions/`: `videos/`, `stages/`, `evidence/`, `reports/`, and `logs/`.
- Created helper under `/tmp/opencode/`: `global-transition-qa.mjs`.
- No new dependency was added.

### Commands run
- `npm run lint` PASS.
- `npm run build` PASS: 126 modules transformed, built in 2.17s.
- `node /tmp/opencode/global-transition-qa.mjs` PASS against dev `http://127.0.0.1:5174/`, production preview `http://127.0.0.1:4174/`, and Chrome CDP `http://127.0.0.1:9222`.
- Chrome `157.0.8103.78` was launched headless with remote debugging; dev/preview/CDP logs are in `/tmp/cv72-global-transitions/logs/`.

### Verification
- Recorded transitions each produced exactly one start and one completion for push navigation:
  - Network Warp desktop: `1966ms`, route change `1026ms`, arrival `1356ms`, destination `PROJECTS — DIGITAL ARCHIVE`, phases `cover/covered/arrival`.
  - Decrypt desktop: `1926ms`, route change `1034ms`, arrival `1526ms`, destination `ABOUT — DIGITAL IDENTITY`, phases `cover/covered/arrival`.
  - Digital Fracture desktop: `1929ms`, route change `985ms`, arrival `1345ms`, destination `PROJECTS — DIGITAL ARCHIVE`, phases `cover/covered/arrival`.
  - Mobile `390x844`: `1903ms`, route change `955ms`, destination `PROJECTS — DIGITAL ARCHIVE`, phases `cover/covered/arrival`.
  - Explore menu: `1914ms`, destination `CERTIFICATIONS — SECURE VAULT`, phases `cover/covered/arrival`.
  - Footer link: `1971ms`, destination `CONTACT — SECURE CHANNEL`, phases `cover/covered/arrival`.
  - Scrolled page: `1941ms`, destination `SKILLS — TECHNICAL ARSENAL`, phases `cover/covered/arrival`.
- Browser back/forward: one push transition plus one forced pop transition, both completed; `popstate` fired once and final path returned correctly. Rapid interruption with back during cover ended with no overlay, restored overflow, and `mainInert: false`.
- Scroll behavior: outgoing scroll `3107` was captured and browser-back restored `3107`; forward push navigation reset to top as designed.
- Reduced motion: navigation completed in `492ms` with no overlay and no transition-start event.
- Exceptions/skips: external, `mailto:`, modified-click, and same-route probes all produced zero transition starts.
- FX persistence: selecting `decrypt` wrote `cv72:transition-effect = decrypt`; after full reload the app data attribute and checked radio both reported `decrypt`.
- All nine required `.webm` recordings were generated: `network-warp-desktop.webm`, `decrypt-desktop.webm`, `digital-fracture-desktop.webm`, `mobile-transition.webm`, `explore-navigation.webm`, `footer-navigation.webm`, `browser-history-navigation.webm`, `scrolled-page-navigation.webm`, and `reduced-motion-verification.webm`.
- Stage screenshots and JSON evidence are in `/tmp/cv72-global-transitions/stages/` and `/tmp/cv72-global-transitions/evidence/`.
- Production preview direct-route checks returned HTTP 200 for all 16 audited routes.
- Diagnostics: zero console errors; three exceptions, all the known baseline `/skills` `TypeError`; one failed request, the expected `mailto:` abort from the exception probe.

### Pending / decisions / risks
- Pending: owner aesthetic/UX approval of the recorded transitions and effect styling. Recordings were generated and measured, but image/video previews are not viewable by this model.
- Known baseline regression retained unchanged: `/skills` `TypeError: Cannot read properties of undefined (reading 'slice')` at `src/components/skills/skillsCanvas.js:80` via `drawHackingWorkstation`; the workstation RAF stops and that scene remains static.
- Known baseline visual mismatch retained unchanged: footer `background-color`/`border-top-color` differs from homepage on 11 routes.
- Explicit per-scene RAF pause while covered was not separately instrumented; existing visibility/offscreen pause hooks and overlay inert/lock remain in place. Add a dedicated scene-pause bus only if the owner requires strict covered-scene pausing.
- Real mobile-device, screen-reader, and cross-browser QA were not performed.
- No commit, push, merge, deploy, or destructive Git command performed. Stop here until explicit owner approval.
