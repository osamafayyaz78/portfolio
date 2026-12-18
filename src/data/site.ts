// Single source of truth for everything personal on the site.

export const site = {
  name: "Osama Fayyaz",
  firstName: "Osama",
  initials: "OF",
  role: "Senior AI & Full-Stack Engineer",
  roleLine: "building products end to end",
  intro:
    "6+ years shipping products in fintech, retail and e-commerce. At Moniepoint I built real-time fraud and compliance systems that score 10M+ transactions a day in under 100 ms, and I now own AI product features end to end with LLMs and a spec-driven, agentic workflow.",
  photo: "/osama.jpg",
  location: "Lahore, Pakistan",
  availability: "Open to senior roles",
  url: "https://osamafayyaz.dev",
  resume: "/Osama-Fayyaz-Resume.pdf",
  email: "osamafayyaz78@gmail.com",
  // The contact form posts here (handled by worker/index.js).
  formEndpoint: "/api/contact",
  // Cloudflare Turnstile site key (public by design). The secret lives only in the Worker's settings.
  turnstileSiteKey: "0x4AAAAAAG2Kv-Ub2jYzSe4t",
  links: {
    github: "https://github.com/osamafayyaz78",
    linkedin: "https://www.linkedin.com/in/osamafayyaz/",
    x: "", // optional, leave empty to hide
  },
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  summary: string;
  pipeline: string[];
  highlights: { title: string; body: string }[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "qualifly",
    name: "Qualifly",
    tagline: "Qualify first. Then apply.",
    status: "In development, public beta planned for February 2027",
    summary:
      "Most instant rejections come from knockout questions on the application form (work authorization, location, years of experience), not from the résumé. Qualifly indexes those questions from public job boards, compares them with a candidate's true answers, and shows which ones would knock them out, with the source text behind every verdict.",
    pipeline: ["Job board APIs", "Daily snapshots", "IT-only filter", "LLM normalization", "Knockout index", "Rule engine", "Verdict"],
    highlights: [
      {
        title: "The model structures, code decides",
        body: "An LLM only turns messy question text into a strict schema. A deterministic rule engine makes every verdict, so results are repeatable, explainable and cheap.",
      },
      {
        title: "Daily ingest pipeline",
        body: "One connector per board (Greenhouse, Lever, Ashby, Workable) on official public APIs, content hashing for change detection, and a title filter before any model call.",
      },
      {
        title: "Runs on free tiers",
        body: "Astro and Hono on Cloudflare Workers, Neon Postgres with Drizzle, scheduled jobs on GitHub Actions, and a hard monthly cap on LLM spend.",
      },
      {
        title: "Spec first, built with agents",
        body: "Every module is agreed in a written spec before code. Agents implement in parallel behind a protected main branch, CI checks, evals and a decision log.",
      },
    ],
    stack: ["TypeScript", "Astro", "Hono", "Cloudflare Workers", "Neon Postgres", "Drizzle", "GitHub Actions", "Vitest", "Playwright", "LLM evals"],
    links: [
      { label: "View source", href: "https://github.com/osamafayyaz78/Qualifly" },
      { label: "Architecture", href: "https://github.com/osamafayyaz78/Qualifly/blob/main/docs/ARCHITECTURE.md" },
      { label: "Decision log", href: "https://github.com/osamafayyaz78/Qualifly/blob/main/docs/DECISIONS.md" },
    ],
  },
];

// Experience, drawn as a commit graph. Newest first.
// lane "main" = jobs, lane "side" = side projects that branch off and merge back.
export type Commit = {
  lane: "main" | "side";
  kind?: "head" | "start";
  period: string;
  title: string;
  org: string;
  context?: string;
  summary: string;
  changes?: string[];
  tags?: string[];
};

