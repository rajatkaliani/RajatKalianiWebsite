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
      "This fall I'm joining the Elastic Block Store team, the layer that makes AWS storage feel like a local disk while it's really a huge distributed, replicated system running across fleets of machines.",
      "I'll be working on the software that keeps volumes fast, durable, and available even when hardware fails. It's the kind of low level systems work where a small win quietly moves a lot of infrastructure.",
    ],
    highlights: [
      "Contributing to distributed block-storage systems trusted with customer data durability",
      "Performance and reliability work where microseconds and nines both matter",
      "Building inside one of the largest production storage fleets in the world",
    ],
    stack: ["Rust", "Java", "Distributed Systems", "AWS", "Linux"],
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
      "At GoodRx I work on how the site shows up in search, which is basically the front door for millions of people trying to afford their prescriptions. Small improvements in how pages render and rank turn directly into people finding cheaper medication.",
      "Day to day that means technical SEO at scale: shaping the GraphQL and service layer behind thousands of programmatic pages, and leaning on Datadog to keep an eye on real traffic and performance so quality never drifts.",
    ],
    highlights: [
      "Improved technical SEO across a large programmatic page footprint",
      "Worked across the GraphQL and service layer behind health content pages",
      "Tracked impact with Datadog against organic traffic and performance",
    ],
    stack: ["Go", "Node.js", "React", "GraphQL", "Datadog"],
  },
  {
    slug: "blockchain-uci",
    company: "Blockchain @ UCI",
    role: "Lead Developer",
    detail: "DeFi sentiment oracle from public-forum scrapers",
    period: "2025 — Present",
    location: "Irvine, CA",
    accent: "#3d7bff,#22d3ff",
    tagline: "An on-chain oracle for the mood of the market.",
    overview: [
      "I'm the lead developer on a DeFi oracle that turns market sentiment into a usable signal. It scrapes public forums like Reddit, runs sentiment analysis over the conversation around different assets, and serves that back as clean, up to date data.",
      "The idea is to give investors a clearer read on how a community actually feels before they make a move, pairing the transparency of on chain data with the mood of the people trading it.",
    ],
    highlights: [
      "Lead developer building a DeFi sentiment oracle end to end",
      "Sentiment-analysis scrapers over public forums like Reddit",
      "Dockerized service with Postgres, Redis, REST endpoints, and Chart.js dashboards",
    ],
    stack: ["Python", "Docker", "PostgreSQL", "Redis", "REST", "Chart.js"],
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
      "On the TOWR-S contract supporting NASA, I built geospatial machine learning pipelines that turn raw satellite observations into modeled, queryable signal, the kind of Earth science tooling that has to be reproducible and cloud scalable.",
      "A lot of the job was the unglamorous but critical infrastructure around the models: standing up EC2 and Kubernetes to ingest large datasets and run training and inference, with Grafana watching it all so the results stayed reliable enough to trust.",
    ],
    highlights: [
      "Built geospatial ML models over satellite imagery and Earth-observation data",
      "Stood up cloud infrastructure on EC2 and Kubernetes for ingestion, training, and inference",
      "Monitored pipelines with Grafana for reproducible, reliable model outputs",
    ],
    stack: ["Python", "Linux", "AWS EC2", "Kubernetes", "Grafana"],
  },
  {
    slug: "cadomi-ai",
    company: "Cadomi.ai",
    role: "SWE Intern",
    detail: "Built the full MCP layer for AI agent orchestration",
    period: "Dec 2025 — Mar 2026",
    location: "Remote",
    accent: "#8b5cff,#ff2d95",
    tagline: "Agents that can actually reach into your tools.",
    overview: [
      "At Cadomi I built the entire MCP layer, the piece that lets language models reach into real tools and data and take grounded actions instead of just guessing.",
      "I architected that layer into the full stack we were building, a Django backend and a React frontend, so the agents could actually plug into external systems and get things done.",
    ],
    highlights: [
      "Built the entire MCP layer end to end and architected it into the full-stack app",
      "Designed MCP servers that exposed real tools and data to LLM agents",
      "Orchestrated multi-step agent workflows with tool use and verification",
    ],
    stack: ["Python", "Django", "React", "MCP", "LLMs"],
  },
  {
    slug: "oc-community-health",
    company: "Commit The Change",
    role: "Full-Stack Dev",
    detail: "Full-stack healthcare data management platform",
    period: "Sep 2025 — Present",
    location: "Orange County, CA",
    accent: "#22d3ff,#3dffb0",
    tagline: "Software that carries real patient data.",
    overview: [
      "Through Commit The Change, UCI's club that builds software for nonprofits, I work full stack on a platform a community health center uses to manage patient and operational data. It's the kind of system where correctness, privacy, and uptime genuinely matter.",
      "I build across the whole thing, from a Postgres backend and REST APIs with Firebase auth to a clean Chakra UI frontend that non technical staff can actually use, plus the careful handling that sensitive healthcare data deserves.",
    ],
    highlights: [
      "Designed and shipped end to end features across frontend, API, and database",
      "Handled sensitive healthcare data with a focus on privacy and integrity",
      "Built Chakra UI interfaces usable by non technical clinical and admin staff",
    ],
    stack: ["React", "Chakra UI", "REST", "PostgreSQL", "Firebase Auth"],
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
      "At Teachrity I built retrieval augmented systems that gave K-12 educators an intelligent layer over curriculum standards and teaching materials, so aligning a lesson to standards didn't mean hours of manual cross referencing.",
      "The hard part was retrieval quality over messy, inconsistent education content. I built a parallel scraping tool with BeautifulSoup to gather it into MongoDB and tuned the pipeline so the model cited the right standard for the right context.",
    ],
    highlights: [
      "Built RAG pipelines over curriculum standards and teaching materials",
      "Wrote a parallel scraper with BeautifulSoup feeding into MongoDB",
      "Improved retrieval relevance on inconsistent, real world education data",
    ],
    stack: ["Python", "RAG", "MongoDB", "BeautifulSoup", "Web Scraping"],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
