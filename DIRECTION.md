# Product direction — rajatkaliani.com

A personal portfolio for Rajat Kaliani, a UC Irvine CS student and current AWS
EBS SDE intern. Readers include engineering managers and recruiters. They should
understand the current role and technical contributions quickly, then have the
option to read more.

Read AGENTS.md and the relevant bundled Next.js documentation before framework
changes.

## Presentation

- Retain the light editorial design: warm paper, charcoal text, steel-blue accent.
- Fraunces for headings, Inter for body text, IBM Plex Mono for small labels.
- Favor clear dates, readable outcomes, and specific implementation details.
- The homepage starts with the person and current role, without autoplay,
  scroll locking, or content hidden behind entrance animations.
- Show professional experience as a timeline with visible outcomes. Projects use
  two restrained columns; research uses simple rows. Collapse secondary work
  with native details elements.
- Keep the city film, terminal, and driving game as optional personal touches.
  Mount the film only after the visitor expands Outside of work.
- Preserve mobile layouts, reduced motion, visible focus, and semantic headings.

## Content and accuracy

- experiences.ts is the source for all experience copy, including the terminal.
- content.ts holds projects, research, education, and terminal interests.
- AWS is current. Its C++ engine replaces 108 Bash scripts. The 66% reboot
  reduction and $1.4M+/year capacity value are an identified opportunity and
  estimate, not claimed realized savings.
- GoodRx ended in September 2026. Preserve the time window on usage metrics.
- NASA work includes GitLab CI validation and VuSat. CircadiOmics work includes
  model fine-tuning with an RL-style approach.
- Use supplied résumé details and Rajat's statements. Do not infer ownership,
  metrics, validation results, dates, or clinical readiness.
- Keep the public GitHub profile link. Rajat explicitly requested no individual
  project repository links. Official VuSat and CircadiOmics links are useful.
- The Google team-match essay supplies context; do not reproduce its team-specific
  pitches across the public portfolio.
- public/RajatKalianiResume.pdf is the supplied, unchanged résumé download.

## Implementation

Next.js App Router with React. Single homepage; no per-experience routes.

- page.tsx: server-rendered navigation, hero, contact, footer, and client islands.
- agTheme.ts: scoped stylesheet under .ag, injected by the AgFx server component.
- PortfolioSections.tsx: visible summaries and native dialog details. Native
  showModal provides background inertness and focus containment. Close on
  Escape, X, or backdrop; restore the trigger's focus and page scrolling.
- IntroTerminal.tsx: optional film and terminal link within native details.
- TerminalConsole.tsx: optional slash-command shell using shared content.
- CarGame.tsx: optional driving game; keep three.js dynamically imported.
- LocalTime.tsx: live Pacific time in the footer.

No CMS, contact forms, tracking, new dependencies, or unrelated features.
Keep supplied local edits, including contact addresses and Summer 2027 timing.

## Validation

Run npx tsc --noEmit, npx eslint src/app, and npm run build. Check the homepage
at desktop and mobile widths, current AWS details, project/research dialogs,
Escape dismissal and focus restoration, expandable sections, terminal, and résumé
asset. Core content should be present in server HTML and usable without entrance
animation scripts. There is no /experience/<slug> route to check.

This checkout uses its existing deployment workflow. Do not register a new Sites
project or replace its hosting just to preview changes.
