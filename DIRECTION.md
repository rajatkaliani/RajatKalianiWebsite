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

## Design direction — Retro-Futuristic

The site uses a **refined retro-futuristic** aesthetic: an 80s-optimist vision of
the future, executed with restraint so it reads premium rather than costume.

Emotional target: a warm electric hum of optimism — cinematic, confident, a
little weightless. Neon glow against deep violet-black, but disciplined. The
craft bar is Linear/Vercel-level precision; the *mood* is a rain-slicked neon
boulevard at dusk.

Concrete rules:
- **Dark-only.** No light mode, no theme toggle. Background is near-black violet.
- **Palette:** deep void `#08040f`/`#05030a` base; accents in magenta `#ff2d95`,
  electric blue `#22d3ff`, violet `#8b5cff`, warm amber `#ffb347`/orange
  `#ff8a3d`. Gradients flow amber → magenta → violet. Use color for emphasis and
  glow, never as flat fills of large areas.
- **Type:** `Chakra Petch` (squared, techy) for display/headings and labels;
  `Space Grotesk` for body. Headlines are gradient-clipped with a soft drop glow.
- **Motion:** smooth, gliding, weightless. Scroll-reveal (rise + fade), hero
  parallax, magnetic pull on primary buttons, subtle scanline overlay. Nothing
  abrupt. Everything must respect `prefers-reduced-motion` (already wired).
- **Restraint over decoration.** When in doubt, remove glow, don't add it.

History: an earlier direction was minimal editorial (monochrome + rare gold), and
before that a scrapped 3D narrative. Those are **superseded** by the current
retro-futuristic direction. Don't reintroduce them.

## Architecture

Next.js 16 (App Router) + React 19. **No Tailwind classes in the portfolio UI** —
styling is a single scoped stylesheet string. Everything is namespaced under a
root `.ag` class so styles never leak.

```
src/app/
  layout.tsx              Root layout — loads the two fonts, sets dark color-scheme
  page.tsx                The portfolio shell (server component): nav + hero +
                          <PortfolioSections/> + <TerminalConsole/>.
  agTheme.ts              `agCss` — the entire scoped stylesheet as a string.
  AgFx.tsx                'use client' — scroll-reveal, parallax, magnetic effects;
                          also renders <style>{agCss}</style>.
  HeroTerminal.tsx        'use client' — the terminal-boot hero.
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
`/game` is a placeholder for a future three.js game — wire it up when built.

### Key conventions
- **Server components by default.** The client islands are `AgFx`, `HeroTerminal`,
  `PortfolioSections`, and `TerminalConsole`. Interactivity is DOM-driven: mark
  elements with `data-reveal`, `data-parallax="0.2"`, or `data-magnetic` and
  `AgFx` wires them up globally.
- **One stylesheet.** All CSS lives in `agTheme.ts` as the `agCss` string,
  injected once by `AgFx`. Add styles there, keep the `.ag-` prefix, keep the
  `.ag` scope.
- **Reveal caveat:** `[data-reveal]` starts at `opacity: 0` and is shown by JS,
  so use it only for scroll-triggered content. The hero renders its real content
  server-side (typing is progressive enhancement) so nothing is hidden without JS.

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
