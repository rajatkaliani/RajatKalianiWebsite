"use client";

import { useEffect, useRef, useState } from "react";
import { experiences } from "./experiences";
import { research, projects, education } from "./content";

// Company logo files in /public/logos (fall back to the monogram if missing).
const LOGO: Record<string, string> = {
  "amazon-web-services": "awslogo.png",
  goodrx: "goodrxlogo.png",
  "blockchain-uci": "blockchainucilogo.jpeg",
  "kbr-nasa": "kbrlogo.jpg",
  "cadomi-ai": "cadomilogo.jpg",
  "oc-community-health": "ctclogo.jpeg",
  "teachrity-ai": "teachritylogo.png",
};
const MARK: Record<string, string> = {
  "amazon-web-services": "",
  goodrx: "GR",
  "blockchain-uci": "BC",
  "kbr-nasa": "KBR",
  "cadomi-ai": "Ca",
  "oc-community-health": "CTC",
  "teachrity-ai": "Te",
};

// Normalized shape every popup renders from.
type Detail = {
  eyebrow: string;
  title: string;
  sub?: string;
  tag?: string;
  metaRows?: { label: string; value: string }[];
  overview: string[];
  highlights?: string[];
  stack?: string[];
  link?: { href: string; label: string };
};

type Active = { kind: "exp" | "research" | "project" | "education"; slug: string };

function resolve(active: Active): Detail | null {
  switch (active.kind) {
    case "exp": {
      const e = experiences.find((x) => x.slug === active.slug);
      if (!e) return null;
      return {
        eyebrow: e.period,
        title: e.company,
        sub: e.role,
        tag: e.tagline,
        metaRows: [
          { label: "Role", value: e.role },
          ...(e.location ? [{ label: "Where", value: e.location }] : []),
          { label: "Focus", value: e.detail },
        ],
        overview: e.overview,
        highlights: e.highlights,
        stack: e.stack,
      };
    }
    case "research":
    case "education": {
      const src = active.kind === "research" ? research : education;
      const r = src.find((x) => x.slug === active.slug);
      if (!r) return null;
      return {
        eyebrow: r.meta,
        title: r.title,
        sub: r.sub,
        tag: r.tagline,
        overview: r.overview,
        highlights: r.highlights,
        stack: r.stack,
        link: r.link,
      };
    }
    case "project": {
      const p = projects.find((x) => x.slug === active.slug);
      if (!p) return null;
      return {
        eyebrow: p.stack.join(" · "),
        title: p.name,
        tag: p.tagline,
        overview: p.overview,
        highlights: p.highlights,
        stack: p.stack,
        link: p.link,
      };
    }
  }
}

