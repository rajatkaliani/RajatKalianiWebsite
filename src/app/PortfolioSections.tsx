"use client";

import { useEffect, useRef, useState } from "react";
import { experiences } from "./experiences";
import { research, projects, education } from "./content";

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
        {experiences.map((e, i) => (
          <button
            type="button"
            key={e.slug}
            className="ag-exp"
            data-live={e.upcoming ? "1" : undefined}
            data-reveal
            style={{ transitionDelay: `${i * 50}ms` }}
            onClick={open({ kind: "exp", slug: e.slug })}
            aria-haspopup="dialog"
          >
            <div className="ag-exp-meta">{e.period}</div>
            <div className="ag-exp-body">
              <span className="ag-exp-dot" aria-hidden />
              <div className="ag-exp-top">
                <span className="ag-exp-co">{e.company}</span>
                <span className="ag-exp-role">· {e.role}</span>
                {e.upcoming && <span className="ag-exp-badge">incoming</span>}
              </div>
              <p className="ag-exp-detail">{e.detail}</p>
              <span className="ag-exp-cue">View details →</span>
            </div>
          </button>
        ))}
      </section>

      {/* ── Research ───────────────────────────────────────── */}
      <section className="ag-section" id="research">
        <SectionHead n="02" title="Research" />
        {research.map((r) => (
          <button
            type="button"
            key={r.slug}
            className="ag-exp"
            data-reveal
            onClick={open({ kind: "research", slug: r.slug })}
            aria-haspopup="dialog"
          >
            <div className="ag-exp-meta">{r.meta}</div>
            <div className="ag-exp-body">
              <span className="ag-exp-dot" aria-hidden />
              <div className="ag-exp-top">
                <span className="ag-exp-co">{r.title}</span>
                {r.sub && <span className="ag-exp-role">· {r.sub}</span>}
              </div>
              <p className="ag-exp-detail">{r.blurb}</p>
              <span className="ag-exp-cue">View details →</span>
            </div>
          </button>
        ))}
      </section>

      {/* ── Projects (collage of outlined boxes) ───────────── */}
      <section className="ag-section" id="projects">
        <SectionHead n="03" title="Projects" />
        <div className="ag-proj-grid">
          {projects.map((p, i) => (
            <button
              type="button"
              key={p.slug}
              className="ag-proj"
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              onClick={open({ kind: "project", slug: p.slug })}
              aria-haspopup="dialog"
            >
              <span className="ag-proj-corner" aria-hidden />
              <h3 className="ag-proj-name">{p.name}</h3>
              <p className="ag-proj-blurb">{p.blurb}</p>
              <div className="ag-proj-stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <span className="ag-proj-cue">View details →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────── */}
      <section className="ag-section" id="education">
        <SectionHead n="04" title="Education" />
        {education.map((r) => (
          <button
            type="button"
            key={r.slug}
            className="ag-exp"
            data-reveal
            onClick={open({ kind: "education", slug: r.slug })}
            aria-haspopup="dialog"
          >
            <div className="ag-exp-meta">{r.meta}</div>
            <div className="ag-exp-body">
              <span className="ag-exp-dot" aria-hidden />
              <div className="ag-exp-top">
                <span className="ag-exp-co">{r.title}</span>
                {r.sub && <span className="ag-exp-role">· {r.sub}</span>}
              </div>
              <p className="ag-exp-detail">{r.blurb}</p>
              <span className="ag-exp-cue">View details →</span>
            </div>
          </button>
        ))}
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

            <p className="ag-modal-eyebrow">{detail.eyebrow}</p>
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

            {detail.link && (
              <a
                className="ag-inline"
                href={detail.link.href}
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: "1.6rem" }}
              >
                {detail.link.label}
              </a>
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
