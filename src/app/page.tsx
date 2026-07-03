import Link from "next/link";
import { AgFx } from "./AgFx";
import { HeroTerminal } from "./HeroTerminal";
import { PortfolioSections } from "./PortfolioSections";
import { TerminalConsole } from "./TerminalConsole";

export default function Home() {
  return (
    <div className="ag">
      <div className="ag-sky" aria-hidden />
      <div className="ag-scan" aria-hidden />

      <header className="ag-nav">
        <Link className="ag-logo" href="/">
          <span className="ag-logo-mark" aria-hidden />
          RAJAT KALIANI
        </Link>
        <nav className="ag-links">
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
        </nav>
        <a className="ag-btn ag-btn--ghost" href="mailto:rkaliani@uci.edu" data-magnetic>
          Get in touch
        </a>
      </header>

      <main className="ag-wrap">
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="ag-hero" id="top">
          <HeroTerminal />
        </section>

        {/* Experience · Research · Projects · Education — clickable popups */}
        <PortfolioSections />
      </main>

      <TerminalConsole />
      <AgFx />
    </div>
  );
}
