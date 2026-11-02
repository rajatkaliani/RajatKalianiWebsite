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
  current?: boolean;
  link?: { href: string; label: string };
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
    role: "Software Development Engineer Intern",
    detail: "C++ infrastructure automation for the EBS bare-metal NVMe fleet.",
    period: "Fall 2026 — Present",
    location: "Seattle, WA",
    current: true,
    accent: "#ff9900,#ff2d95",
    tagline: "Declarative provisioning for EBS storage hosts.",
    overview: [
      "I'm interning on the Elastic Block Store team in Seattle, building a declarative C++ infrastructure-as-code engine for the bare-metal NVMe fleet. The engine replaces 108 decentralized Bash scripts with centralized, schema-validated templates, removing per-platform scripting from host onboarding.",
      "I built a fail-fast, four-stage provisioning pipeline and identified an opportunity to cut reboots by 66%, with an estimated annual fleet-capacity value of $1.4M+. To validate the migration, I designed a differential test harness that compares the engine with legacy Bash behavior on sandboxed EC2 hosts before production cutover.",
    ],
    highlights: [
      "Built a declarative C++ engine to replace 108 Bash scripts with schema-validated templates.",
      "Identified a 66% reboot reduction opportunity, worth an estimated $1.4M+ per year in fleet capacity.",
      "Designed differential tests against legacy Bash on sandboxed EC2 hosts to gate production cutover.",
    ],
    stack: ["C++", "Bash", "Linux", "EC2", "NVMe", "Differential Testing"],
  },
  {
    slug: "goodrx",
    company: "GoodRx",
    role: "Software Engineering Intern",
    detail: "Apple Wallet integration and mobile web performance.",
    period: "Jun — Sep 2026",
    location: "Santa Monica, CA",
    accent: "#22d3ff,#8b5cff",
    tagline: "Apple Wallet coupons and mobile web performance.",
    overview: [
      "I developed and launched Apple Wallet support on GoodRx's mobile web coupon pages, connecting a React and TypeScript frontend to Go/gRPC .pkpass generation. The feature saw more than one million uses and a 12.33% click-through rate in its first 40 days.",
      "I also improved mobile Core Web Vitals with skeleton loading and lazy-loaded visualizations, built a body-composition scanner using the Prism SDK, and replaced synthetic data injection with structured Next.js payloads for the metrics team.",
    ],
    highlights: [
      "Launched Apple Wallet coupons: 1M+ uses and 12.33% CTR in the first 40 days.",
      "Reduced Cumulative Layout Shift from 0.13 to 0.01 and Largest Contentful Paint by 90 ms.",
      "Delivered structured metrics payloads supporting 3,000 daily requests.",
    ],
    stack: ["React", "TypeScript", "Next.js", "Go", "gRPC"],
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
    role: "Software Engineering Intern · TOWR-S",
    detail: "Satellite-model validation, geospatial data pipelines, and VuSat.",
    period: "Mar — Jun 2026",
    location: "Remote",
    accent: "#3d7bff,#22d3ff",
    tagline: "Geospatial pipelines for operational weather systems.",
    overview: [
      "On KBR's TOWR-S program supporting NASA, I built Python geospatial ML and data pipelines integrating satellite observations, with deployments to AWIPS across 156 Weather Forecast Offices.",
      "I built GitLab CI validation for satellite prediction models used by forecasters and worked on VuSat. I also contributed to AWS infrastructure for continuously operating systems handling $50K+ in monthly workloads, and developed visualization tools for satellite trajectories and swath coverage across more than 400 satellites.",
    ],
    highlights: [
      "Built GitLab CI validation for satellite prediction models used by forecasters; contributed to VuSat.",
      "Built Python satellite-data pipelines deployed to AWIPS across 156 Weather Forecast Offices.",
      "Built trajectory and swath-coverage visualization tools supporting 400+ satellites.",
    ],
    stack: ["Python", "GitLab CI", "Linux", "AWS", "AWIPS"],
    link: {
      href: "https://vlab.noaa.gov/web/towr-s/vusat",
      label: "VuSat at NOAA ↗",
    },
  },
  {
    slug: "cadomi-ai",
    company: "Cadomi.ai",
    role: "Software Engineering Intern",
    detail: "MCP tooling for an agentic scrum master grounded in code history.",
    period: "Dec 2025 — Mar 2026",
    location: "Costa Mesa, CA",
    accent: "#8b5cff,#ff2d95",
    tagline: "Repository context for AI-assisted sprint planning.",
    overview: [
      "I designed an NLP-driven Model Context Protocol backend for AI-assisted sprint planning for more than 15 companies. The system uses retrieval-augmented LLM orchestration over Git pull-request data to inform issue delegation and contextual ticket summaries.",
      "I integrated agent outputs into Jira, Slack, and Figma workflows for real-time backlog synchronization, connecting repository context with the tools teams use to plan their work.",
    ],
    highlights: [
      "Designed an MCP backend for AI-assisted sprint planning across 15+ companies.",
      "Built retrieval-augmented orchestration over Git pull-request data for issue delegation.",
      "Integrated contextual ticket summaries and agent outputs into Jira, Slack, and Figma workflows.",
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