export const experience: Commit[] = [
  {
    lane: "main",
    kind: "head",
    period: "Sep 2026 to present",
    title: "Senior AI Product Engineer",
    org: "Moniepoint Group",
    context: "Fintech serving millions of businesses and individuals, remote",
    summary: "I own AI product features end to end: discovery, specs, build, release and monitoring.",
    changes: [
      "Built Google Gemini workflows for compliance: name matching, false-positive triage, case summaries and case grouping, cutting manual analyst review",
      "Introduced a spec-driven agentic process: specs reviewed and versioned in the codebase, parallel coding agents (Claude Code, Antigravity) and per-agent evals that define done",
      "Deliver full-stack features on Java 21, Spring Boot, Next.js and Google Cloud",
    ],
    tags: ["Gemini", "Claude Code", "Evals", "Java 21", "Next.js", "GCP"],
  },
  {
    lane: "main",
    period: "Jul 2024 to Sep 2026",
    title: "Senior Software Engineer",
    org: "Moniepoint Group",
    summary: "Fraud, sanctions and AML platforms for a fast-growing fintech, built for Central Bank of Nigeria compliance.",
    changes: [
      "Built a real-time fraud engine scoring 10M+ transactions a day in under 100 ms, then extended it to block suspicious transfers before they happen",
      "Built sanctions and PEP screening from scratch on OpenSanctions data: 100 onboardings a minute at about 50 ms per check, cutting fraudster and impersonator onboarding by 80%",
      "Designed continuous screening of 54M+ customers and businesses for CBN compliance",
      "Built the case management platform for fraud and AML analysts, plus a request-for-information flow that releases held funds faster",
      "Led and mentored 2 engineers, working directly with compliance, risk and product",
    ],
    tags: ["Java", "Spring Boot", "Kafka", "Elasticsearch", "Spanner"],
  },
  {
    lane: "main",
    period: "Mar 2021 to Jun 2024",
    title: "Software Engineer",
    org: "UWorx Group",
    context: "Remote at Flooid, UK: retail POS and payments for major UK, EU and US retailers",
    summary: "Point-of-sale and payments features for retailers including PVH, Waitrose & John Lewis, Waterstones, SPAR Netherlands and Sobeys.",
    changes: [
      "Led 3 engineers to integrate a product recommendation engine into the POS, on time and on budget",
      "Integrated Adyen payments into PVH's retail POS (200M+ customers) and added tokenized payments and refunds to a US retailer's mobile POS",
      "Built Save the Sale in mobile POS to recover lost sales",
      "Built Spring Boot microservices, REST and GraphQL APIs and Angular micro-frontends; resolved critical production incidents for PVH, The Children's Place and ALDO",
    ],
    tags: ["Spring Boot", "GraphQL", "Angular", "Adyen", "Jenkins"],
  },
  {
    lane: "main",
    kind: "start",
    period: "Aug 2016 to Jul 2020",
    title: "BS Computer Science",
    org: "FAST-NUCES",
    summary: "National University of Computer and Emerging Sciences, where it started.",
  },
];

// Tool tiles. `icon` is a Simple Icons slug (simpleicons.org); leave it empty to show a monogram.
export const stack = [
  {
    group: "AI engineering",
    blurb: "LLM features in production, built with an agentic, spec-driven workflow.",
    tools: [
      { name: "Google Gemini", icon: "googlegemini" },
      { name: "Claude Code", icon: "claude" },
      { name: "Antigravity", icon: "" },
      { name: "Evals", icon: "" },
      { name: "Spec-driven development", icon: "" },
      { name: "Parallel agents", icon: "" },
      { name: "AI harness", icon: "" },
      { name: "AGENTS.md", icon: "" },
    ],
  },
  {
    group: "Backend and distributed systems",
    blurb: "Event-driven services that stay fast and correct at fintech scale.",
    tools: [
      { name: "Java 21", icon: "openjdk" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "Spring Cloud", icon: "spring" },
      { name: "Hibernate / JPA", icon: "hibernate" },
      { name: "Kafka", icon: "apachekafka" },
      { name: "RabbitMQ", icon: "rabbitmq" },
      { name: "Pub/Sub", icon: "googlepubsub" },
      { name: "GraphQL", icon: "graphql" },
    ],
  },
  {
    group: "Data",
    blurb: "Transactional stores, search and analytics.",
    tools: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Cloud Spanner", icon: "googlecloudspanner" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
      { name: "Elasticsearch", icon: "elasticsearch" },
      { name: "BigQuery", icon: "googlebigquery" },
      { name: "ClickHouse", icon: "clickhouse" },
      { name: "Caffeine", icon: "" },
    ],
  },
  {
    group: "Cloud and delivery",
    blurb: "Shipping, observing and testing in production.",
    tools: [
      { name: "Google Cloud", icon: "googlecloud" },
      { name: "AWS", icon: "" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Docker", icon: "docker" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "Argo CD", icon: "argo" },
      { name: "Datadog", icon: "datadog" },
      { name: "Prometheus", icon: "prometheus" },
      { name: "Grafana", icon: "grafana" },
      { name: "JUnit", icon: "junit5" },
      { name: "Playwright", icon: "" },
    ],
  },
  {
    group: "Frontend",
    blurb: "Full-stack features, from API to interface.",
    tools: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Angular", icon: "angular" },
      { name: "Micro-frontends", icon: "" },
    ],
  },
];

export const domains = ["Fraud detection", "AML and sanctions screening", "Payments", "Retail point of sale", "E-commerce"];

export const principles = [
  { title: "Spec before code", body: "Agree on what and why in writing first. Specs and decision records live in the repo, next to the code they explain." },
  { title: "Agents write, I verify", body: "AI agents do most of the typing. I own the design, the review and the proof that it works." },
  { title: "Boundaries are enforced", body: "Permissions, sandboxes, protected branches and CI gates. A rule an agent can ignore is only a suggestion." },
  { title: "Boring where it counts", body: "Postgres until proven otherwise, one deployable until the team needs more, and code that makes every decision visible." },
];
