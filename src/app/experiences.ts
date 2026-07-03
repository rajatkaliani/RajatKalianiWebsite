// Single source of truth for the experience timeline. The landing page renders
// the summary rows; each detail page ([slug]) renders the long-form write-up.
export type Experience = {
  slug: string;
  company: string;
  role: string;
  detail: string; // one-line summary shown on the landing page
  period: string;
  location?: string;
  upcoming?: boolean;
  accent: string; // gradient used for the orb / glow on this entry
  tagline: string; // short hook on the detail page
  overview: string[]; // long-form paragraphs
  highlights: string[]; // punchy bullet outcomes
  stack: string[];
};

export const experiences: Experience[] = [
  {
    slug: "amazon-web-services",
    company: "Amazon Web Services",
    role: "SDE Intern",
    detail: "Elastic Block Store (EBS)",
    period: "Fall 2026",
    location: "Seattle, WA",
    upcoming: true,
    accent: "#ff9900,#ff2d95",
    tagline: "Block storage at planetary scale.",
    overview: [
      "Joining the Elastic Block Store team — the durable, high-performance block storage layer that backs a meaningful fraction of the compute running on AWS. EBS volumes have to feel like a local disk while actually being a distributed, replicated system spanning fleets of hosts.",
      "The internship centers on the control and data-plane software that keeps volumes durable, low-latency, and available under constant failure, working in the language and tooling that operate storage at a scale where single-digit-percentage improvements move real infrastructure.",
    ],
    highlights: [
      "Contributing to distributed block-storage systems trusted with customer data durability",
      "Performance and reliability work where microseconds and nines both matter",
      "Building inside one of the largest production storage fleets in the world",
    ],
    stack: ["Distributed Systems", "Rust", "Java", "AWS", "Storage"],
  },
  {
    slug: "goodrx",
    company: "GoodRx",
    role: "SWE Intern",
    detail: "Search Engine Optimization",
    period: "Jun 2026 — Present",
    location: "Remote",
    accent: "#22d3ff,#8b5cff",
    tagline: "Getting the right medication page in front of millions.",
    overview: [
      "Working on the systems that decide how GoodRx surfaces drug, condition, and pricing pages to search engines — the front door for millions of people trying to afford their prescriptions. Small ranking and rendering wins translate directly into people finding cheaper medication.",
      "The work spans technical SEO at scale: structured data, crawl efficiency, page-speed and rendering paths, and the backend that generates thousands of programmatic pages without letting quality or accuracy drift.",
    ],
    highlights: [
      "Improved technical SEO across a large programmatic page footprint",
      "Structured data and rendering work to make health content machine-readable",
      "Measured impact against organic traffic and crawl-budget metrics",
    ],
    stack: ["TypeScript", "React", "Node", "SEO", "Structured Data"],
  },
  {
    slug: "kbr-nasa",
    company: "KBR / NASA",
    role: "SWE Intern · TOWR-S",
    detail: "Geospatial ML, satellite modeling & cloud infrastructure",
    period: "Mar — Jun 2026",
    location: "Remote",
    accent: "#3d7bff,#22d3ff",
    tagline: "Machine learning against the planet, from orbit.",
    overview: [
      "On the TOWR-S contract supporting NASA, I built geospatial machine-learning pipelines that turn raw satellite observations into modeled, queryable signal — the kind of Earth-science tooling that has to be reproducible, auditable, and cloud-scalable.",
      "The work combined ML modeling with the unglamorous-but-critical cloud infrastructure around it: ingesting large geospatial datasets, orchestrating training and inference, and making results reliable enough for scientific use.",
    ],
    highlights: [
      "Built geospatial ML models over satellite imagery and Earth-observation data",
      "Stood up cloud infrastructure for large-scale ingestion, training, and inference",
      "Focused on reproducibility and scientific reliability of model outputs",
    ],
    stack: ["Python", "PyTorch", "Geospatial", "AWS", "Docker"],
  },
  {
    slug: "cadomi-ai",
    company: "Cadomi.ai",
    role: "SWE Intern",
    detail: "MCP-powered AI agent orchestration with RAG",
    period: "Dec 2025 — Mar 2026",
    location: "Remote",
    accent: "#8b5cff,#ff2d95",
    tagline: "Agents that can actually reach into your tools.",
    overview: [
      "Built AI agent orchestration on top of the Model Context Protocol (MCP), wiring language models into real tools and data sources so agents could take grounded, verifiable actions instead of hallucinating answers.",
      "Paired the agent layer with retrieval-augmented generation: chunking and embedding source material, retrieving the right context per query, and feeding it to the model so responses stayed anchored to real documents.",
    ],
    highlights: [
      "Designed MCP servers exposing tools and data to LLM agents",
      "Built RAG pipelines — embedding, retrieval, and grounded generation",
      "Orchestrated multi-step agent workflows with tool use and verification",
    ],
    stack: ["Python", "MCP", "RAG", "LLMs", "Vector DB", "TypeScript"],
  },
  {
    slug: "oc-community-health",
    company: "OC Community Health Center",
    role: "Full-Stack Dev",
    detail: "Full-stack healthcare data management platform",
    period: "Sep 2025 — Present",
    location: "Orange County, CA",
    accent: "#22d3ff,#3dffb0",
    tagline: "Software that carries real patient data.",
    overview: [
      "Building and maintaining a full-stack platform that a community health center uses to manage patient and operational data — the kind of system where correctness, privacy, and uptime are not optional.",
      "The work runs the full stack: schema and API design on the backend, a usable interface for non-technical staff on the front, and the boring-but-essential discipline of handling sensitive healthcare data responsibly.",
    ],
    highlights: [
      "Designed and shipped end-to-end features across frontend, API, and database",
      "Handled sensitive healthcare data with a focus on privacy and integrity",
      "Built interfaces usable by non-technical clinical and administrative staff",
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "FastAPI", "Full-Stack"],
  },
  {
    slug: "teachrity-ai",
    company: "Teachrity AI",
    role: "SWE Intern",
    detail: "RAG-powered curriculum intelligence for K-12 education",
    period: "Jun — Oct 2025",
    location: "Remote",
    accent: "#ffb347,#ff5e7e",
    tagline: "Turning curriculum standards into something a model understands.",
    overview: [
      "Built retrieval-augmented systems that gave K-12 educators an intelligent layer over curriculum standards and teaching materials — helping align lessons to standards without hours of manual cross-referencing.",
      "The core challenge was retrieval quality over messy, structured-but-inconsistent educational content: getting the model to cite the right standard for the right context, reliably.",
    ],
    highlights: [
      "Built RAG pipelines over curriculum standards and teaching materials",
      "Improved retrieval relevance on inconsistent, real-world education data",
      "Shipped features that saved educators manual standards-alignment work",
    ],
    stack: ["Python", "RAG", "LLMs", "Embeddings", "React"],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
