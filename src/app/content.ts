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
    blurb:
      "Fine-tuning models on CircadiOmics to study how sleep, diet, and exercise affect gene expression.",
    tagline: "Modeling circadian gene-expression rhythms.",
    overview: [
      "At UC Irvine's AI in Science Institute, I fine-tune models on CircadiOmics with an RL-style approach to study how sleep, diet, and exercise shift gene expression. The work brings together my interests in machine learning and biological systems.",
      "My interest in health started before I learned to code. My mom is a doctor, and I worked on a bioprinted-heart project in high school. That background is part of why I want to keep working on ML for health and science.",
    ],
    highlights: [
      "Fine-tuning models using circadian multi-omics data from CircadiOmics",
      "Exploring an RL-style approach to gene-expression modeling",
      "Studying the effects of sleep, diet, and exercise on circadian rhythms",
    ],
    stack: ["Python", "PyTorch", "Deep Learning", "Omics"],
    link: {
      href: "https://circadiomics.igb.uci.edu/",
      label: "Circadiomics ↗",
    },
  },
  {
    slug: "pechmann-hci-llm",
    title: "Pechmann Research Lab",
    sub: "UC Irvine",
    meta: "Sep — Dec 2025",
    blurb: "HCI evaluation frameworks for large commercial LLMs.",
    tagline: "Measuring how commercial chatbots fail, and recover.",
    overview: [
      "Researched human-computer-interaction frameworks for large commercial LLMs, focused on how mainstream chatbots handle failure and error recovery, and what that means for accessibility.",
      "Built the tooling and the qualitative methodology to evaluate model behavior at scale, grounding the work in HCI and Value-Sensitive-Design criteria rather than raw benchmark scores.",
    ],
    highlights: [
      "Built a Python UX-evaluation tool with reusable schemas to assess LLM behaviors across 400+ commercial chatbots",
      "Evaluated chatbot error recovery and accessibility using Pandas metrics and HCI/VSD criteria",
      "Authored a qualitative coding framework + 8 pages of guidelines identifying 20+ LLM failure modes",
    ],
    stack: ["Python", "Pandas", "HCI", "VSD", "Qualitative Coding"],
  },
];

export const projects: Project[] = [
  {
    slug: "diabetic-retinopathy",
    name: "Diabetic Retinopathy Detector",
    stack: ["Python", "TensorFlow", "Keras", "NumPy", "Grad-CAM"],
    blurb:
      "Transfer learning for four severity levels, evaluated with 5-fold cross-validation at 82% accuracy. Grad-CAM maps visualize model attention.",
    tagline: "Image classification with interpretable predictions.",
    overview: [
      "I trained a CNN to grade diabetic retinopathy from retinal fundus images, using transfer learning to sort them into four severity levels at around 82% cross validated accuracy.",
      "The evaluation pipeline uses 5-fold cross-validation and tracks sensitivity, specificity, and F1 across class-imbalanced data. Grad-CAM saliency maps visualize the image regions contributing to each prediction.",
    ],
    highlights: [
      "Transfer-learned CNN grading fundus images into 4 severity levels",
      "82% accuracy under 5-fold cross-validation",
      "Grad-CAM saliency maps for model interpretability",
    ],
  },
  {
    slug: "web-search-engine",
    name: "Web Search Engine",
    stack: ["Python", "Flask", "TF-IDF", "PageRank", "NLTK"],
    blurb:
      "A positional inverted index over 53,792 pages. Four parallel indexers, PageRank ranking, and SimHash deduplication; sub-millisecond query latency.",
    tagline: "Indexing, ranking, and retrieval over 53,792 web pages.",
    overview: [
      "I built a full search engine over 53,792 pages on top of a custom inverted index, with positional indexing and disk based retrieval that returns ranked results in under a millisecond.",
      "Indexing runs in parallel across four workers over 1.07M terms, and ranking blends PageRank, n-gram boosting, and SimHash based dedup to keep near duplicates out of the results.",
    ],
    highlights: [
      "Custom inverted index with positional indexing + disk-based retrieval",
      "Parallel indexing across 4 workers over 1.07M terms",
      "Ranking via PageRank, n-gram boosting, and SimHash LSH dedup",
      "Sub-millisecond query latency",
    ],
  },
  {
    slug: "propintel",
    name: "PROP.INTEL",
    stack: ["Next.js", "TypeScript", "Python", "scikit-learn", "Recharts"],
    blurb: "Property risk report for any US address in under 10 seconds.",
    tagline: "Property risk estimates from public hazard data.",
    overview: [
      "Built at IrvineHacks, PROP.INTEL generates property risk reports from address, county, and hazard data. The application combines a regression model with generated explanations and a portfolio comparison interface.",
      "It scores title risk from county records and hazard risk from a model trained on FEMA National Risk Index data across 3,000+ counties. A ridge regression turns Expected Annual Loss into a 0 to 100 score across eight perils, scales it to the property's value for per peril dollar estimates, then an AI layer explains the result in plain English.",
    ],
    highlights: [
      "Ridge-regression hazard model using FEMA National Risk Index data across 3,000+ counties",
      "Per property annual loss estimates derived from county Expected Annual Loss scaled by assessed value",
      "AI-generated explanations grounded in county-level hazard and geographic data",
      "Layered geocoding fallback for reliable address to county resolution",
      "Portfolio tracking for side by side property risk comparison",
    ],
  },
  {
    slug: "webshield",
    name: "WebShield",
    stack: [
      "Python",
      "FastAPI",
      "JavaScript",
      "Chrome Extension",
      "BeautifulSoup",
    ],
    blurb:
      "Chrome extension that flags dark patterns & deceptive UX in real time.",
    tagline: "Security scanning for the threats hiding in the interface.",
    overview: [
      "WebShield is a real time web security tool, a Chrome extension backed by a FastAPI service, that statically analyzes live pages by reading their HTML, CSS, JavaScript, and rendered DOM to catch deceptive UX, dark patterns, and shady client side behavior.",
      "Unlike a normal malware scanner, it goes after the threats that hide in interface design, things like misleading links, fake buttons, and invisible overlays. Modular scanners run across each layer and produce a deterministic, explainable score with the suspicious elements highlighted right on the page.",
    ],
    highlights: [
      "Real time static analysis across HTML, CSS, JavaScript, and the rendered DOM",
      "Heuristic, rule based detection that correlates findings across markup, styles, and scripts",
      "Deterministic, traceable severity weighted scoring (High -10, Medium -5, Low -2)",
      "Suspicious DOM elements highlighted in place, with plain explanations for users and developers",
      "Decoupled Chrome extension frontend and a modular FastAPI scanner backend",
    ],
    link: { href: "https://youtu.be/4--ddW2lfLc", label: "Watch demo ↗" },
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
      "Focused on the fundamentals that make the applied work possible: data structures, algorithms, computer systems, and the math behind ML.",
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
    "Applied AI systems: RAG, agents, and tool use that actually ship",
    "Distributed systems & backend infrastructure at scale",
    "ML infrastructure: training, serving, and evaluation pipelines",
    "Systems programming, going deeper on Rust",
    "Search & information retrieval",
  ],
  personal: [
    "Capturing drone videos (as you can see on the site)",
    "3D graphics & game dev (building a three.js game, see /game)",
    "Exploring new places and viewpoints (love rooftopping and hiking)",
    "Chasing good food spots (love local mexican and thai food)",
  ],
};

export const game = [
  "project ..... untitled three.js game",
  "status ...... not built yet, planned",
  "concept ..... something delightfully random, TBD",
  "check back soon. ideas welcome → rkaliani@uci.edu",
];
