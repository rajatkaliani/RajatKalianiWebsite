# Product Direction — rajatkaliani.com

> Read this before touching UI. It captures intent that isn't obvious from the
> code alone. Also read `AGENTS.md` — this is a modified Next.js 16 and you must
> consult `node_modules/next/dist/docs/` before writing framework code.

## What this is

A single-person **personal portfolio** for Rajat Kaliani (UC Irvine CS; AI/ML +
software engineering). Audience: recruiters, engineers, and collaborators. The
job of the site is to make Rajat read as a serious, high-craft builder in ~30
seconds and let anyone go one level deeper on any role.

It is **not** a product, SaaS, blog, or marketing site. Keep scope tight. Do not
add features (contact forms, CMS, analytics dashboards, blog) unless asked.

## Design direction — Metropolitan (light editorial)

The site uses a **Metropolitan** aesthetic: urban sophistication and cultural
depth — architectural, gallery/magazine-like, confident and calm. Craft bar is
editorial-print precision; the *mood* is a well-designed cultural institution.

Concrete rules:
- **Light editorial base.** Warm bone paper `#f3f1ea`, cards `#fbfaf5`, cool
  charcoal ink `#1c1f26`. No dark mode. `layout.tsx` sets `color-scheme: light`.
- **One accent: steel blue** `#345b7c` (`--accent`, darker `--accent-ink`). Used
  for links, small labels, the "incoming" tab, prompts, and CTAs — sparingly.
  Neutrals + hairlines (`--line`, `--line-2`) carry the layout; color is punctuation.
- **Type:** `Fraunces` (modern serif) for display — name, section/card/modal
  titles; `Inter` for body; `IBM Plex Mono` (`--ag-mono`) for all small technical
  labels (nav, eyebrows, meta, badges, tags, buttons) and the terminal/console.
  Serif headings + mono labels + sans body is the whole system.
- **Motion:** restrained and editorial — scroll-reveal (rise + fade), soft hover
  lifts, thin accent rules that wipe in on cards. No neon, no glow, no parallax.
  Respect `prefers-reduced-motion` (wired).
- **Restraint over decoration.** Whitespace and typography do the work.

