"use client";

import { lockPageScroll } from "./scrollLock";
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

type Active = {
  kind: "exp" | "research" | "project" | "education";
  slug: string;
};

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
        link: e.link,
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

const employment = experiences.filter((e) =>
  ["amazon-web-services", "goodrx", "kbr-nasa", "cadomi-ai"].includes(e.slug),
);
const community = experiences.filter((e) => !employment.includes(e));
const selectedProjects = ["web-search-engine", "diabetic-retinopathy"].map(
  (slug) => projects.find((p) => p.slug === slug)!,
);
const otherProjects = projects.filter((p) => !selectedProjects.includes(p));

export function PortfolioSections() {
  const [active, setActive] = useState<Active | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const detail = active ? resolve(active) : null;

  useEffect(() => {
    if (!active) return;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    dialog?.showModal();
    closeRef.current?.focus();
    const unlockScroll = lockPageScroll();
    return () => {
      dialog?.close();
      unlockScroll();
      trigger?.focus({ preventScroll: true });
    };
  }, [active]);

  const open = (item: Active) => (event: React.MouseEvent<HTMLElement>) => {
    triggerRef.current = event.currentTarget;
    setActive(item);
  };

  function projectCard(p: (typeof projects)[number]) {
    return (
      <article className="ag-project" key={p.slug}>
        <p className="ag-project-label">
          {p.slug === "web-search-engine"
            ? "Information retrieval"
            : p.slug === "diabetic-retinopathy"
              ? "Applied machine learning"
              : "Independent project"}
        </p>
        <h3>{p.name}</h3>
        <p className="ag-project-description">{p.blurb}</p>
        <div className="ag-card-tags">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <button
          className="ag-text-button"
          onClick={open({ kind: "project", slug: p.slug })}
          aria-haspopup="dialog"
          aria-label={`Technical details: ${p.name}`}
        >
          Technical details <span aria-hidden>↗</span>
        </button>
      </article>
    );
  }

  return (
    <>
      <section
        className="ag-section"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <SectionHead n="01" title="Experience" id="experience-heading" />
        <div className="ag-experience-list">
          {employment.map((e) => (
            <article
              key={e.slug}
              className={`ag-experience${e.current ? " ag-experience--current" : ""}`}
            >
              <div className="ag-experience-meta">
                <p className="ag-entry-period">{e.period}</p>
                <p className="ag-entry-location">{e.location}</p>
                {e.current && (
                  <span className="ag-current-badge">Current role</span>
                )}
              </div>
              <div className="ag-experience-body">
                <h3>{e.company}</h3>
                <p className="ag-entry-role">{e.role}</p>
                <p className="ag-entry-summary">{e.detail}</p>
                <ul className="ag-experience-outcomes">
                  {e.highlights.slice(0, e.current ? 3 : 2).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="ag-entry-bottom">
                  <p className="ag-entry-stack">
                    {e.stack.slice(0, 4).join(" · ")}
                  </p>
                  {e.link && (
                    <a
                      className="ag-text-button"
                      href={e.link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {e.link.label}
                    </a>
                  )}
                  <button
                    className="ag-text-button"
                    onClick={open({ kind: "exp", slug: e.slug })}
                    aria-haspopup="dialog"
                    aria-label={`Role details: ${e.company}`}
                  >
                    Role details <span aria-hidden>↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <details className="ag-more">
          <summary>
            Community &amp; earlier experience{" "}
            <span>{community.length} roles</span>
          </summary>
          <div className="ag-secondary-list">
            {community.map((e) => (
              <article key={e.slug} className="ag-secondary-entry">
                <p className="ag-entry-period">{e.period}</p>
                <h3>{e.company}</h3>
                <p className="ag-entry-role">{e.role}</p>
                <p>{e.detail}</p>
                <button
                  className="ag-text-button"
                  onClick={open({ kind: "exp", slug: e.slug })}
                  aria-haspopup="dialog"
                  aria-label={`Role details: ${e.company}`}
                >
                  Role details ↗
                </button>
              </article>
            ))}
          </div>
        </details>
      </section>

      <section
        className="ag-section"
        id="projects"
        aria-labelledby="projects-heading"
      >
        <SectionHead n="02" title="Selected projects" id="projects-heading" />
        <div className="ag-project-grid">
          {selectedProjects.map(projectCard)}
        </div>
        <details className="ag-more">
          <summary>
            More projects <span>{otherProjects.length} projects</span>
          </summary>
          <div className="ag-project-grid">
            {otherProjects.map(projectCard)}
          </div>
        </details>
      </section>

      <section
        className="ag-section"
        id="research"
        aria-labelledby="research-heading"
      >
        <SectionHead n="03" title="Research" id="research-heading" />
        <div className="ag-research-list">
          {research.map((r) => (
            <article key={r.slug} className="ag-research-entry">
              <p className="ag-entry-period">{r.meta}</p>
              <div>
                <h3>
                  {r.title} <span> / {r.sub}</span>
                </h3>
                <p>{r.blurb}</p>
                {r.link && (
                  <a
                    className="ag-inline ag-research-link"
                    href={r.link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {r.link.label}
                  </a>
                )}
                <button
                  className="ag-text-button"
                  onClick={open({ kind: "research", slug: r.slug })}
                  aria-haspopup="dialog"
                  aria-label={`Research details: ${r.title}`}
                >
                  Research details ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="ag-section"
        id="education"
        aria-labelledby="education-heading"
      >
        <SectionHead n="04" title="Education" id="education-heading" />
        {education.map((e) => (
          <article key={e.slug} className="ag-education">
            <div>
              <h3>{e.title}</h3>
              <p>{e.sub} · GPA 3.73</p>
            </div>
            <p className="ag-entry-period">{e.meta}</p>
          </article>
        ))}
      </section>

      {detail && (
        <dialog
          ref={dialogRef}
          className="ag ag-modal-overlay"
          aria-labelledby="ag-modal-title"
          onCancel={() => setActive(null)}
          onClose={() => setActive(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div className="ag-modal">
            <button
              type="button"
              ref={closeRef}
              autoFocus
              className="ag-modal-close"
              onClick={() => setActive(null)}
              aria-label="Close details"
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
            </h2>
            {detail.sub && <p className="ag-modal-role">{detail.sub}</p>}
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
                <h3 className="ag-detail-h">Work &amp; outcomes</h3>
                <ul className="ag-hi">
                  {detail.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            )}
            {detail.stack && (
              <>
                <h3 className="ag-detail-h">Technologies</h3>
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
        </dialog>
      )}
    </>
  );
}

function SectionHead({
  n,
  title,
  id,
}: {
  n: string;
  title: string;
  id: string;
}) {
  return (
    <div className="ag-sec-head">
      <span className="ag-sec-n" aria-hidden>
        {n}
      </span>
      <h2 className="ag-sec-title" id={id}>
        {title}
      </h2>
    </div>
  );
}
