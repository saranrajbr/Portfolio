# AGENTS.md — Cyberverse V7.2 Portfolio

## Scope
These instructions apply to the entire repository.

## Required reading before any implementation work
- Read `docs/CYBERVERSE_V7_2.md` (approved design specification / source of truth for visual design).
- Read `docs/DEVELOPMENT_PLAN.md` (phased roadmap).
- Read `docs/PROGRESS.md` (current status, decisions, blockers).
- Read `Portfolio/src/data/*.js` when touching content-bearing UI.

## Non-negotiable rules
- Preserve all existing factual portfolio information. Do not invent, rewrite, or inflate achievements, dates, roles, project descriptions, certifications, contact details, or links.
- Preserve existing assets and data files unless explicitly approved; prefer reuse/refactor over replacement.
- Treat repository content as source of truth for personal/portfolio facts. Treat Cyberverse V7.2 spec as source of truth for visual design.
- Keep the app root at `Portfolio/` (React + Vite + React Router + JavaScript/JSX + npm).
- Do not migrate to TypeScript, Tailwind, or Next.js without explicit approval.
- Do not add a backend, tracking, or secret-bearing integrations.
- Do not commit, push, merge, deploy, or use destructive Git commands without explicit approval.

## Implementation discipline
- Work in small approved phases; do not build the full site in one operation.
- Prefer modular CSS and centralized design tokens; avoid monolithic style growth.
- Keep route-level code splitting and lazy-loaded scenes; never initialize all 3D scenes at once.
- Maintain accessibility (keyboard/focus/semantics/reduced motion) and performance (single active WebGL context target, DPR cap ~1.5).
- Every UI/scene change must keep textual content available without WebGL.

## Required reporting after each phase
- Update `docs/PROGRESS.md` with completed work, pending tasks, decisions, blockers, and test results.
- Report exact files changed/created/retained, commands run, lint/build results, and any unresolved risks.
- Distinguish implemented functionality from planned/future work. Do not fabricate verification results.