The terminal intro splash + interactive console are **kept** (user's call) but
restyled light/refined — a light "code editor" terminal, not neon arcade.

History (all **superseded**, don't reintroduce): retro-futuristic neon (violet +
magenta/blue/amber, Chakra Petch/Space Grotesk, scanlines/synthwave grid, pinned
scroll-jack hero) → minimal editorial monochrome+gold → a scrapped 3D narrative.

## Architecture

Next.js 16 (App Router) + React 19. **No Tailwind classes in the portfolio UI** —
styling is a single scoped stylesheet string. Everything is namespaced under a
root `.ag` class so styles never leak.

```
src/app/
  layout.tsx              Root layout — loads the two fonts, sets dark color-scheme
  page.tsx                The portfolio shell (server component): nav + intro +
                          the name/identity hero (static JSX) + sections + console.
  agTheme.ts              `agCss` — the entire scoped stylesheet as a string.
  AgFx.tsx                'use client' — scroll-reveal, parallax, magnetic effects;
                          also renders <style>{agCss}</style>.
  IntroTerminal.tsx       'use client' — full-screen intro splash: autoplays the
                          boot typing, LOCKS scroll until done, then smooth-scrolls
                          to #top. Never rewinds. Has a "skip intro" control.
  PortfolioSections.tsx   'use client' — Experience/Research/Projects/Education
                          sections; every item opens the shared detail MODAL.
  TerminalConsole.tsx     'use client' — the floating "Open Terminal →" launcher +
                          the interactive slash-command console modal.
  experiences.ts          Source of truth for experience roles (rich shape).
  content.ts              Source of truth for research, projects, education, and
                          the terminal's interests/game copy.
  globals.css            Legacy Tailwind/theme file; mostly inert now. Body bg is
                          overridden dark in layout.tsx.
src/components/
  LocalTime.tsx           Live Irvine clock (available; not currently mounted).
```

The site is a **single page**. **Every** item (experience, research, project,
education) opens an accessible **modal/popup** — Esc / X / backdrop-click to
close, scroll-locked, focus returns to the trigger. There is intentionally **no
per-item route**; don't reintroduce one. Projects render as a **collage of
outlined boxes** (`.ag-proj-grid`) because more will be added over time.

**Terminal console:** a fixed "Open Terminal →" launcher (reveals after scrolling
past the hero) opens an interactive shell. Commands live in `TerminalConsole.tsx`
(`/help`, `/experiences`, `/research`, `/professional-interests`,
`/personal-interests`, `/game`, `/clear`) and pull from the same data modules.
`/game` launches **City Drive** (`CarGame.tsx`): a WASD/arrow driving game
(three.js) as a fullscreen overlay — fired via an `ag:open-game` window event.
`three` is imported dynamically inside `CarGame` so it code-splits and never
touches the initial bundle. It's the one heavyweight dep; keep it lazy-loaded.

**Intro flow:** on load, `IntroTerminal` locks `document.body` scroll and plays a
~5s **city flythrough video** (`public/city.mp4`, muted/autoplay) behind a
**translucent glass terminal** that autoplays the boot typing over it. The clip
is capped at `CAP_SECONDS = 5` (via `onTimeUpdate`); on end/cap it unlocks and
`scrollIntoView`s to the `#top` name hero (never rewinds). A `MAX_FALLBACK_MS`
timer guarantees it advances even if the video is missing/blocked, so the site
works before the asset is added. Clicking the terminal opens the console.
Reduced-motion / no-JS: full text, no lock, no video autoplay reliance.

**City motif:** the `.ag-scan` element is a fixed, very faint SVG skyline
silhouette pinned to the bottom behind all content (the "in the city" backdrop).
The video asset is user-supplied (licensed) — drop it at `public/city.mp4`.

### Key conventions
- **Server components by default.** The client islands are `AgFx`, `IntroTerminal`,
  `PortfolioSections`, and `TerminalConsole`; the name/identity hero is static JSX
  in `page.tsx`. Interactivity is DOM-driven: mark elements with `data-reveal`,
  `data-parallax="0.2"`, or `data-magnetic` and `AgFx` wires them up globally.
- **One stylesheet.** All CSS lives in `agTheme.ts` as the `agCss` string,
  injected once by `AgFx`. Add styles there, keep the `.ag-` prefix, keep the
  `.ag` scope.
- **Reveal caveat:** `[data-reveal]` starts at `opacity: 0` and is shown by JS
  (`.in` added by `AgFx`), so use it only for scroll-triggered content that's
  below the fold. Anything above the fold must not rely on it.

## Content model

Everything about a role lives in one object in `experiences.ts`:

```ts
{
  slug, company, role, detail,   // detail = one-line summary on the landing page
  period, location, upcoming,    // upcoming:true → glowing "incoming" badge
  accent,                        // gradient string for per-entry color
  tagline,                       // hook line on the detail page
  overview: string[],            // long-form paragraphs
  highlights: string[],          // bullet outcomes
  stack: string[],               // tech chips
}
```

To **add an experience**: prepend an object to the `experiences` array. Its row
and popup are generated automatically. Order in the array = order on the page
(newest/most-relevant first; the incoming AWS role sits at the top).

**Research, Projects, Education, and interests** live in `content.ts` (`Entry` /
`Project` shapes: slug, title/name, meta, blurb, tagline, overview[],
highlights[], stack[], link). Add items there — rows/boxes and popups generate
automatically. `interests` (professional/personal) and `game` are terminal-only.

> ⚠️ **Accuracy:** the `overview`/`highlights` copy — and especially the
> **personal interests** in `content.ts` — were drafted/guessed from short résumé
> lines and are **not yet verified by Rajat**. Treat as a draft; don't invent new
> specifics (metrics, tech, dates), and flag uncertainty rather than inventing.

## Guardrails
- Keep it a fast, static, single-purpose portfolio.
- Preserve the dark retro-futuristic system; don't drift into a different style
  mid-site. Consistency across landing + detail pages matters more than novelty.
- Always keep `prefers-reduced-motion` and basic accessibility (alt text,
  semantic headings, focusable links) intact.
- Verify changes: `npx tsc --noEmit`, `npx eslint src/app`, and load `/` plus a
  `/experience/<slug>` page before declaring done.