export function PortfolioSections() {
  const [active, setActive] = useState<Active | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const detail = active ? resolve(active) : null;

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [active]);

  const open = (a: Active) => (ev: React.MouseEvent<HTMLElement>) => {
    triggerRef.current = ev.currentTarget;
    setActive(a);
  };

  return (
    <>
      {/* ── Experience ─────────────────────────────────────── */}
      <section className="ag-section" id="experience">
        <SectionHead n="01" title="Experience" />
        <div className="ag-card-grid">
          {experiences.map((e) => (
            <button
              type="button"
              key={e.slug}
              className={`ag-card ag-card--logo${e.upcoming ? " is-live" : ""}`}
              data-reveal
              onClick={open({ kind: "exp", slug: e.slug })}
              aria-haspopup="dialog"
            >
              <span className="ag-card-corner" aria-hidden />
              <span className="ag-card-logo" aria-hidden>
                <span className="ag-card-mono">{MARK[e.slug] ?? e.company[0]}</span>
                {LOGO[e.slug] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/logos/${LOGO[e.slug]}`}
                    alt=""
                    loading="lazy"
                    onError={(ev) => {
                      ev.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </span>
              <div className="ag-card-top">
                <span className="ag-card-meta">{e.period}</span>
                {e.upcoming && <span className="ag-card-badge">incoming</span>}
              </div>
              <h3 className="ag-card-title">{e.company}</h3>
              <p className="ag-card-sub">{e.role}</p>
              <p className="ag-card-blurb">{e.detail}</p>
              <span className="ag-card-cue">View details →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Projects ───────────────────────────────────────── */}
      <section className="ag-section" id="projects">
        <SectionHead n="02" title="Projects" />
        <div className="ag-card-grid">
          {projects.map((p) => (
            <button
              type="button"
              key={p.slug}
              className="ag-card"
              data-reveal
              onClick={open({ kind: "project", slug: p.slug })}
              aria-haspopup="dialog"
            >
              <span className="ag-card-corner" aria-hidden />
              <h3 className="ag-card-title">{p.name}</h3>
              <p className="ag-card-blurb">{p.blurb}</p>
              <div className="ag-card-tags">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <span className="ag-card-cue">View details →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Research ───────────────────────────────────────── */}
      <section className="ag-section" id="research">
        <SectionHead n="03" title="Research" />
        <div className="ag-card-grid">
          {research.map((r) => (
            <button
              type="button"
              key={r.slug}
              className="ag-card"
              data-reveal
              onClick={open({ kind: "research", slug: r.slug })}
              aria-haspopup="dialog"
            >
              <span className="ag-card-corner" aria-hidden />
              <span className="ag-card-meta">{r.meta}</span>
              <h3 className="ag-card-title">{r.title}</h3>
              {r.sub && <p className="ag-card-sub">{r.sub}</p>}
              <p className="ag-card-blurb">{r.blurb}</p>
              <span className="ag-card-cue">View details →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────── */}
      <section className="ag-section" id="education">
        <SectionHead n="04" title="Education" />
        <div className="ag-card-grid">
          {education.map((r) => (
            <button
              type="button"
              key={r.slug}
              className="ag-card"
              data-reveal
              onClick={open({ kind: "education", slug: r.slug })}
              aria-haspopup="dialog"
            >
              <span className="ag-card-corner" aria-hidden />
              <span className="ag-card-meta">{r.meta}</span>
              <h3 className="ag-card-title">{r.title}</h3>
              {r.sub && <p className="ag-card-sub">{r.sub}</p>}
              <p className="ag-card-blurb">{r.blurb}</p>
              <span className="ag-card-cue">View details →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Shared popup ───────────────────────────────────── */}
      {detail && (
        <div
          className="ag-modal-overlay"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <div
            className="ag-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ag-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              ref={closeRef}
              className="ag-modal-close"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="ag-modal-eyebrow-row">
              <p className="ag-modal-eyebrow">{detail.eyebrow}</p>
              {detail.link && (
                <a
                  className="ag-inline ag-modal-link"
                  href={detail.link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {detail.link.label}
                </a>
              )}
            </div>
            <h2 className="ag-modal-title" id="ag-modal-title">
              {detail.title}
              {detail.sub && <span className="ag-modal-sub"> · {detail.sub}</span>}
            </h2>
            {detail.tag && <p className="ag-modal-tag">{detail.tag}</p>}

            {detail.metaRows && (
              <div className="ag-detail-meta">
                {detail.metaRows.map((m) => (
                  <span key={m.label}>
                    <b>{m.label}</b> — {m.value}
                  </span>
                ))}
              </div>
            )}

            <div className="ag-detail-rule" aria-hidden />

            <div className="ag-detail-body">
              {detail.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {detail.highlights && (
              <>
                <h3 className="ag-detail-h">Highlights</h3>
                <ul className="ag-hi">
                  {detail.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {detail.stack && (
              <>
                <h3 className="ag-detail-h">Stack</h3>
                <div className="ag-stack">
                  {detail.stack.map((s) => (
                    <span className="ag-chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="ag-sec-head" data-reveal>
      <span className="ag-sec-n">{n}</span>
      <h2 className="ag-sec-title">{title}</h2>
      <span className="ag-sec-rule" aria-hidden />
    </div>
  );
}
