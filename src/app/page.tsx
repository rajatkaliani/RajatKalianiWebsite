import Image from "next/image";
import Link from "next/link";
import { AgFx } from "./AgFx";
import { LocalTime } from "@/components/LocalTime";
import { IntroTerminal } from "./IntroTerminal";
import { PortfolioSections } from "./PortfolioSections";
import { TerminalConsole } from "./TerminalConsole";
import { CarGame } from "./CarGame";

const links = [
  { label: "GitHub", href: "https://github.com/rajatkaliani" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rajat-kaliani" },
  { label: "Email", href: "mailto:rkaliani@uci.edu" },
];

export default function Home() {
  return (
    <div className="ag">
      <div className="ag-sky" aria-hidden />
      <div className="ag-scan" aria-hidden />

      <header className="ag-nav">
        <Link className="ag-logo" href="/">
          <span className="ag-logo-mark" aria-hidden />
          Rajat Kaliani
        </Link>
        <nav className="ag-links">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="ag-btn ag-btn--ghost" href="mailto:rkaliani@uci.edu">
          Get in touch
        </a>
      </header>

      {/* ── Intro splash: autoplay boot, scroll-locked, then glides to #top ── */}
      <IntroTerminal />

      <main className="ag-wrap">
        {/* ── Hero: name / identity ── */}
        <section className="ag-hero" id="top">
          <div className="ag-reveal-block" data-reveal>
            <span className="ag-status">
              <span className="ag-status-dot" aria-hidden />
              Available · 2026 internships
            </span>
            <div className="ag-hero-row">
              <div>
                <h1 className="ag-name">Rajat Kaliani</h1>
                <p className="ag-role">AI / Software Engineer</p>
                <p className="ag-bio">
                  Driven by purposeful engineering, I build fast, reliable, 
                  and maintainable systems across applied AI, biotechnology, 
                  cloud infrastructure, and full stack development.
                </p>
                <div className="ag-cta-row">
                  <a className="ag-btn ag-btn--solid" href="#experience">
                    View work ↓
                  </a>
                  <a className="ag-btn ag-btn--ghost" href="#contact">
                    Get in touch
                  </a>
                </div>
                <nav className="ag-social">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {l.label} <span aria-hidden>↗</span>
                    </a>
                  ))}
                </nav>
              </div>
              <div className="ag-portrait">
                <Image
                  src="/headshot.png"
                  alt="Rajat Kaliani"
                  width={168}
                  height={224}
                  preload
                />
              </div>
            </div>
          </div>
        </section>

        {/* Experience · Projects · Research · Education — clickable popups */}
        <PortfolioSections />

        {/* ── Contact ── */}
        <section className="ag-contact" id="contact">
          <div data-reveal>
            <p className="ag-contact-eyebrow">Get in touch</p>
            <h2 className="ag-contact-title">
              Let&apos;s build something <em>worth remembering.</em>
            </h2>
            <p className="ag-contact-sub">
              Open to 2026 internships and interesting problems in AI, backend,
              and systems. The fastest way to reach me is email.
            </p>
            <div className="ag-contact-cta">
              <a className="ag-btn ag-btn--solid" href="mailto:rkaliani@uci.edu">
                rkaliani@uci.edu
              </a>
              <a
                className="ag-btn ag-btn--ghost"
                href="https://linkedin.com/in/rajat-kaliani"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
            <nav className="ag-contact-social">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <footer className="ag-footer">
          <div className="ag-footer-row">
            <span className="lead">Rajat Kaliani</span>
            <span>Irvine, CA · 33.64°N</span>
            <LocalTime />
          </div>
        </footer>
      </main>

      <TerminalConsole />
      <CarGame />
      <AgFx />
    </div>
  );
}
