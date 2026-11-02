// Metropolitan editorial theme — light, architectural, sophisticated. A warm
// bone paper base, cool charcoal ink, one confident steel-blue accent, serif
// display + grotesque body + refined mono for labels. Scoped under `.ag`.
export const agCss = `
.ag {
  --paper: #f3f1ea;
  --surface: #fbfaf5;
  --ink: #1c1f26;
  --body: #40434b;
  --muted: #65686e;
  --faint: #6c6f73;
  --line: #e3e0d6;
  --line-2: #d0ccc0;
  --accent: #345b7c;
  --accent-ink: #274863;
  --accent-soft: rgba(52, 91, 124, 0.09);
  --ok: #3f7d5a;
  --err: #a5473b;

  position: relative;
  min-height: 100dvh;
  color: var(--body);
  font-family: var(--ag-body), system-ui, sans-serif;
  font-weight: 400;
  line-height: 1.65;
  overflow-x: clip;
  isolation: isolate;
}
.ag ::selection { background: var(--accent); color: #fff; }
.ag a { color: inherit; }

/* fixed atmosphere */
.ag-sky {
  position: fixed; inset: 0; z-index: -3;
  background:
    radial-gradient(120% 90% at 50% -20%, #ffffff 0%, transparent 45%),
    var(--paper);
}
/* ── Nav ─────────────────────────────────────────────── */
.ag-nav {
  position: sticky; top: 0; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 1.5rem;
  padding: 1.05rem clamp(1.1rem, 5vw, 3rem);
  background: rgba(243, 241, 234, 0.82); backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}
.ag-logo {
  display: inline-flex; align-items: center; gap: 0.6rem;
  font-family: var(--ag-mono), monospace; font-weight: 500;
  letter-spacing: 0.1em; font-size: 0.74rem; white-space: nowrap; text-transform: uppercase;
  color: var(--ink); text-decoration: none;
}
.ag-logo-mark {
  width: 9px; height: 9px; border-radius: 50%; flex: none;
  background: var(--accent);
}
.ag-links { display: flex; gap: 1.9rem; font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; }
.ag-links a { color: var(--muted); text-decoration: none; transition: color 0.25s ease; position: relative; }
.ag-links a:hover { color: var(--ink); }
.ag-links a::after {
  content: ""; position: absolute; left: 0; bottom: -5px; width: 0; height: 1px;
  background: var(--accent); transition: width 0.3s cubic-bezier(0.22,0.61,0.21,1);
}
.ag-links a:hover::after { width: 100%; }
@media (max-width: 860px) { .ag-links { display: none; } }

/* ── Buttons ─────────────────────────────────────────── */
.ag-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.7rem 1.3rem; border-radius: 3px;
  font-family: var(--ag-mono), monospace; font-size: 0.72rem; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
  will-change: transform;
}
.ag-btn--solid { color: #fff; background: var(--accent); }
.ag-btn--solid:hover { background: var(--accent-ink); }
.ag-btn--ghost { color: var(--ink); border-color: var(--line-2); background: transparent; }
.ag-btn--ghost:hover { border-color: var(--accent); color: var(--accent); }

.ag-inline {
  display: inline-flex; align-items: center; gap: 0.35rem;
  color: var(--accent); text-decoration: none; font-size: 0.92rem;
  border-bottom: 1px solid var(--line-2); transition: border-color 0.25s ease, color 0.25s ease;
}
.ag-inline:hover { color: var(--accent-ink); border-color: var(--accent); }

/* ── Shell ───────────────────────────────────────────── */
.ag-wrap { max-width: 1100px; margin: 0 auto; padding: clamp(1rem, 3vw, 2rem) clamp(1.1rem, 5vw, 2.6rem) 0; }

/* terminal window (intro + shared with console) */
.ag-term {
  position: relative; z-index: 1; width: 100%; max-width: 560px;
  border: 1px solid var(--line-2); border-radius: 8px; overflow: hidden;
  background: var(--surface);
  box-shadow: 0 30px 60px -40px rgba(28,31,38,0.4), 0 2px 8px -4px rgba(28,31,38,0.12);
}
.ag-term--btn {
  display: block; width: 100%; text-align: left; font: inherit; color: inherit; cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.22,0.61,0.21,1), border-color 0.35s ease, box-shadow 0.35s ease;
}
.ag-term--btn:hover {
  transform: translateY(-3px); border-color: var(--accent);
  box-shadow: 0 40px 70px -44px rgba(28,31,38,0.5), 0 4px 12px -4px rgba(52,91,124,0.25);
}
.ag-term-bar {
  display: flex; align-items: center; gap: 0.7rem;
  padding: 0.6rem 0.9rem; border-bottom: 1px solid var(--line); background: #efece4;
}
.ag-term-dots { display: inline-flex; gap: 6px; }
.ag-term-dots i { width: 10px; height: 10px; border-radius: 50%; display: block; }
.ag-term-dots i:nth-child(1) { background: #e0685f; }
.ag-term-dots i:nth-child(2) { background: #e2b23c; }
.ag-term-dots i:nth-child(3) { background: #62b25a; }
.ag-term-title { font-family: var(--ag-mono), monospace; font-size: 0.66rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); }
.ag-term-hint { margin-left: auto; font-family: var(--ag-mono), monospace; font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--faint); transition: color 0.3s ease; }
.ag-term--btn:hover .ag-term-hint { color: var(--accent); }
.ag-term-body {
  padding: 1.1rem 1.2rem 1.3rem;
  font-family: var(--ag-mono), monospace; font-size: clamp(0.74rem, 1.7vw, 0.84rem);
  line-height: 1.9; color: var(--body); min-height: 12.5em;
}
.ag-term-line { white-space: pre-wrap; word-break: break-word; }
.ag-term-line.t-sys { color: var(--accent); }
.ag-term-line.t-dim { color: var(--muted); }
.ag-term-ok { color: var(--ok); }

.ag-caret {
  display: inline-block; width: 0.5em; height: 1.05em; margin-left: 2px;
  vertical-align: text-bottom; background: var(--accent); animation: ag-blink 1s steps(1) infinite;
}
@keyframes ag-blink { 50% { opacity: 0; } }

/* ── Hero (name / identity) ──────────────────────────── */
.ag-hero {
  position: relative;
  display: flex; align-items: center;
  padding-block: 1.5rem 2rem; scroll-margin-top: 6rem;
}
.ag-reveal-block { position: relative; z-index: 1; width: 100%; }
.ag-status {
  display: inline-flex; align-items: center; gap: 0.55rem;
  font-family: var(--ag-mono), monospace; font-size: 0.66rem; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--accent);
}
.ag-status-dot {
  width: 7px; height: 7px; border-radius: 50%; background: var(--ok);
  box-shadow: 0 0 0 3px rgba(63,125,90,0.1);
}
@keyframes ag-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

.ag-hero-row { display: flex; align-items: center; justify-content: space-between; gap: 2.5rem; margin-top: 1.6rem; }
.ag-name {
  font-family: var(--ag-display), Georgia, serif; font-weight: 600;
  font-size: clamp(2.8rem, 7vw, 5.1rem); line-height: 0.98; letter-spacing: -0.02em; margin: 0;
  color: var(--ink);
}
.ag-role { margin: 1rem 0 0; font-family: var(--ag-mono), monospace; font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.ag-bio { margin: 1.4rem 0 0; max-width: 46ch; color: var(--body); font-size: clamp(1rem, 2vw, 1.15rem); line-height: 1.75; }
.ag-cta-row { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-top: 1.9rem; }
.ag-social { margin-top: 1.9rem; display: flex; flex-wrap: wrap; gap: 0.6rem 1.6rem; font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.06em; text-transform: uppercase; }
.ag-social a { display: inline-flex; align-items: center; gap: 0.3rem; color: var(--muted); text-decoration: none; transition: color 0.25s ease; }
.ag-social a:hover { color: var(--accent); }
.ag-social a span { color: var(--faint); }

.ag-portrait {
  position: relative; flex: none; width: 168px; height: 224px; border-radius: 4px; overflow: hidden;
  border: 1px solid var(--line-2); box-shadow: 0 30px 50px -34px rgba(28,31,38,0.4);
}
.ag-portrait img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.ag-portrait:hover img { transform: scale(1.03); }
@media (max-width: 620px) { .ag-portrait { display: none; } }

/* ── Section heads ───────────────────────────────────── */
.ag-section { margin-top: clamp(2.7rem, 6vw, 4.3rem); scroll-margin-top: 6rem; }
.ag-sec-head { display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 1.4rem; padding-bottom: 0.9rem; border-bottom: 1px solid var(--line); }
.ag-sec-n { font-family: var(--ag-mono), monospace; font-size: 0.72rem; color: var(--accent); }
.ag-sec-title { font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: 1.6rem; letter-spacing: -0.01em; color: var(--ink); margin: 0; }
.ag-sec-rule { flex: 1; }

.ag-card-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.3rem; }
.ag-card-tags span {
  font-family: var(--ag-mono), monospace; font-size: 0.58rem; letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--muted); border: 1px solid var(--line); border-radius: 3px; padding: 0.18rem 0.44rem;
}
/* ── Contact ─────────────────────────────────────────── */
.ag-contact { scroll-margin-top: 5rem; margin-top: clamp(4rem, 10vw, 7rem); padding: clamp(3rem, 8vw, 5rem) 0; border-top: 1px solid var(--line); }
.ag-contact-eyebrow { font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); }
.ag-contact-title { margin: 0.9rem 0 0; font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: clamp(1.9rem, 5vw, 2.8rem); line-height: 1.05; letter-spacing: -0.02em; color: var(--ink); }
.ag-contact-sub { margin: 1.1rem 0 0; max-width: 48ch; color: var(--body); font-size: 1.05rem; }
.ag-contact-list { list-style: none; margin: 2.2rem 0 0; padding: 0; max-width: 34rem; }
.ag-contact-list li { display: flex; align-items: baseline; gap: 1.2rem; padding: 0.85rem 0; border-top: 1px solid var(--line); }
.ag-contact-list li:last-child { border-bottom: 1px solid var(--line); }
.ag-contact-key { flex: 0 0 5rem; font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.ag-contact-list a { color: var(--ink); text-decoration: none; font-size: 1.05rem; transition: color 0.25s ease; }
.ag-contact-list a:hover { color: var(--accent); }

.ag-footer { border-top: 1px solid var(--line); padding: 1.6rem 0 6rem; }
.ag-footer-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.6rem 1rem; font-family: var(--ag-mono), monospace; font-size: 0.68rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--faint); }
.ag-footer-row .lead { color: var(--muted); }

/* ── Modal ───────────────────────────────────────────── */
.ag-modal-overlay {
  position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
  padding: clamp(0.8rem, 4vw, 2.5rem); background: rgba(24,26,32,0.42); backdrop-filter: blur(4px);
  animation: ag-fade 0.25s ease both;
}
@keyframes ag-fade { from { opacity: 0; } to { opacity: 1; } }
.ag-modal {
  position: relative; width: min(640px, 100%); max-height: 88vh; overflow-y: auto;
  border-radius: 8px; border: 1px solid var(--line-2); background: var(--surface);
  box-shadow: 0 50px 100px -40px rgba(24,26,32,0.5);
  padding: clamp(1.7rem, 4vw, 2.8rem); animation: ag-modal-in 0.4s cubic-bezier(0.22,0.61,0.21,1) both;
}
.ag-modal::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: var(--accent); }
@keyframes ag-modal-in { from { opacity: 0; transform: translateY(20px) scale(0.99); } to { opacity: 1; transform: none; } }
.ag-modal-close {
  position: absolute; top: 1rem; right: 1rem; z-index: 2; width: 34px; height: 34px;
  display: inline-flex; align-items: center; justify-content: center; border-radius: 50%;
  border: 1px solid var(--line-2); background: var(--paper); color: var(--muted); font-size: 0.85rem; cursor: pointer;
  transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.ag-modal-close:hover { color: var(--accent); border-color: var(--accent); transform: rotate(90deg); }
.ag-modal-eyebrow-row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.6rem 1rem; padding-right: 2.6rem; }
.ag-modal-eyebrow { margin: 0.2rem 0 0; font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); }
.ag-modal-link { margin-top: 0.2rem; font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.06em; }
.ag-modal-title { margin: 0.7rem 0 0; font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: clamp(1.9rem, 5vw, 2.7rem); line-height: 1.05; letter-spacing: -0.015em; color: var(--ink); }
.ag-modal-sub { font-size: 0.55em; color: var(--muted); font-weight: 400; font-style: italic; }
.ag-modal-tag { margin: 0.8rem 0 0; font-size: 1.08rem; color: var(--body); font-style: italic; font-family: var(--ag-display), Georgia, serif; }
.ag-detail-meta { display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; margin-top: 1.3rem; font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--faint); }
.ag-detail-meta b { color: var(--muted); font-weight: 500; }
.ag-detail-rule { height: 1px; margin: 2rem 0; background: var(--line); }
.ag-detail-body p { margin: 0 0 1.15rem; color: var(--body); font-size: 1.02rem; line-height: 1.75; max-width: 62ch; }
.ag-detail-h { font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); margin: 2.2rem 0 1.1rem; }
.ag-hi { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.75rem; }
.ag-hi li { position: relative; padding-left: 1.5rem; color: var(--body); font-size: 0.98rem; line-height: 1.55; }
.ag-hi li::before { content: ""; position: absolute; left: 0; top: 0.62em; width: 8px; height: 1px; background: var(--accent); }
.ag-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.ag-chip {
  padding: 0.3rem 0.65rem; border-radius: 3px; border: 1px solid var(--line-2); background: var(--paper);
  font-family: var(--ag-mono), monospace; font-size: 0.72rem; color: var(--muted);
  transition: border-color 0.25s ease, color 0.25s ease;
}
.ag-chip:hover { border-color: var(--accent); color: var(--accent); }

/* ── Terminal launcher (follows scroll) ──────────────── */
.ag-launcher {
  position: fixed; right: clamp(1rem, 3vw, 2rem); bottom: clamp(1rem, 3vw, 2rem); z-index: 60;
  display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.65rem 1.15rem;
  border-radius: 4px; border: 1px solid var(--line-2); background: var(--surface);
  color: var(--ink); font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
  box-shadow: 0 16px 34px -18px rgba(28,31,38,0.4);
  opacity: 0; transform: translateY(14px); pointer-events: none;
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.22,0.61,0.21,1), border-color 0.3s ease, box-shadow 0.3s ease;
}
.ag-launcher.is-shown { opacity: 1; transform: none; pointer-events: auto; }
.ag-launcher:hover { border-color: var(--accent); color: var(--accent); box-shadow: 0 20px 40px -18px rgba(52,91,124,0.45); }
.ag-launcher-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }

/* ── Interactive console ─────────────────────────────── */
.ag-console {
  position: relative; width: min(680px, 100%); height: min(72vh, 560px);
  display: flex; flex-direction: column; overflow: hidden; border-radius: 8px;
  border: 1px solid var(--line-2); background: var(--surface);
  box-shadow: 0 50px 100px -40px rgba(24,26,32,0.5);
  animation: ag-modal-in 0.4s cubic-bezier(0.22,0.61,0.21,1) both;
}
.ag-console-x { margin-left: auto; background: none; border: none; color: var(--faint); cursor: pointer; font-size: 0.8rem; transition: color 0.25s ease; }
.ag-console-x:hover { color: var(--accent); }
.ag-console-scroll {
  flex: 1; overflow-y: auto; padding: 1rem 1.15rem 1.2rem; cursor: text;
  font-family: var(--ag-mono), monospace; font-size: 0.82rem; line-height: 1.7; color: var(--body);
  scrollbar-width: thin; scrollbar-color: var(--line-2) transparent;
}
.ag-console-scroll::-webkit-scrollbar { width: 8px; }
.ag-console-scroll::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 8px; }
.ag-console-entry { margin-bottom: 0.55rem; }
.ag-console-cmd { color: var(--ink); }
.ag-console-prompt { color: var(--accent); }
.ag-console-out { white-space: pre-wrap; word-break: break-word; }
.ag-console .t-accent { color: var(--accent); }
.ag-console .t-dim { color: var(--faint); }
.ag-console .t-ok { color: var(--ok); }
.ag-console .t-err { color: var(--err); }
.ag-console-form { display: flex; align-items: center; gap: 0.5rem; }
.ag-console-input { flex: 1; min-width: 0; background: none; border: none; outline: none; color: var(--ink); font: inherit; caret-color: var(--accent); }
.ag-console-input::placeholder { color: var(--faint); }
.ag-cmd-chip {
  display: inline-block; background: var(--accent-soft); border: 1px solid var(--line-2); border-radius: 3px;
  padding: 0.02rem 0.4rem; margin: 0 0.05rem; color: var(--accent); font: inherit; cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.ag-cmd-chip:hover { background: rgba(52,91,124,0.16); border-color: var(--accent); }

/* ── City Drive game overlay ─────────────────────────── */
.ag-game-overlay { position: fixed; inset: 0; z-index: 120; background: #0b0d10; overflow: hidden; }
.ag-game-canvas { position: absolute; inset: 0; }
.ag-game-canvas canvas { display: block; }
.ag-game-hud {
  position: absolute; top: 1.1rem; left: 1.2rem; z-index: 2;
  font-family: var(--ag-mono), monospace; color: #fff;
}
.ag-game-score { font-size: 0.85rem; letter-spacing: 0.06em; text-transform: uppercase; opacity: 0.9; }
.ag-game-score b { font-size: 1.5rem; font-family: var(--ag-display), Georgia, serif; letter-spacing: 0; }
.ag-game-close {
  position: absolute; top: 1rem; right: 1.1rem; z-index: 3;
  width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 50%; border: 1px solid rgba(255,255,255,0.25); background: rgba(0,0,0,0.3);
  color: #fff; font-size: 0.9rem; cursor: pointer; transition: border-color 0.25s ease, transform 0.25s ease;
}
.ag-game-close:hover { border-color: #fff; transform: rotate(90deg); }
.ag-game-panel {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 3;
  display: flex; flex-direction: column; align-items: center; gap: 0.7rem; text-align: center;
  padding: 2rem 2.4rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14);
  background: rgba(12,14,18,0.72); backdrop-filter: blur(8px); color: #fff; max-width: 90vw;
}
.ag-game-panel h3 { margin: 0; font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: 1.8rem; }
.ag-game-panel p { margin: 0; color: rgba(255,255,255,0.75); font-size: 0.98rem; }
.ag-game-panel p b { color: #fff; }
.ag-game-panel .ag-btn { margin-top: 0.4rem; }
.ag-game-keys, .ag-game-hint {
  font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.08em;
  text-transform: uppercase; color: rgba(255,255,255,0.55);
}
.ag-game-hint { position: absolute; bottom: 1.3rem; left: 50%; transform: translateX(-50%); z-index: 2; }

/* Readable, résumé-like experience hierarchy. */
.ag .ag-btn--solid { color: #fff; }
.ag :focus-visible { outline: 2px solid var(--accent); outline-offset: 5px; }
.ag-skip-link { position: fixed; top: -5rem; left: 1rem; z-index: 200; padding: 0.7rem 1rem; background: var(--surface); border: 1px solid var(--accent); }
.ag-skip-link:focus { top: 1rem; }
#experience { margin-top: 1.8rem; }
.ag-research-link { font-size: 0.78rem; margin-right: 1.3rem; }
.ag-hero-context { margin-top: 1rem; color: var(--muted); font-size: 0.82rem; }
.ag-experience { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 2.4rem; padding: 2rem 0; border-bottom: 1px solid var(--line); }
.ag-experience:first-child { padding-top: 1.1rem; }
.ag-experience h3, .ag-project h3, .ag-secondary-entry h3, .ag-research-entry h3, .ag-education h3 {
  margin: 0; color: var(--ink); font-family: var(--ag-display), Georgia, serif; font-size: 1.5rem; font-weight: 500; line-height: 1.25; letter-spacing: -0.015em;
}
.ag-entry-period { margin: 0; font-family: var(--ag-mono), monospace; font-size: 0.68rem; line-height: 1.8; color: var(--muted); }
.ag-entry-location { margin: 0.35rem 0 0; font-size: 0.78rem; color: var(--muted); }
.ag-current-badge { display: inline-block; margin-top: 0.8rem; padding: 0.15rem 0.5rem; color: var(--accent-ink); background: var(--accent-soft); font-family: var(--ag-mono), monospace; font-size: 0.62rem; }
.ag-entry-role { margin: 0.4rem 0 0; font-size: 0.86rem; color: var(--body); font-weight: 500; }
.ag-entry-summary { margin: 0.75rem 0 0; font-size: 0.94rem; color: var(--body); }
.ag-experience-outcomes { list-style: disc; padding-left: 1.1rem; margin: 0.9rem 0 0; display: grid; gap: 0.55rem; font-size: 0.9rem; line-height: 1.7; }
.ag-experience-outcomes li { padding-left: 0.2rem; }
.ag-experience-outcomes li::marker { color: var(--accent); font-size: 0.7em; }
.ag-entry-bottom { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.5rem 1rem; margin-top: 1.2rem; }
.ag-entry-stack { margin: 0; color: var(--muted); font-size: 0.69rem; font-family: var(--ag-mono), monospace; }
.ag-text-button { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.25rem 0; border: 0; border-bottom: 1px solid var(--line-2); border-radius: 0; background: transparent; color: var(--accent); cursor: pointer; font-family: var(--ag-mono), monospace; font-size: 0.68rem; line-height: 1.6; text-align: left; }
.ag-text-button:hover { border-color: var(--accent); color: var(--accent-ink); }
.ag-project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; }
.ag-project { display: flex; flex-direction: column; align-items: flex-start; padding: 1.6rem; border: 1px solid var(--line-2); background: rgba(251,250,245,0.6); }
.ag-project-label { margin: 0 0 1.1rem; color: var(--accent); font-size: 0.61rem; text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--ag-mono), monospace; }
.ag-project h3 { font-size: 1.4rem; }
.ag-project-description { margin: 0.9rem 0 1rem; font-size: 0.92rem; line-height: 1.75; }
.ag-project .ag-card-tags { margin-bottom: 1.4rem; }
.ag-project .ag-text-button { margin-top: auto; }
.ag-card-tags span { text-transform: none; letter-spacing: 0; font-size: 0.65rem; }
.ag-more { margin-top: 1.4rem; border-bottom: 1px solid var(--line); }
.ag-more summary { display: list-item; padding: 0.8rem 0; color: var(--ink); font-size: 0.83rem; cursor: pointer; }
.ag-more summary::marker { color: var(--accent); }
.ag-more summary span { margin-left: 0.7rem; font-size: 0.66rem; font-family: var(--ag-mono), monospace; color: var(--muted); }
.ag-more[open] > summary { margin-bottom: 1.2rem; }
.ag-more .ag-project-grid { padding-bottom: 1.4rem; }
.ag-secondary-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.6rem; padding-bottom: 1.5rem; }
.ag-secondary-entry h3 { font-size: 1.15rem; margin-top: 0.6rem; }
.ag-secondary-entry > p:not([class]) { margin: 0.65rem 0; font-size: 0.88rem; }
.ag-research-entry { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 2.4rem; padding: 1.3rem 0; border-bottom: 1px solid var(--line); }
.ag-research-entry h3 { font-size: 1.25rem; }
.ag-research-entry h3 span { color: var(--muted); font-size: 0.85rem; font-family: var(--ag-body), sans-serif; }
.ag-research-entry div > p { margin: 0.6rem 0; font-size: 0.9rem; }
.ag-education { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.8rem 2rem; padding: 0.4rem 0 1.5rem; }
.ag-education h3 { font-size: 1.3rem; }
.ag-education div p { margin: 0.5rem 0 0; font-size: 0.9rem; }
.ag-personal { margin-top: 3rem; border-top: 1px solid var(--line); }
.ag-personal-content { display: grid; grid-template-columns: 1.1fr 1fr; gap: 2rem; padding-bottom: 2rem; align-items: center; }
.ag-personal video { width: 100%; aspect-ratio: 4/3; object-fit: cover; background: #1c1f26; }
.ag-personal h2 { color: var(--ink); font-family: var(--ag-display), Georgia, serif; font-size: 1.5rem; }
.ag-personal p { margin: 0.7rem 0; font-size: 0.9rem; }
.ag-personal code { font-family: var(--ag-mono), monospace; font-size: 0.85em; }
/* Native dialog provides focus containment and makes the page behind it inert. */
dialog.ag-modal-overlay { margin: 0; width: 100%; height: 100%; min-height: 0; max-width: none; max-height: none; border: 0; background: transparent; backdrop-filter: none; }
dialog.ag-modal-overlay::backdrop { background: rgba(24,26,32,0.42); backdrop-filter: blur(4px); }
.ag-modal-role { margin: 0.7rem 0 0; font-size: 0.92rem; color: var(--muted); }
@media (max-width: 700px) {
  .ag-experience, .ag-research-entry { grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
  .ag-experience-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.3rem 0.8rem; }
  .ag-entry-location, .ag-current-badge { margin-top: 0; }
  .ag-secondary-list { grid-template-columns: 1fr; }
  .ag-personal-content { grid-template-columns: 1fr; }
}
@media (max-width: 540px) {
  .ag-nav { gap: 0.8rem; padding: 1rem 1.1rem; }
  .ag-nav .ag-btn { padding: 0.6rem 0.7rem; font-size: 0.63rem; }
  .ag-logo { font-size: 0.66rem; letter-spacing: 0.08em; }
  .ag-role { font-size: 0.66rem; }
  .ag-status { font-size: 0.6rem; letter-spacing: 0.04em; }
  .ag-project-grid { grid-template-columns: 1fr; }
  .ag-more summary span { display: block; margin: 0.3rem 0 0; }
  .ag-contact-list li { flex-direction: column; gap: 0.35rem; }
  .ag-contact-key { flex-basis: auto; }
  .ag-contact-list a { font-size: 0.95rem; overflow-wrap: anywhere; }
}
@media print {
  .ag-nav, .ag-launcher, .ag-personal, .ag-text-button, .ag-skip-link { display: none; }
  .ag-wrap { max-width: none; padding: 0; }
  .ag-experience, .ag-project { break-inside: avoid; }
  .ag-section { margin-top: 2rem; }
}

@media (prefers-reduced-motion: reduce) {
  .ag *, .ag *::before, .ag *::after { animation: none !important; transition-duration: 0.001ms !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .ag-modal-overlay, .ag-modal, .ag-console { animation: none !important; }
}
`;
