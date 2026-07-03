"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// A retro boot sequence that types itself out, then the name "slams in" as
// neon. Fully accessible: the real hero content (name, role, links) is always
// in the DOM; the typing is progressive enhancement that runs only when JS +
// motion are available.
const LINES: { text: string; tone?: "sys" | "dim" | "ok" }[] = [
  { text: "kaliani@uci ~ % ./whoami", tone: "sys" },
  { text: "initializing profile ............ [ok]", tone: "ok" },
  { text: "role ......... AI / Software Engineer" },
  { text: "focus ........ ML · Backend · Cloud Systems" },
  { text: "location ..... Irvine, CA · 33.64°N", tone: "dim" },
  { text: "status ....... available · 2026 internships [ok]", tone: "ok" },
  { text: "> render identity", tone: "sys" },
];

const links = [
  { label: "GitHub", href: "https://github.com/rajatkaliani" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rajat-kaliani" },
  { label: "Email", href: "mailto:rkaliani@uci.edu" },
];

function renderLine(text: string) {
  // colour the [ok] tokens and the leading prompt without losing the typed feel
  const parts = text.split(/(\[ok\])/g);
  return parts.map((p, i) =>
    p === "[ok]" ? (
      <span className="ag-term-ok" key={i}>
        [ok]
      </span>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

export function HeroTerminal() {
  // start fully typed so SSR / no-JS / reduced-motion all show everything
  const [typed, setTyped] = useState<string[]>(() => LINES.map((l) => l.text));
  const [booted, setBooted] = useState(true);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // JS + motion available → reset to the pre-boot state and replay the
    // animation. Syncing with an external system (the motion preference), so
    // the synchronous setState here is intentional.
    const out = LINES.map(() => "");
    /* eslint-disable react-hooks/set-state-in-effect */
    setTyped(out);
    setBooted(false);
    setTyping(true);
    /* eslint-enable react-hooks/set-state-in-effect */

    let li = 0;
    let ci = 0;
    const tick = () => {
      if (li >= LINES.length) {
        setTyping(false);
        setBooted(true);
        return;
      }
      const full = LINES[li].text;
      ci++;
      out[li] = full.slice(0, ci);
      setTyped([...out]);
      if (ci >= full.length) {
        li++;
        ci = 0;
        timer.current = setTimeout(tick, 150);
      } else {
        const ch = full[ci - 1];
        timer.current = setTimeout(tick, ch === "." ? 6 : 20);
      }
    };
    timer.current = setTimeout(tick, 360);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const activeLine = typing
    ? typed.reduce((acc, t, i) => (t.length ? i : acc), -1)
    : -1;

  return (
    <div className="ag-hero-stage">
      <div className="ag-hero-grid" aria-hidden>
        <div className="ag-hero-grid-sun" data-parallax="0.12" />
        <div className="ag-hero-grid-floor" />
      </div>

      {/* ── Terminal ──────────────────────────────────────── */}
      <div className="ag-term" role="presentation">
        <div className="ag-term-bar">
          <span className="ag-term-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="ag-term-title">kaliani@uci — zsh</span>
        </div>
        <div className="ag-term-body">
          {typed.map((t, i) =>
            t.length ? (
              <div
                className={`ag-term-line${
                  LINES[i].tone ? ` t-${LINES[i].tone}` : ""
                }`}
                key={i}
              >
                {renderLine(t)}
                {i === activeLine && <span className="ag-caret" aria-hidden />}
              </div>
            ) : null
          )}
        </div>
      </div>

      {/* ── Identity (revealed) ───────────────────────────── */}
      <div className={`ag-reveal-block${booted ? " is-booted" : ""}`}>
        <div className="ag-hero-row">
          <div>
            <h1 className="ag-name" data-glitch="Rajat Kaliani">
              Rajat Kaliani
            </h1>
            <p className="ag-role">
              AI / Software Engineer
              <span className="ag-caret ag-caret--static" aria-hidden />
            </p>
            <p className="ag-bio">
              Building intelligent systems at UC Irvine across ML, backend, and
              cloud — from RAG pipelines and search engines to production systems
              serving thousands daily.
            </p>
            <nav className="ag-social">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <span aria-hidden>↗</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="ag-portrait">
            <Image
              src="/headshot.png"
              alt="Rajat Kaliani"
              width={132}
              height={188}
              preload
            />
          </div>
        </div>
      </div>
    </div>
  );
}
