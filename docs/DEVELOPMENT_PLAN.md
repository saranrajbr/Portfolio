# CYBERVERSE V7.2 — Development Plan

## Phase 1 — Audit (completed)
- Read-only repository audit and architecture/dependency assessment.
- Output: Phase 1 report (no source changes).

## Phase 2 — Architecture and design foundation (this phase)
- Create/switch to `cyberverse-v7.2` branch; keep working tree discipline.
- Create persistent docs (`AGENTS.md`, `docs/CYBERVERSE_V7_2.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/PROGRESS.md`).
- Establish modular directory structure (`components/layout`, `components/ui`, `scenes`, `transitions`, `hooks`, `pages`, `styles`, `config`).
- Centralize design tokens (color, typography, spacing, motion) and reduced-motion/quality config.
- Build initial V7.2 AppShell/Header/ExploreMenu/Footer structure (functional, not final visual polish).
- Establish locked routes + catch-all 404 with lazy loading.
- Reuse existing page content/data where practical until redesign phases.
- Define interfaces/placeholders for foreground scenes, ambient backgrounds, and transitions (no full 3D scenes yet).
- Fix favicon reference using existing `p.png` asset.
- Verify peer deps before any install; install only Phase 2-required deps (expected: none).
- Run lint/build and route validation; update PROGRESS.

## Phase 3 — Homepage cinematic build (proposed next)
- Implement V7.2 hero composition and homepage sections using preserved factual data.
- Add discipline marquee, summaries linking to detail pages, CTA wiring.
- Implement header scroll-hide/restore-near-top behavior refinements and Explore directory motion polish.
- Add transition selection UI wiring (state only) and Network Warp transition skeleton.
- Responsive + accessibility pass for homepage.

## Phase 4 — Detail page redesigns
- Rebuild About/Projects/Skills/Experience/Certifications/Contact pages to V7.2 system.
- Add project detail route (`/projects/:slug`) using existing project data.
- Preserve all factual content and external links.

## Phase 5 — 3D scenes and ambient backgrounds
- Install/verify R3F/Three/Drei/GSAP stack (after peer-dep check).
- Implement per-page foreground + ambient scene pairs with lazy mount/dispose.
- Single active WebGL context strategy, DPR/perf caps, visibility pause, reduced-motion/WebGL fallbacks.

## Phase 6 — Transitions, polish, and hardening
- Implement Network Warp/Decrypt/Digital Fracture fully (selectable, default Warp, ~1.9s).
- Performance tuning, asset optimization, focus/a11y QA, cross-route validation.
- Final lint/build/preview report; no deploy/commit without approval.

## Deferred (requires explicit approval / later phase)
- Installing 3D/animation dependencies (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, optional `motion`).
- Resume replacement PDF, content rewrites, backend/contact form, analytics, deployment.
