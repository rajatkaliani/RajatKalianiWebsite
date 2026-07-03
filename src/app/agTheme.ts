// Retro-futuristic theme shared by the portfolio landing page and every
// experience detail page. Scoped under `.ag` so it never touches the rest
// of the site.
export const agCss = `
.ag {
  --void: #08040f;
  --panel: rgba(28, 18, 52, 0.42);
  --panel-2: rgba(20, 12, 38, 0.6);
  --line: rgba(150, 120, 240, 0.16);
  --line-2: rgba(150, 120, 240, 0.28);
  --text: #ede8ff;
  --mut: #a99fce;
  --faint: #726a97;
  --magenta: #ff2d95;
  --blue: #22d3ff;
  --violet: #8b5cff;
  --orange: #ff8a3d;
  --amber: #ffb347;

  position: relative;
  min-height: 100dvh;
  color: var(--text);
  font-family: var(--ag-body), system-ui, sans-serif;
  font-weight: 400;
  line-height: 1.6;
  overflow-x: clip;
  isolation: isolate;
}
.ag ::selection { background: var(--magenta); color: #fff; }
.ag a { color: inherit; }

/* fixed atmosphere covering the inherited paper page */
.ag-sky {
  position: fixed;
  inset: 0;
  z-index: -3;
  background:
    radial-gradient(120% 80% at 50% -10%, #2a1150 0%, transparent 55%),
    radial-gradient(90% 60% at 85% 8%, rgba(34,211,255,0.13), transparent 60%),
    radial-gradient(90% 70% at 10% 22%, rgba(255,45,149,0.11), transparent 60%),
    linear-gradient(180deg, #0d0620 0%, var(--void) 60%, #05030a 100%);
}
.ag-scan {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 3px);
  mix-blend-mode: overlay;
  opacity: 0.5;
}

/* ── Nav ─────────────────────────────────────────────── */
.ag-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1rem clamp(1.1rem, 5vw, 3rem);
  backdrop-filter: blur(14px);
  background: linear-gradient(180deg, rgba(8,4,15,0.72), rgba(8,4,15,0));
  border-bottom: 1px solid var(--line);
}
.ag-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--ag-display), sans-serif;
  font-weight: 600;
  letter-spacing: 0.22em;
  font-size: 0.82rem;
  text-decoration: none;
}
.ag-logo-mark {
  width: 11px; height: 11px; border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fff, var(--magenta) 55%, var(--violet));
  box-shadow: 0 0 14px 2px rgba(255,45,149,0.7);
  flex: none;
}
.ag-links { display: flex; gap: 1.7rem; font-size: 0.8rem; letter-spacing: 0.04em; }
.ag-links a { color: var(--mut); text-decoration: none; transition: color 0.3s ease; position: relative; }
.ag-links a:hover { color: var(--text); }
.ag-links a::after {
  content: ""; position: absolute; left: 0; bottom: -6px; width: 0; height: 1px;
  background: var(--blue); box-shadow: 0 0 8px var(--blue);
  transition: width 0.3s cubic-bezier(0.22,0.61,0.21,1);
}
.ag-links a:hover::after { width: 100%; }
@media (max-width: 860px) { .ag-links { display: none; } }

/* ── Buttons / links ─────────────────────────────────── */
.ag-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.62rem 1.25rem; border-radius: 100px;
  font-family: var(--ag-display), sans-serif;
  font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  text-decoration: none; cursor: pointer; border: 1px solid transparent;
  transition: transform 0.25s cubic-bezier(0.22,0.61,0.21,1), box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  will-change: transform;
}
.ag-btn--solid {
  color: #0a0413;
  background: linear-gradient(100deg, var(--amber), var(--magenta) 55%, var(--violet));
  box-shadow: 0 10px 30px -12px rgba(255,45,149,0.7);
}
.ag-btn--solid:hover { box-shadow: 0 0 28px -2px rgba(255,45,149,0.6), 0 14px 40px -12px rgba(139,92,255,0.8); }
.ag-btn--ghost { color: var(--text); border-color: var(--line); background: rgba(255,255,255,0.03); }
.ag-btn--ghost:hover { border-color: rgba(34,211,255,0.6); box-shadow: 0 0 22px -6px rgba(34,211,255,0.5); color: #fff; }

.ag-inline {
  display: inline-flex; align-items: center; gap: 0.35rem;
  color: var(--blue); text-decoration: none; font-size: 0.9rem;
  border-bottom: 1px solid transparent; transition: border-color 0.3s ease, color 0.3s ease;
}
.ag-inline:hover { color: #7fe6ff; border-color: rgba(34,211,255,0.5); }

/* ── Shell ───────────────────────────────────────────── */
.ag-wrap {
  max-width: 760px;
  margin: 0 auto;
  padding: clamp(2.4rem, 6vw, 4rem) clamp(1.1rem, 5vw, 2.4rem) 5rem;
}

/* ── Hero ────────────────────────────────────────────── */
.ag-hero { position: relative; padding-top: clamp(2rem, 6vw, 3.5rem); }
.ag-status {
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-family: var(--ag-display), sans-serif;
  font-size: 0.72rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--blue);
  text-shadow: 0 0 16px rgba(34,211,255,0.5);
}
.ag-status-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--blue); box-shadow: 0 0 10px var(--blue);
  animation: ag-pulse 2.6s ease-in-out infinite;
}
@keyframes ag-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }

/* ── Hero: terminal boot ─────────────────────────────── */
.ag-hero-stage { position: relative; }

/* faint moving synthwave grid behind the terminal (the "grid you liked") */
.ag-hero-grid {
  position: absolute; inset: -20% -30% -10%; z-index: 0; overflow: hidden;
  pointer-events: none; opacity: 0.5;
  -webkit-mask-image: radial-gradient(120% 80% at 50% 30%, #000 30%, transparent 78%);
  mask-image: radial-gradient(120% 80% at 50% 30%, #000 30%, transparent 78%);
}
.ag-hero-grid-sun {
  position: absolute; left: 50%; top: 8%; width: min(360px, 60vw); height: min(360px, 60vw);
  transform: translateX(-50%); border-radius: 50%;
  background: linear-gradient(180deg, var(--amber) 0%, var(--magenta) 55%, var(--violet));
  filter: blur(4px); opacity: 0.28;
  -webkit-mask-image: repeating-linear-gradient(180deg, #000 0 16px, transparent 16px 23px);
  mask-image: repeating-linear-gradient(180deg, #000 0 16px, transparent 16px 23px);
}
.ag-hero-grid-floor {
  position: absolute; left: 50%; bottom: -8%; width: 260%; height: 60%;
  transform: translateX(-50%) perspective(300px) rotateX(72deg); transform-origin: bottom center;
  background-image:
    linear-gradient(rgba(34,211,255,0.42) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139,92,255,0.34) 1px, transparent 1px);
  background-size: 58px 58px;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 55%);
  mask-image: linear-gradient(180deg, transparent, #000 55%);
  animation: ag-grid-run 6s linear infinite;
}
@keyframes ag-grid-run { to { background-position: 0 58px; } }

/* terminal window */
.ag-term {
  position: relative; z-index: 1;
  border: 1px solid var(--line-2); border-radius: 12px; overflow: hidden;
  background: linear-gradient(180deg, rgba(16,9,32,0.86), rgba(10,5,20,0.82));
  backdrop-filter: blur(10px);
  box-shadow: 0 30px 80px -40px rgba(139,92,255,0.7), inset 0 0 0 1px rgba(255,255,255,0.02);
  max-width: 560px;
}
.ag-term-bar {
  display: flex; align-items: center; gap: 0.7rem;
  padding: 0.6rem 0.9rem; border-bottom: 1px solid var(--line);
  background: rgba(255,255,255,0.02);
}
.ag-term-dots { display: inline-flex; gap: 6px; }
.ag-term-dots i { width: 10px; height: 10px; border-radius: 50%; display: block; }
.ag-term-dots i:nth-child(1) { background: #ff5f57; box-shadow: 0 0 8px rgba(255,95,87,0.7); }
.ag-term-dots i:nth-child(2) { background: #febc2e; box-shadow: 0 0 8px rgba(254,188,46,0.7); }
.ag-term-dots i:nth-child(3) { background: #28c840; box-shadow: 0 0 8px rgba(40,200,64,0.7); }
.ag-term-title {
  font-family: var(--ag-display), sans-serif; font-size: 0.68rem; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--faint);
}
.ag-term-body {
  padding: 1.1rem 1.2rem 1.3rem;
  font-family: var(--ag-display), ui-monospace, monospace;
  font-size: clamp(0.74rem, 1.7vw, 0.86rem); line-height: 1.85;
  color: #9fe8c9; min-height: 12.5em;
}
.ag-term-line { white-space: pre-wrap; word-break: break-word; }
.ag-term-line.t-sys { color: var(--blue); text-shadow: 0 0 12px rgba(34,211,255,0.35); }
.ag-term-line.t-dim { color: var(--mut); }
.ag-term-ok { color: #28c840; text-shadow: 0 0 10px rgba(40,200,64,0.5); }

/* blinking caret */
.ag-caret {
  display: inline-block; width: 0.55em; height: 1.05em; margin-left: 2px;
  vertical-align: text-bottom; background: currentColor;
  box-shadow: 0 0 10px currentColor; animation: ag-blink 1s steps(1) infinite;
}
.ag-caret--static { color: var(--magenta); height: 0.9em; }
@keyframes ag-blink { 50% { opacity: 0; } }

/* identity reveal after boot */
.ag-reveal-block {
  position: relative; z-index: 1; margin-top: 2rem;
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.7s cubic-bezier(0.22,0.61,0.21,1), transform 0.7s cubic-bezier(0.22,0.61,0.21,1);
}
.ag-reveal-block.is-booted { opacity: 1; transform: none; }
.ag-reveal-block.is-booted .ag-name { animation: ag-glitch-in 0.5s steps(2) 1 both; }

@keyframes ag-glitch-in {
  0% { clip-path: inset(0 100% 0 0); transform: translateX(-6px) skewX(6deg); filter: drop-shadow(0 0 34px rgba(34,211,255,0.5)); }
  35% { clip-path: inset(0 0 0 0); transform: translateX(3px) skewX(-3deg); }
  55% { transform: translateX(-2px); }
  100% { clip-path: inset(0 0 0 0); transform: none; }
}

.ag-hero-row {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 2rem;
}
.ag-name {
  font-family: var(--ag-display), sans-serif; font-weight: 700;
  font-size: clamp(2.6rem, 9vw, 4.6rem); line-height: 0.95; letter-spacing: -0.01em; margin: 0;
  background: linear-gradient(100deg, #fff, var(--amber) 42%, var(--magenta) 74%, var(--violet));
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 34px rgba(255,45,149,0.28));
}
.ag-role {
  margin: 0.9rem 0 0; font-family: var(--ag-display), sans-serif;
  font-size: 0.8rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--mut);
}
.ag-bio { margin: 1.3rem 0 0; max-width: 52ch; color: var(--mut); font-size: 1.02rem; line-height: 1.7; }
.ag-social { margin-top: 1.6rem; display: flex; flex-wrap: wrap; gap: 0.7rem 1.4rem; font-family: var(--ag-display), sans-serif; font-size: 0.76rem; letter-spacing: 0.08em; }
.ag-social a { display: inline-flex; align-items: center; gap: 0.3rem; color: var(--mut); text-decoration: none; text-transform: uppercase; transition: color 0.3s; }
.ag-social a:hover { color: var(--text); }
.ag-social a span { color: var(--faint); }

.ag-portrait {
  position: relative; flex: none; width: 132px; height: 188px; border-radius: 16px; overflow: hidden;
  border: 1px solid var(--line-2);
  box-shadow: 0 0 40px -12px rgba(139,92,255,0.6);
}
.ag-portrait::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(160deg, transparent 40%, rgba(255,45,149,0.22), rgba(34,211,255,0.18));
  mix-blend-mode: screen; pointer-events: none;
}
.ag-portrait img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.ag-portrait:hover img { transform: scale(1.04); }
@media (max-width: 560px) { .ag-portrait { display: none; } }

/* ── Section heads ───────────────────────────────────── */
.ag-section { margin-top: clamp(3.4rem, 8vw, 5rem); }
.ag-sec-head { display: flex; align-items: center; gap: 0.9rem; margin-bottom: 1.8rem; }
.ag-sec-n { font-family: var(--ag-display), sans-serif; font-size: 0.72rem; color: var(--magenta); text-shadow: 0 0 12px rgba(255,45,149,0.5); }
.ag-sec-title { font-family: var(--ag-display), sans-serif; font-size: 0.74rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--text); margin: 0; }
.ag-sec-rule { flex: 1; height: 1px; background: linear-gradient(90deg, var(--line-2), transparent); }

/* reveal */
[data-reveal] { opacity: 0; transform: translateY(22px); transition: opacity 0.8s cubic-bezier(0.22,0.61,0.21,1), transform 0.8s cubic-bezier(0.22,0.61,0.21,1); }
[data-reveal].in { opacity: 1; transform: none; }

/* ── Experience timeline (clickable) ─────────────────── */
.ag-exp {
  position: relative; display: grid; grid-template-columns: 7.5rem 1fr; gap: 0 1.4rem;
  padding: 1.15rem 1.1rem; margin: 0 -1.1rem; border-radius: 16px; text-decoration: none;
  border: 1px solid transparent;
  transition: background 0.35s ease, border-color 0.35s ease, transform 0.35s cubic-bezier(0.22,0.61,0.21,1);
}
.ag-exp:hover { background: var(--panel); border-color: var(--line-2); transform: translateX(4px); }
.ag-exp-meta { font-family: var(--ag-display), sans-serif; font-size: 0.72rem; color: var(--faint); letter-spacing: 0.04em; padding-top: 0.2rem; font-variant-numeric: tabular-nums; }
.ag-exp-body { position: relative; border-left: 1px solid var(--line); padding-left: 1.3rem; }
.ag-exp-dot {
  position: absolute; left: -4px; top: 6px; width: 8px; height: 8px; border-radius: 50%;
  background: var(--faint); transition: box-shadow 0.35s ease, background 0.35s ease;
}
.ag-exp:hover .ag-exp-dot, .ag-exp[data-live="1"] .ag-exp-dot {
  background: var(--magenta); box-shadow: 0 0 12px var(--magenta);
}
.ag-exp-top { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.4rem 0.6rem; }
.ag-exp-co { font-family: var(--ag-display), sans-serif; font-weight: 600; font-size: 1.06rem; color: var(--text); }
.ag-exp-role { font-size: 0.86rem; color: var(--mut); }
.ag-exp-badge {
  font-family: var(--ag-display), sans-serif; font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase;
  padding: 0.2rem 0.55rem; border-radius: 100px; color: #12060f;
  background: linear-gradient(100deg, var(--amber), var(--magenta));
}
.ag-exp-detail { margin: 0.5rem 0 0; color: var(--mut); font-size: 0.93rem; }
.ag-exp-cue {
  margin-top: 0.7rem; font-family: var(--ag-display), sans-serif; font-size: 0.68rem;
  letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); opacity: 0; transform: translateX(-4px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.ag-exp:hover .ag-exp-cue { opacity: 1; transform: none; }
@media (max-width: 560px) {
  .ag-exp { grid-template-columns: 1fr; gap: 0.4rem; }
  .ag-exp-body { border-left: none; padding-left: 0; }
  .ag-exp-dot { display: none; }
}

/* ── Generic entry (research / projects / education) ── */
.ag-entry { display: grid; grid-template-columns: 7.5rem 1fr; gap: 0 1.4rem; padding: 1.15rem 0; }
.ag-entry + .ag-entry { border-top: 1px solid var(--line); }
.ag-entry-meta { font-family: var(--ag-display), sans-serif; font-size: 0.72rem; color: var(--faint); padding-top: 0.2rem; }
.ag-entry-title { font-family: var(--ag-display), sans-serif; font-weight: 600; font-size: 1.02rem; color: var(--text); }
.ag-entry-sub { font-size: 0.86rem; color: var(--mut); }
.ag-entry-body { margin: 0.55rem 0 0; color: var(--mut); font-size: 0.93rem; max-width: 60ch; }
@media (max-width: 560px) { .ag-entry { grid-template-columns: 1fr; gap: 0.3rem; } }

/* ── Chips (project stacks / detail page) ────────────── */
.ag-chip {
  padding: 0.32rem 0.7rem; border-radius: 8px; border: 1px solid var(--line); background: rgba(255,255,255,0.02);
  font-size: 0.8rem; color: var(--mut); transition: border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
.ag-chip:hover { border-color: var(--line-2); color: var(--text); box-shadow: 0 0 16px -6px rgba(139,92,255,0.7); }

/* ── Footer ──────────────────────────────────────────── */
.ag-footer { margin-top: clamp(4rem, 9vw, 6rem); border-top: 1px solid var(--line); padding-top: 1.4rem; }
.ag-footer-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.6rem 1rem; font-family: var(--ag-display), sans-serif; font-size: 0.72rem; letter-spacing: 0.06em; color: var(--faint); }
.ag-footer-row .lead { color: var(--mut); }
.ag-footer-note { margin: 0.9rem 0 0; font-size: 0.72rem; color: var(--faint); font-family: var(--ag-display), sans-serif; letter-spacing: 0.06em; }

/* ── Experience modal ────────────────────────────────── */
.ag-modal-overlay {
  position: fixed; inset: 0; z-index: 100;
  display: flex; align-items: center; justify-content: center;
  padding: clamp(0.8rem, 4vw, 2.5rem);
  background: rgba(5,3,10,0.72); backdrop-filter: blur(9px);
  animation: ag-fade 0.25s ease both;
}
@keyframes ag-fade { from { opacity: 0; } to { opacity: 1; } }
.ag-modal {
  position: relative; width: min(640px, 100%); max-height: 88vh; overflow-y: auto;
  border-radius: 18px; border: 1px solid var(--line-2);
  background: linear-gradient(180deg, rgba(23,14,42,0.97), rgba(11,6,20,0.97));
  box-shadow: 0 40px 120px -40px rgba(139,92,255,0.85), inset 0 0 0 1px rgba(255,255,255,0.02);
  padding: clamp(1.6rem, 4vw, 2.6rem);
  animation: ag-modal-in 0.4s cubic-bezier(0.22,0.61,0.21,1) both;
  scrollbar-width: thin; scrollbar-color: var(--line-2) transparent;
}
.ag-modal::-webkit-scrollbar { width: 8px; }
.ag-modal::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 8px; }
.ag-modal::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px;
  background: linear-gradient(90deg, var(--blue), var(--magenta), var(--violet));
  opacity: 0.8;
}
@keyframes ag-modal-in { from { opacity: 0; transform: translateY(22px) scale(0.985); } to { opacity: 1; transform: none; } }
.ag-modal-close {
  position: absolute; top: 0.9rem; right: 0.9rem; z-index: 2;
  width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 50%; border: 1px solid var(--line-2); background: rgba(255,255,255,0.03);
  color: var(--mut); font-size: 0.85rem; cursor: pointer;
  transition: color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}
.ag-modal-close:hover { color: #fff; border-color: rgba(255,45,149,0.6); box-shadow: 0 0 20px -4px rgba(255,45,149,0.7); transform: rotate(90deg); }
.ag-modal-eyebrow { margin: 0.2rem 0 0; font-family: var(--ag-display), sans-serif; font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--blue); text-shadow: 0 0 14px rgba(34,211,255,0.5); }
.ag-modal-title {
  margin: 0.6rem 0 0; font-family: var(--ag-display), sans-serif; font-weight: 700;
  font-size: clamp(1.8rem, 6vw, 2.8rem); line-height: 1.02; letter-spacing: -0.01em;
  background: linear-gradient(100deg, #fff, var(--amber) 45%, var(--magenta) 80%, var(--violet));
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 30px rgba(255,45,149,0.25));
}
.ag-modal-sub { font-size: 0.6em; color: var(--mut); -webkit-text-fill-color: var(--mut); letter-spacing: normal; }
.ag-modal-tag { margin: 0.8rem 0 0; font-size: 1.05rem; color: var(--text); }
.ag-detail-meta { display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; margin-top: 1.3rem; font-family: var(--ag-display), sans-serif; font-size: 0.74rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); }
.ag-detail-meta b { color: var(--mut); font-weight: 500; }
.ag-detail-rule { height: 1px; margin: 2.2rem 0; background: linear-gradient(90deg, var(--line-2), transparent); }
.ag-detail-body p { margin: 0 0 1.15rem; color: var(--mut); font-size: 1.02rem; line-height: 1.75; max-width: 62ch; }
.ag-detail-h { font-family: var(--ag-display), sans-serif; font-size: 0.74rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text); margin: 2.4rem 0 1.1rem; }
.ag-hi { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.8rem; }
.ag-hi li { position: relative; padding-left: 1.6rem; color: var(--mut); font-size: 0.98rem; line-height: 1.55; }
.ag-hi li::before {
  content: ""; position: absolute; left: 0; top: 0.5em; width: 8px; height: 8px; border-radius: 50%;
  background: linear-gradient(var(--blue), var(--magenta)); box-shadow: 0 0 8px var(--magenta);
}
.ag-stack { display: flex; flex-wrap: wrap; gap: 0.55rem; }
.ag-stack .ag-chip { border-color: var(--line-2); }

/* clickable rows are <button> now — reset UA styling */
.ag-exp { font: inherit; color: inherit; background: transparent; cursor: pointer; text-align: left; width: 100%; }

/* ── Projects: collage of outlined boxes ─────────────── */
.ag-proj-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 1rem;
}
.ag-proj {
  position: relative; display: flex; flex-direction: column; gap: 0.65rem;
  padding: 1.4rem 1.3rem 1.4rem; border-radius: 14px; overflow: hidden;
  border: 1px solid var(--line-2); background: var(--panel); backdrop-filter: blur(10px);
  font: inherit; color: inherit; text-align: left; cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.22,0.61,0.21,1), border-color 0.35s ease, box-shadow 0.35s ease;
}
.ag-proj:hover { transform: translateY(-5px); border-color: rgba(34,211,255,0.5); box-shadow: 0 26px 60px -34px rgba(34,211,255,0.7); }
.ag-proj-corner { position: absolute; top: 0; right: 0; width: 46px; height: 46px; background: linear-gradient(225deg, rgba(255,45,149,0.5), transparent 68%); }
.ag-proj-name { margin: 0; font-family: var(--ag-display), sans-serif; font-weight: 600; font-size: 1.12rem; color: var(--text); }
.ag-proj-blurb { margin: 0; flex: 1; color: var(--mut); font-size: 0.9rem; line-height: 1.5; }
.ag-proj-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.ag-proj-stack span {
  font-family: var(--ag-display), sans-serif; font-size: 0.6rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--faint); border: 1px solid var(--line); border-radius: 6px; padding: 0.2rem 0.45rem;
}
.ag-proj-cue {
  font-family: var(--ag-display), sans-serif; font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--blue); opacity: 0; transform: translateX(-4px); transition: opacity 0.35s ease, transform 0.35s ease;
}
.ag-proj:hover .ag-proj-cue { opacity: 1; transform: none; }

/* ── Terminal launcher (follows scroll) ──────────────── */
.ag-launcher {
  position: fixed; right: clamp(1rem, 3vw, 2rem); bottom: clamp(1rem, 3vw, 2rem); z-index: 60;
  display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.7rem 1.15rem;
  border-radius: 100px; border: 1px solid var(--line-2);
  background: linear-gradient(180deg, rgba(23,14,42,0.92), rgba(11,6,20,0.92)); backdrop-filter: blur(10px);
  color: var(--text); font-family: var(--ag-display), sans-serif; font-size: 0.72rem; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
  box-shadow: 0 16px 40px -18px rgba(139,92,255,0.85);
  opacity: 0; transform: translateY(14px) scale(0.96); pointer-events: none;
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.22,0.61,0.21,1), border-color 0.3s ease, box-shadow 0.3s ease;
}
.ag-launcher.is-shown { opacity: 1; transform: none; pointer-events: auto; }
.ag-launcher:hover { border-color: rgba(34,211,255,0.6); box-shadow: 0 0 26px -4px rgba(34,211,255,0.6), 0 16px 40px -18px rgba(139,92,255,0.85); }
.ag-launcher-dot { width: 8px; height: 8px; border-radius: 50%; background: #28c840; box-shadow: 0 0 10px #28c840; animation: ag-pulse 2.4s ease-in-out infinite; }

/* ── Interactive console ─────────────────────────────── */
.ag-console {
  position: relative; width: min(680px, 100%); height: min(72vh, 560px);
  display: flex; flex-direction: column; overflow: hidden; border-radius: 14px;
  border: 1px solid var(--line-2);
  background: linear-gradient(180deg, rgba(16,9,32,0.98), rgba(9,4,18,0.98));
  box-shadow: 0 40px 120px -40px rgba(139,92,255,0.85);
  animation: ag-modal-in 0.4s cubic-bezier(0.22,0.61,0.21,1) both;
}
.ag-console-x { margin-left: auto; background: none; border: none; color: var(--faint); cursor: pointer; font-size: 0.8rem; transition: color 0.25s ease; }
.ag-console-x:hover { color: #fff; }
.ag-console-scroll {
  flex: 1; overflow-y: auto; padding: 1rem 1.1rem 1.2rem; cursor: text;
  font-family: var(--ag-display), ui-monospace, monospace; font-size: 0.82rem; line-height: 1.7; color: #9fe8c9;
  scrollbar-width: thin; scrollbar-color: var(--line-2) transparent;
}
.ag-console-scroll::-webkit-scrollbar { width: 8px; }
.ag-console-scroll::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 8px; }
.ag-console-entry { margin-bottom: 0.55rem; }
.ag-console-cmd { color: var(--text); }
.ag-console-prompt { color: var(--blue); }
.ag-console-out { white-space: pre-wrap; word-break: break-word; }
.ag-console .t-accent { color: var(--magenta); text-shadow: 0 0 10px rgba(255,45,149,0.4); }
.ag-console .t-dim { color: var(--faint); }
.ag-console .t-ok { color: #28c840; }
.ag-console .t-err { color: #ff5f57; }
.ag-console-form { display: flex; align-items: center; gap: 0.5rem; }
.ag-console-input { flex: 1; min-width: 0; background: none; border: none; outline: none; color: var(--text); font: inherit; caret-color: var(--magenta); }
.ag-console-input::placeholder { color: var(--faint); }
.ag-cmd-chip {
  display: inline-block; background: rgba(34,211,255,0.08); border: 1px solid var(--line-2); border-radius: 6px;
  padding: 0.02rem 0.4rem; margin: 0 0.05rem; color: var(--blue); font: inherit; cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.ag-cmd-chip:hover { background: rgba(34,211,255,0.16); color: #bff0ff; border-color: rgba(34,211,255,0.6); }

@media (prefers-reduced-motion: reduce) {
  .ag *, .ag *::before, .ag *::after { animation: none !important; transition-duration: 0.001ms !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .ag-modal-overlay, .ag-modal { animation: none !important; }
}
`;
