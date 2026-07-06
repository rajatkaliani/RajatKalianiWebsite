"use client";

import { useEffect, useRef, useState } from "react";

// Full-screen intro: a ~5s city flythrough video plays behind a translucent
// terminal that types the boot sequence over it. When the clip ends (capped at
// 5s) it unlocks scroll and glides down to the name (#top). Graceful fallback:
// if the video is missing/blocked, a timer still moves on. Accessible: on
// reduced-motion / no-JS the text shows in full and nothing is locked.
//
// Drop your clip at:  public/city.mp4   (muted; ~5s looks best)
const LINES: { text: string; tone?: "sys" | "dim" | "ok" }[] = [
  { text: "kaliani@uci ~ % ./whoami", tone: "sys" },
  { text: "initializing profile ............ [ok]", tone: "ok" },
  { text: "role ......... Software/Data/AI Engineer" },
  { text: "focus ........ ML · Backend · Cloud Systems" },
  { text: "location ..... Irvine, CA · 33.64°N", tone: "dim" },
  { text: "status ....... available · Fall 2026 - Summer 2027 [ok]", tone: "ok" },
  { text: "> render identity", tone: "sys" },
];
const FULL = LINES.map((l) => l.text);
const CAP_SECONDS = 5;
const MAX_FALLBACK_MS = 6500;

function renderLine(text: string) {
  return text.split(/(\[ok\])/g).map((p, i) =>
    p === "[ok]" ? (
      <span className="ag-term-ok" key={i}>
        [ok]
      </span>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

export function IntroTerminal() {
  const [typed, setTyped] = useState<string[]>(() => FULL); // SSR: fully typed
  const [done, setDone] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timers.current.forEach(clearTimeout);
    videoRef.current?.pause();
    document.body.style.overflow = "";
    setTyped(FULL);
    setDone(true);
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // play the intro: lock scroll, type, then release on video-end / timeout
    /* eslint-disable react-hooks/set-state-in-effect */
    setDone(false);
    setTyped(LINES.map(() => ""));
    /* eslint-enable react-hooks/set-state-in-effect */
    document.body.style.overflow = "hidden";

    const out = LINES.map(() => "");
    let li = 0;
    let ci = 0;
    const tick = () => {
      if (li >= LINES.length) return;
      const line = LINES[li].text;
      ci++;
      out[li] = line.slice(0, ci);
      setTyped([...out]);
      if (ci >= line.length) {
        li++;
        ci = 0;
        timers.current.push(setTimeout(tick, 130));
      } else {
        timers.current.push(setTimeout(tick, line[ci - 1] === "." ? 6 : 18));
      }
    };
    timers.current.push(setTimeout(tick, 300));
    // safety: never trap the visitor even if the video never fires events
    timers.current.push(setTimeout(finish, MAX_FALLBACK_MS));

    const snapshot = timers.current;
    return () => {
      snapshot.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  const active = typed.reduce(
    (acc, t, i) => (t.length && t.length < FULL[i].length ? i : acc),
    -1
  );

  return (
    <section className="ag-intro">
      <video
        ref={videoRef}
        className="ag-intro-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden
        onEnded={finish}
        onError={() => {
          /* missing/blocked video → the MAX_FALLBACK timer handles it */
        }}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime >= CAP_SECONDS) finish();
        }}
      >
        <source src="/city.mp4" type="video/mp4" />
      </video>
      <div className="ag-intro-overlay" aria-hidden />

      <button
        type="button"
        className="ag-term ag-term--btn"
        onClick={() => window.dispatchEvent(new Event("ag:open-terminal"))}
        aria-label="Open interactive terminal"
      >
        <div className="ag-term-bar">
          <span className="ag-term-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="ag-term-title">kaliani@uci — zsh</span>
          <span className="ag-term-hint" aria-hidden>
            click to open ↗
          </span>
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
                {i === active && <span className="ag-caret" aria-hidden />}
              </div>
            ) : null
          )}
          {typed.every((t) => !t.length) && (
            <span className="ag-caret" aria-hidden />
          )}
        </div>
      </button>

      {!done && (
        <button type="button" className="ag-intro-skip" onClick={finish}>
          skip intro ↓
        </button>
      )}
    </section>
  );
}
