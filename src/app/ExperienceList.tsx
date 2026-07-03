"use client";

import { useEffect, useRef, useState } from "react";
import { experiences } from "./experiences";

export function ExperienceList() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const exp = experiences.find((e) => e.slug === openSlug) ?? null;

  // Lock scroll, focus the close button, close on Escape, restore focus.
  useEffect(() => {
    if (!openSlug) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenSlug(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [openSlug]);

  return (
    <>
      {experiences.map((e, i) => (
        <button
          type="button"
          key={e.slug}
          className="ag-exp"
          data-live={e.upcoming ? "1" : undefined}
          data-reveal
          style={{ transitionDelay: `${i * 50}ms` }}
          onClick={(ev) => {
            triggerRef.current = ev.currentTarget;
            setOpenSlug(e.slug);
          }}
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

      {exp && (
        <div
          className="ag-modal-overlay"
          onClick={() => setOpenSlug(null)}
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
              onClick={() => setOpenSlug(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <p className="ag-modal-eyebrow">{exp.period}</p>
            <h2 className="ag-modal-title" id="ag-modal-title">
              {exp.company}
            </h2>
            <p className="ag-modal-tag">{exp.tagline}</p>

            <div className="ag-detail-meta">
              <span>
                <b>Role</b> — {exp.role}
              </span>
              {exp.location && (
                <span>
                  <b>Where</b> — {exp.location}
                </span>
              )}
              <span>
                <b>Focus</b> — {exp.detail}
              </span>
            </div>

            <div className="ag-detail-rule" aria-hidden />

            <div className="ag-detail-body">
              {exp.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <h3 className="ag-detail-h">What I worked on</h3>
            <ul className="ag-hi">
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <h3 className="ag-detail-h">Stack</h3>
            <div className="ag-stack">
              {exp.stack.map((s) => (
                <span className="ag-chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
