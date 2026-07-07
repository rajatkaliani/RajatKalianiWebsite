// Metropolitan editorial theme — light, architectural, sophisticated. A warm
// bone paper base, cool charcoal ink, one confident steel-blue accent, serif
// display + grotesque body + refined mono for labels. Scoped under `.ag`.
export const agCss = `
.ag {
  --paper: #f3f1ea;
  --surface: #fbfaf5;
  --ink: #1c1f26;
  --body: #40434b;
  --muted: #71747b;
  --faint: #a3a39c;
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
/* subtle fixed city skyline behind the whole page (the "in the city" motif) */
.ag-scan {
  position: fixed; inset: 0; z-index: -2; pointer-events: none; opacity: 0.05;
  background: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='480'%20height='220'%3E%3Cg%20fill='%231c1f26'%3E%3Crect%20x='0'%20y='140'%20width='38'%20height='80'/%3E%3Crect%20x='44'%20y='96'%20width='44'%20height='124'/%3E%3Crect%20x='94'%20y='158'%20width='26'%20height='62'/%3E%3Crect%20x='126'%20y='70'%20width='34'%20height='150'/%3E%3Crect%20x='166'%20y='118'%20width='48'%20height='102'/%3E%3Crect%20x='220'%20y='48'%20width='28'%20height='172'/%3E%3Crect%20x='254'%20y='128'%20width='40'%20height='92'/%3E%3Crect%20x='300'%20y='104'%20width='32'%20height='116'/%3E%3Crect%20x='338'%20y='150'%20width='30'%20height='70'/%3E%3Crect%20x='374'%20y='84'%20width='44'%20height='136'/%3E%3Crect%20x='424'%20y='134'%20width='34'%20height='86'/%3E%3C/g%3E%3C/svg%3E") repeat-x bottom;
  background-size: 520px auto;
  -webkit-mask-image: linear-gradient(180deg, transparent 62%, #000 100%);
  mask-image: linear-gradient(180deg, transparent 62%, #000 100%);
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
  letter-spacing: 0.2em; font-size: 0.74rem; text-transform: uppercase;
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
.ag-wrap { max-width: 1040px; margin: 0 auto; padding: clamp(2rem, 6vw, 3.5rem) clamp(1.1rem, 5vw, 2.6rem) 0; }

/* ── Intro splash: city video behind a translucent terminal ── */
.ag-intro {
  position: relative; z-index: 1; min-height: 100svh;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 1.5rem; padding: clamp(1.1rem, 5vw, 3rem); overflow: hidden;
}
.ag-hero-grid { display: none; }
.ag-intro-video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  z-index: 0; background: #10151c;
}
.ag-intro-overlay {
  position: absolute; inset: 0; z-index: 0;
  background: linear-gradient(180deg, rgba(16,22,30,0.42) 0%, rgba(16,22,30,0.66) 100%);
}
.ag-intro > .ag-term, .ag-intro > .ag-intro-skip { position: relative; z-index: 2; }
/* the terminal is glassy so the city shows through it */
.ag-intro .ag-term {
  background: rgba(250,249,244,0.62); backdrop-filter: blur(12px) saturate(1.15);
  border-color: rgba(255,255,255,0.35);
  box-shadow: 0 44px 90px -44px rgba(0,0,0,0.65);
}
.ag-intro .ag-term-bar { background: rgba(240,237,229,0.4); border-bottom-color: rgba(255,255,255,0.25); }
.ag-intro-skip {
  background: none; border: none; cursor: pointer;
  font-family: var(--ag-mono), monospace; font-size: 0.68rem; letter-spacing: 0.14em;
  text-transform: uppercase; color: rgba(255,255,255,0.78);
  transition: color 0.3s ease, transform 0.3s ease; animation: ag-bob 1.7s ease-in-out infinite;
}
.ag-intro-skip:hover { color: #fff; }
@keyframes ag-bob { 50% { transform: translateY(3px); } }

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
  position: relative; min-height: 84svh;
  display: flex; align-items: center;
  padding-block: clamp(2rem, 8vh, 5rem); scroll-margin-top: 1rem;
}
.ag-reveal-block { position: relative; z-index: 1; width: 100%; }
.ag-status {
  display: inline-flex; align-items: center; gap: 0.55rem;
  font-family: var(--ag-mono), monospace; font-size: 0.7rem; letter-spacing: 0.16em;
  text-transform: uppercase; color: var(--accent);
}
.ag-status-dot {
  width: 7px; height: 7px; border-radius: 50%; background: var(--ok);
  box-shadow: 0 0 0 3px rgba(63,125,90,0.16); animation: ag-pulse 2.8s ease-in-out infinite;
}
@keyframes ag-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

.ag-hero-row { display: flex; align-items: center; justify-content: space-between; gap: 2.5rem; margin-top: 1.6rem; }
.ag-name {
  font-family: var(--ag-display), Georgia, serif; font-weight: 600;
  font-size: clamp(3rem, 9vw, 6rem); line-height: 0.98; letter-spacing: -0.02em; margin: 0;
  color: var(--ink);
}
.ag-role { margin: 1rem 0 0; font-family: var(--ag-mono), monospace; font-size: 0.8rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }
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
.ag-section { margin-top: clamp(3rem, 7vw, 4.5rem); }
.ag-sec-head { display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 1.4rem; padding-bottom: 0.9rem; border-bottom: 1px solid var(--line); }
.ag-sec-n { font-family: var(--ag-mono), monospace; font-size: 0.72rem; color: var(--accent); }
.ag-sec-title { font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: 1.6rem; letter-spacing: -0.01em; color: var(--ink); margin: 0; }
.ag-sec-rule { flex: 1; }

[data-reveal] { opacity: 0; transform: translateY(20px); transition: opacity 0.7s cubic-bezier(0.22,0.61,0.21,1), transform 0.7s cubic-bezier(0.22,0.61,0.21,1); }
[data-reveal].in { opacity: 1; transform: none; }

/* ── Card grid: two columns per section ──────────────── */
.ag-card-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.2rem; align-items: start; }
@media (max-width: 640px) { .ag-card-grid { grid-template-columns: 1fr; } }

/* card */
.ag-card {
  position: relative; display: flex; flex-direction: column; gap: 0.3rem;
  padding: 1.15rem 1.2rem; border-radius: 4px; overflow: hidden;
  border: 1px solid var(--line); background: var(--surface);
  font: inherit; color: inherit; text-align: left; cursor: pointer;
  box-shadow: 0 1px 2px rgba(28,31,38,0.03);
  transition: transform 0.3s cubic-bezier(0.22,0.61,0.21,1), border-color 0.3s ease, box-shadow 0.3s ease;
}
.ag-card:hover { transform: translateY(-3px); border-color: var(--line-2); box-shadow: 0 20px 40px -26px rgba(28,31,38,0.32); }
.ag-card-corner {
  position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--accent);
  transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(0.22,0.61,0.21,1);
}
.ag-card:hover .ag-card-corner { transform: scaleX(1); }
.ag-card.is-live .ag-card-corner { transform: scaleX(1); }
.ag-card--logo { padding-right: 5.2rem; }
.ag-card-logo {
  position: absolute; top: 1rem; right: 1rem; width: 68px; height: 68px;
  display: grid; place-items: center; overflow: hidden; border-radius: 6px;
}
.ag-card-mono { font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: 1.1rem; letter-spacing: 0.01em; color: var(--accent); }
.ag-card-logo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.ag-card-top { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; }
.ag-card-meta { font-family: var(--ag-mono), monospace; font-size: 0.64rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); font-variant-numeric: tabular-nums; }
.ag-card-badge {
  font-family: var(--ag-mono), monospace; font-size: 0.56rem; letter-spacing: 0.12em; text-transform: uppercase;
  padding: 0.16rem 0.5rem; border-radius: 3px; color: #fff; background: var(--accent);
}
.ag-card-title { margin: 0.2rem 0 0; font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: 1.18rem; line-height: 1.15; color: var(--ink); }
.ag-card-sub { margin: 0; font-size: 0.84rem; color: var(--muted); }
.ag-card-blurb { margin: 0.35rem 0 0; font-size: 0.9rem; line-height: 1.55; color: var(--body); }
.ag-card-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.3rem; }
.ag-card-tags span {
  font-family: var(--ag-mono), monospace; font-size: 0.58rem; letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--muted); border: 1px solid var(--line); border-radius: 3px; padding: 0.18rem 0.44rem;
}
.ag-card-cue {
  margin-top: 0.6rem; font-family: var(--ag-mono), monospace; font-size: 0.64rem; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--accent); opacity: 0; transform: translateX(-4px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ag-card:hover .ag-card-cue { opacity: 1; transform: none; }

/* ── Skeleton load-in: an opaque shimmer covers each card until it
   scrolls into view (.in added by AgFx), then fades to reveal content. */
.ag-card[data-reveal] { opacity: 1; transform: none; }
.ag-card[data-reveal]::before,
.ag-card[data-reveal]::after {
  content: ""; position: absolute; inset: 0; z-index: 5; border-radius: inherit;
  pointer-events: none; transition: opacity 0.55s ease;
}
.ag-card[data-reveal]::before {
  background-color: var(--surface);
  background-image:
    linear-gradient(var(--line) 0 0),
    linear-gradient(var(--line-2) 0 0),
    linear-gradient(var(--line) 0 0),
    linear-gradient(var(--line) 0 0);
  background-repeat: no-repeat;
  background-size: 30% 9px, 58% 15px, 86% 9px, 66% 9px;
  background-position: 1.2rem 1.4rem, 1.2rem 3.3rem, 1.2rem 5.5rem, 1.2rem 7.1rem;
}
.ag-card[data-reveal]::after {
  background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,0.6) 50%, transparent 65%);
  background-size: 220% 100%; animation: ag-shimmer 1.4s linear infinite;
}
.ag-card[data-reveal].in::before,
.ag-card[data-reveal].in::after { opacity: 0; }
@keyframes ag-shimmer { from { background-position: 120% 0; } to { background-position: -120% 0; } }

/* ── Contact ─────────────────────────────────────────── */
.ag-contact { margin-top: clamp(4rem, 10vw, 7rem); text-align: center; padding: clamp(3rem, 8vw, 5rem) 0; border-top: 1px solid var(--line); }
.ag-contact-eyebrow { font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); }
.ag-contact-title { margin: 0.9rem auto 0; font-family: var(--ag-display), Georgia, serif; font-weight: 600; font-size: clamp(2.2rem, 6vw, 3.6rem); line-height: 1.05; letter-spacing: -0.02em; color: var(--ink); max-width: 16ch; }
.ag-contact-title em { font-style: italic; color: var(--accent); }
.ag-contact-sub { margin: 1.1rem auto 0; max-width: 46ch; color: var(--body); font-size: 1.05rem; }
.ag-contact-cta { display: flex; flex-wrap: wrap; gap: 0.7rem; justify-content: center; margin-top: 2rem; }
.ag-contact-social { margin-top: 1.8rem; display: flex; flex-wrap: wrap; gap: 0.6rem 1.6rem; justify-content: center; font-family: var(--ag-mono), monospace; font-size: 0.72rem; letter-spacing: 0.06em; text-transform: uppercase; }
.ag-contact-social a { color: var(--muted); text-decoration: none; transition: color 0.25s ease; }
.ag-contact-social a:hover { color: var(--accent); }

.ag-footer { border-top: 1px solid var(--line); padding: 1.6rem 0 2.6rem; }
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
.ag-launcher-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); animation: ag-pulse 2.6s ease-in-out infinite; }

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

@media (prefers-reduced-motion: reduce) {
  .ag *, .ag *::before, .ag *::after { animation: none !important; transition-duration: 0.001ms !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .ag-modal-overlay, .ag-modal, .ag-console { animation: none !important; }
}
`;
