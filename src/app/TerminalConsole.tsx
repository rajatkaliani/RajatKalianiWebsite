"use client";

import { lockPageScroll } from "./scrollLock";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { experiences } from "./experiences";
import { research, interests, game } from "./content";

type Entry = { cmd?: string; lines: ReactNode[] };

const COMMANDS = [
  "/help",
  "/experiences",
  "/research",
  "/professional-interests",
  "/personal-interests",
  "/game",
  "/clear",
] as const;

export function TerminalConsole() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // launcher follows scroll — reveal once past the hero
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // the hero terminal (or anything) can request the console to open
  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("ag:open-terminal", openIt);
    return () => window.removeEventListener("ag:open-terminal", openIt);
  }, []);

  // open/close side-effects
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const unlockScroll = lockPageScroll();
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      trigger?.focus();
    };
  }, [open]);

  // keep scrolled to the bottom as output grows
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "/clear") {
      setEntries([]);
      return;
    }
    if (cmd === "/game") {
      setEntries((prev) => [
        ...prev,
        {
          cmd: raw.trim(),
          lines: [
            <span key="g" className="t-accent">
              starting City Drive... use WASD / arrows to steer
            </span>,
          ],
        },
      ]);
      window.dispatchEvent(new Event("ag:open-game"));
      setTimeout(() => setOpen(false), 350);
      return;
    }
    setEntries((prev) => [
      ...prev,
      { cmd: raw.trim(), lines: output(cmd, run) },
    ]);
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = value;
    if (raw.trim()) {
      setHistory((h) => [...h, raw.trim()]);
      setHIndex(-1);
    }
    run(raw);
    setValue("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = hIndex < 0 ? history.length - 1 : Math.max(0, hIndex - 1);
      setHIndex(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIndex < 0) return;
      const next = hIndex + 1;
      if (next >= history.length) {
        setHIndex(-1);
        setValue("");
      } else {
        setHIndex(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((c) =>
        c.startsWith(value.trim().toLowerCase()),
      );
      if (match) setValue(match);
    }
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={`ag-launcher${shown ? " is-shown" : ""}`}
        tabIndex={shown ? 0 : -1}
        aria-hidden={!shown}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span className="ag-launcher-dot" aria-hidden />
        Open Terminal <span aria-hidden>→</span>
      </button>

      {open && (
        <div
          className="ag-modal-overlay"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="ag-console"
            role="dialog"
            aria-modal="true"
            aria-label="Interactive terminal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ag-term-bar">
              <span className="ag-term-dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="ag-term-title">rajat — interactive shell</span>
              <button
                type="button"
                className="ag-console-x"
                onClick={() => setOpen(false)}
                aria-label="Close terminal"
              >
                ✕
              </button>
            </div>

            <div
              className="ag-console-scroll"
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
            >
              {[welcome(run), ...entries].map((en, i) => (
                <div className="ag-console-entry" key={i}>
                  {en.cmd && (
                    <div className="ag-console-cmd">
                      <span className="ag-console-prompt">rajat@uci ~ %</span>{" "}
                      {en.cmd}
                    </div>
                  )}
                  {en.lines.map((ln, j) => (
                    <div className="ag-console-out" key={j}>
                      {ln}
                    </div>
                  ))}
                </div>
              ))}

              <form className="ag-console-form" onSubmit={submit}>
                <span className="ag-console-prompt">rajat@uci ~ %</span>
                <input
                  ref={inputRef}
                  className="ag-console-input"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="type /help"
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Terminal input"
                />
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// clickable command chip
function Cmd({ name, run }: { name: string; run: (c: string) => void }) {
  return (
    <button type="button" className="ag-cmd-chip" onClick={() => run(name)}>
      {name}
    </button>
  );
}

function welcome(run: (c: string) => void): Entry {
  return {
    lines: [
      <span key="w1" className="t-accent">
        rajat.sh — interactive résumé
      </span>,
      <span key="w2">
        Type a command or click one. Try <Cmd name="/help" run={run} /> ·{" "}
        <Cmd name="/experiences" run={run} /> · <Cmd name="/game" run={run} />
      </span>,
      <span key="w3" className="t-dim">
        ↑/↓ history · Tab to autocomplete · Esc to close
      </span>,
    ],
  };
}

function output(cmd: string, run: (c: string) => void): ReactNode[] {
  switch (cmd) {
    case "/help":
      return [
        <span key="h" className="t-accent">
          available commands
        </span>,
        ...COMMANDS.map((c) => (
          <span key={c}>
            <Cmd name={c} run={run} />
            <span className="t-dim"> {describe(c)}</span>
          </span>
        )),
      ];
    case "/experiences":
      return [
        <span key="t" className="t-accent">
          {experiences.length} roles
        </span>,
        ...experiences.map((e) => (
          <span key={e.slug}>
            <span className="t-dim">{e.period.padEnd(16)}</span> {e.company}
            <span className="t-dim"> — {e.role}</span>
            {e.current && <span className="t-ok"> [current]</span>}
          </span>
        )),
        <span key="hint" className="t-dim">
          open Role details on the page for the full write-up.
        </span>,
      ];
    case "/research":
      return research.flatMap((r) => [
        <span key={r.slug}>
          <span className="t-dim">{r.meta} — </span>
          {r.title} · {r.sub}
        </span>,
        <span key={r.slug + "b"} className="t-dim">
          {r.blurb}
        </span>,
      ]);
    case "/professional-interests":
      return interests.professional.map((x, i) => <span key={i}>• {x}</span>);
    case "/personal-interests":
      return interests.personal.map((x, i) => <span key={i}>• {x}</span>);
    case "/game":
      return [
        <span key="g" className="t-accent">
          ./game --status
        </span>,
        ...game.map((l, i) => <span key={i}>{l}</span>),
      ];
    default:
      return [
        <span key="e" className="t-err">
          command not found: {cmd}
        </span>,
        <span key="h" className="t-dim">
          type <Cmd name="/help" run={run} /> for a list.
        </span>,
      ];
  }
}

function describe(c: string) {
  switch (c) {
    case "/help":
      return "— this list";
    case "/experiences":
      return "— where I've worked";
    case "/research":
      return "— what I study";
    case "/professional-interests":
      return "— what I'm building toward";
    case "/personal-interests":
      return "— outside the terminal";
    case "/game":
      return "— drive through the city, dodge potholes";
    case "/clear":
      return "— clear the screen";
    default:
      return "";
  }
}
