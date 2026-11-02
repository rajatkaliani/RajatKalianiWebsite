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
      <a className="ag-skip-link" href="#main">
        Skip to content
      </a>

      <header className="ag-nav">
        <Link className="ag-logo" href="/">
          <span className="ag-logo-mark" aria-hidden />
          Rajat Kaliani
        </Link>
        <nav className="ag-links" aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="ag-btn ag-btn--ghost"
          href="/RajatKalianiResume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Résumé ↗
        </a>
      </header>

      <main className="ag-wrap" id="main">
        {/* ── Hero: name / identity ── */}
        <section className="ag-hero" id="top">
          <div className="ag-reveal-block">
            <span className="ag-status">
              <span className="ag-status-dot" aria-hidden />
              Currently at Amazon Web Services
            </span>
            <div className="ag-hero-row">
              <div>
                <h1 className="ag-name">Rajat Kaliani</h1>
                <p className="ag-role">
                  Software engineering · Systems & applied ML
                </p>
                <p className="ag-bio">
                  I’m a CS student at UC Irvine and an SDE intern at AWS EBS. My
                  work spans storage infrastructure, agent tooling, and applied
                  ML, with a focus on testing and reliability.
                </p>
                <p className="ag-hero-context">
                  UC Irvine · B.S. Computer Science · June 2028
                </p>
                <div className="ag-cta-row">
                  <a
                    className="ag-btn ag-btn--solid"
                    href="/RajatKalianiResume.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View résumé ↗
                  </a>
                  <a className="ag-btn ag-btn--ghost" href="#experience">
                    Explore experience ↓
                  </a>
                </div>
                <nav className="ag-social" aria-label="Social profiles">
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

        {/* Core outcomes are visible; details offer a deeper technical read. */}
        <PortfolioSections />

        <IntroTerminal />

        {/* ── Contact ── */}
        <section className="ag-contact" id="contact">
          <div>
            <p className="ag-contact-eyebrow">Get in touch</p>
            <h2 className="ag-contact-title">Contact</h2>
            <p className="ag-contact-sub">
              I’m looking for Summer 2027 software engineering internships,
              especially in systems, infrastructure, and applied ML.
            </p>
            <ul className="ag-contact-list">
              <li>
                <span className="ag-contact-key">Email</span>
                <a href="mailto:kaliani.rajat@gmail.com">
                  kaliani.rajat@gmail.com
                </a>
              </li>
              <li>
                <span className="ag-contact-key">Email</span>
                <a href="mailto:rkaliani@uci.edu">rkaliani@uci.edu</a>
              </li>
              <li>
                <span className="ag-contact-key">LinkedIn</span>
                <a
                  href="https://linkedin.com/in/rajat-kaliani"
                  target="_blank"
                  rel="noreferrer"
                >
                  /in/rajat-kaliani ↗
                </a>
              </li>
            </ul>
          </div>
        </section>

        <footer className="ag-footer">
          <div className="ag-footer-row">
            <span className="lead">Rajat Kaliani</span>
            <span>Irvine, CA</span>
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
