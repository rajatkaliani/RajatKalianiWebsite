import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { AgFx } from "./AgFx";
import { HeroTerminal } from "./HeroTerminal";
import { ExperienceList } from "./ExperienceList";

const projects = [
  {
    name: "Web Search Engine",
    stack: "Python · Flask · TF-IDF · IR",
    description:
      "Full-stack search engine over 53,792 pages with a custom inverted index, positional indexing, and disk-based retrieval at sub-millisecond latency. Parallel indexing across 4 workers (1.07M terms), ranked with PageRank, n-gram boosting, and SimHash LSH dedup.",
  },
  {
    name: "Diabetic Retinopathy Detector",
    stack: "Python · TensorFlow · CNNs · Grad-CAM",
    description:
      "CNN medical image classifier using transfer learning to grade retinal fundus images into 4 severity levels at 82% cross-validated accuracy, with 5-fold CV and Grad-CAM saliency maps for clinical interpretability.",
  },
];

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

        {/* ── Experience ───────────────────────────────────── */}
        <section className="ag-section" id="experience">
          <div className="ag-sec-head" data-reveal>
            <span className="ag-sec-n">01</span>
            <h2 className="ag-sec-title">Experience</h2>
            <span className="ag-sec-rule" aria-hidden />
          </div>

          <ExperienceList />
        </section>

        {/* ── Research ─────────────────────────────────────── */}
        <section className="ag-section" id="research">
          <div className="ag-sec-head" data-reveal>
            <span className="ag-sec-n">02</span>
            <h2 className="ag-sec-title">Research</h2>
            <span className="ag-sec-rule" aria-hidden />
          </div>
          <div className="ag-entry" data-reveal>
            <div className="ag-entry-meta">2026 — Present</div>
            <div>
              <span className="ag-entry-title">AI in Science Institute</span>{" "}
              <span className="ag-entry-sub">· UC Irvine</span>
              <p className="ag-entry-body">
                Deep learning on high-dimensional circadian omics datasets to
                model temporal gene expression and infer circadian-regulated gene
                activation dynamics.
              </p>
              <a
                className="ag-inline"
                href="https://circadiomics.igb.uci.edu/"
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: "0.7rem" }}
              >
                Circadiomics ↗
              </a>
            </div>
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────── */}
        <section className="ag-section" id="projects">
          <div className="ag-sec-head" data-reveal>
            <span className="ag-sec-n">03</span>
            <h2 className="ag-sec-title">Projects</h2>
            <span className="ag-sec-rule" aria-hidden />
          </div>
          {projects.map((p) => (
            <div className="ag-entry" data-reveal key={p.name}>
              <div className="ag-entry-meta">{p.stack}</div>
              <div>
                <span className="ag-entry-title">{p.name}</span>
                <p className="ag-entry-body">{p.description}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ── Education ────────────────────────────────────── */}
        <section className="ag-section" id="education">
          <div className="ag-sec-head" data-reveal>
            <span className="ag-sec-n">04</span>
            <h2 className="ag-sec-title">Education</h2>
            <span className="ag-sec-rule" aria-hidden />
          </div>
          <div className="ag-entry" data-reveal>
            <div className="ag-entry-meta">June 2028</div>
            <div>
              <span className="ag-entry-title">
                University of California, Irvine
              </span>{" "}
              <span className="ag-entry-sub">· B.S. Computer Science</span>
              <p className="ag-entry-body">
                GPA 3.73 · Coursework in systems design, ML, information
                retrieval, and security.
              </p>
            </div>
          </div>
        </section>

      </main>

      <AgFx />
    </div>
  );
}
