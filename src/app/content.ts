// Content for the non-experience sections + the terminal console. Experiences
// live in ./experiences.ts (their own richer shape). Everything a popup or the
// terminal shows is sourced from here so there's one place to edit.

export type Entry = {
  slug: string;
  title: string;
  sub?: string;
  meta: string; // shown in the row's date/meta column + modal eyebrow
  blurb: string; // one-line summary in the row
  tagline?: string; // hook line in the modal
  overview: string[];
  highlights?: string[];
  stack?: string[];
  link?: { href: string; label: string };
};

export type Project = {
  slug: string;
  name: string;
  stack: string[];
  blurb: string; // short line on the collage box
  tagline?: string;
  overview: string[];
  highlights?: string[];
  link?: { href: string; label: string };
};

export const research: Entry[] = [
  {
    slug: "ai-in-science",
    title: "AI in Science Institute",
    sub: "UC Irvine",
    meta: "2026 — Present",
    blurb: "Deep learning on circadian omics to model gene-expression rhythms.",
    tagline: "Predictive Modeling for Circadian Rhythms",
    overview: [
      "In UC Irvine's Artificial Intelligence in Science Institute I built deep-learning models over high-dimensional circadian omics data, using neural networks to model how gene expression changes across the 24-hour biological clock.",
      "By being able to infer circadian gene activation using predictive modeling, we'd be able to decide the best time of day to administer drugs, go through procedures, and more — all based on the rhythms of the body and its genes.",
    ],
    highlights: [
      "Lead campaign that raised 20,000 in funding for AISI",
      "Applied deep learning to infer circadian-regulated gene activation",
      "Fine-tuned models to predict gene rhythms from omics data",
    ],
    stack: ["Python", "PyTorch", "Deep Learning", "Omics"],
    link: { href: "https://circadiomics.igb.uci.edu/", label: "Circadiomics ↗" },
  },
];

export const projects: Project[] = [
  {
    slug: "web-search-engine",
    name: "Web Search Engine",
    stack: ["Python", "Flask", "TF-IDF", "IR"],
    blurb: "Full-stack search over 53,792 pages at sub-millisecond latency.",
    tagline: "An inverted index that answers before you blink.",
    overview: [
      "A full-stack search engine over 53,792 pages built on a custom inverted index with positional indexing and disk-based retrieval, returning ranked results at sub-millisecond latency.",
      "Indexing runs in parallel across 4 workers over 1.07M terms; ranking blends PageRank, n-gram boosting, and SimHash LSH for near-duplicate removal.",
    ],
    highlights: [
      "Custom inverted index with positional indexing + disk-based retrieval",
      "Parallel indexing across 4 workers over 1.07M terms",
      "Ranking via PageRank, n-gram boosting, and SimHash LSH dedup",
      "Sub-millisecond query latency",
    ],
  },
  {
    slug: "diabetic-retinopathy",
    name: "Diabetic Retinopathy Detector",
    stack: ["Python", "TensorFlow", "CNNs", "Grad-CAM"],
    blurb: "CNN classifier grading retinal scans at 82% accuracy, with saliency.",
    tagline: "Reading the retina, and showing its work.",
    overview: [
      "A CNN medical-image classifier using transfer learning to grade retinal fundus images into 4 severity levels at 82% cross-validated accuracy.",
      "Validated with 5-fold cross-validation and made interpretable with Grad-CAM saliency maps so clinicians can see where the model is looking.",
    ],
    highlights: [
      "Transfer-learned CNN grading fundus images into 4 severity levels",
      "82% accuracy under 5-fold cross-validation",
      "Grad-CAM saliency maps for clinical interpretability",
    ],
  },
];

export const education: Entry[] = [
  {
    slug: "uci",
    title: "University of California, Irvine",
    sub: "B.S. Computer Science",
    meta: "Expected June 2028",
    blurb: "B.S. Computer Science · GPA 3.73",
    tagline: "Systems, ML, and the fundamentals underneath.",
    overview: [
      "B.S. in Computer Science at UC Irvine (GPA 3.73), with coursework spanning systems design, machine learning, information retrieval, and security.",
      "Focused on the fundamentals that make the applied work possible — data structures, algorithms, computer systems, and the math behind ML.",
    ],
    highlights: [
      "GPA 3.73",
      "Coursework: systems design, ML, information retrieval, security",
    ],
  },
];

// Shown only in the terminal (/professional-interests, /personal-interests).
// NOTE: personal interests are placeholders — Rajat should edit these.
export const interests = {
  professional: [
    "Applied AI systems — RAG, agents, and tool-use that actually ship",
    "Distributed systems & backend infrastructure at scale",
    "ML infrastructure: training, serving, and evaluation pipelines",
    "Systems programming — going deeper on Rust",
    "Search & information retrieval",
  ],
  personal: [
    "3D graphics & game dev (building a three.js game — see /game)",
    "Basketball & staying active",
    "Music — discovering and curating playlists",
    "Chasing good coffee around Orange County",
  ],
};

export const game = [
  "project ..... untitled three.js game",
  "status ...... not built yet — planned",
  "concept ..... something delightfully random, TBD",
  "check back soon. ideas welcome → rkaliani@uci.edu",
];
