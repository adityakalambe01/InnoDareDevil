export interface TechCategoryItem {
  id: string;
  label: string;
  items: Array<{ name: string; tag: string }>;
}

export const DEFAULT_HOME_HERO = {
  badge: "INNO · DARE · DEVIL // FEARLESS ENGINEERING",
  flagshipLabel: "Flagship: IndiChat Organization →",
  flagshipHref: "/indichat-organization",
  headlineLine1: "Engineering",
  headlineLine2: "Software & AI",
  headlineAccent: "Without Fear.",
  rotatingCapabilities: [
    "Applied AI & RAG Systems",
    "Multi-Tenant SaaS Platforms",
    "Real-Time E2EE Workspaces",
    "Cloud & DevOps Telemetry",
    "Custom Product MVPs",
  ],
  lead: "Innovative by craft, ready for any technical challenge, and fearless in execution. We partner with ambitious founders and enterprises to ship production systems—backed by 4 live platforms we operate ourselves.",
  kpis: [
    { code: "01 // LIVE PROOF", title: "4 Live Products", desc: "IndiChat Org, IndiChat, Heartbeat & GitSQL", tone: "crimson" },
    { code: "02 // FLAGSHIP HIGHLIGHT", title: "IndiChat Org (5-in-1)", desc: "Unified E2EE team suite on Web + Roadmap", tone: "emerald" },
    { code: "03 // VELOCITY", title: "48-Hr Kickoff", desc: "Dedicated squads & rapid architecture scoping", tone: "amber" },
    { code: "04 // GUARANTEE", title: "NDA & 100% IP", desc: "Full repository, infra & schema ownership", tone: "indigo" },
  ],
};

export const DEFAULT_HOME_MARQUEE = {
  label: "Live Production Platforms & Core Engineering Standards",
  items: [
    { label: "IndiChat Organization", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
    { label: "IndiChat E2EE", dot: "bg-sky-400 shadow-[0_0_8px_#38bdf8]" },
    { label: "ServerHeartbeat", dot: "bg-sky-400 shadow-[0_0_8px_#38bdf8]" },
    { label: "GitSQL Wire v3.0", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
    { label: "Next.js 16 + React", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
    { label: "TypeScript Strict", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
    { label: "OpenAI · Claude · Gemini", dot: "bg-indigo-400 shadow-[0_0_8px_#818cf8]" },
    { label: "MongoDB · PostgreSQL", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
    { label: "Docker · Kubernetes", dot: "bg-amber-400 shadow-[0_0_8px_#fbbf24]" },
    { label: "WebRTC P2P · E2EE", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
    { label: "Playwright E2E + OWASP", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
  ],
};

export const DEFAULT_HOME_ETHOS = {
  eyebrow: "01 // Why InnoDareDevil",
  headingLine1: "Innovative. Challenge-Ready.",
  headingLine2: "Fearless Like Lucifer.",
  lead: "Our name is our engineering code. We don't hide behind layers of account managers or safe templates—we take on the hardest systems and ship them.",
  triad: [
    {
      code: "01 // INNO — INNOVATIVE",
      title: "Invent What Others Only Pitch",
      desc: "From Git-backed relational SQL wire protocols to 5-in-1 E2EE team workspaces and citation-grounded RAG engines, we engineer original software—not cookie-cutter clones.",
      watermark: "INNO",
      tone: "indigo",
    },
    {
      code: "02 // DARE — READY FOR CHALLENGES",
      title: "Bring Your Hardest Brief",
      desc: "Legacy monolith rescue, multi-tenant RBAC isolation, low-latency WebRTC, or zero-downtime data migrations—we step up when timelines and stakes are high.",
      watermark: "DARE",
      tone: "amber",
    },
    {
      code: "03 // DEVIL — FEARLESS EXECUTION",
      title: "Zero Fear. Pure Ownership.",
      desc: "Unshakeable under production pressure. Direct senior builders, radical honesty on architecture trade-offs, strict security boundaries, and 100% IP in your hands.",
      watermark: "DEVIL",
      tone: "crimson",
    },
  ],
  guarantees: [
    {
      title: "4 Live Production Systems",
      badge: "PROVEN",
      desc: "We run our own SaaS, E2EE messaging, SQL wire, and uptime telemetry products in production.",
      tone: "emerald",
    },
    {
      title: "NDA & 100% IP Ownership",
      badge: "CONTRACTUAL",
      desc: "Mutual NDA before scoping and full source, database schema, and cloud ownership from commit one.",
      tone: "crimson",
    },
    {
      title: "Playwright & OWASP Gates",
      badge: "VERIFIED",
      desc: "Strict TypeScript, Zod validation, CSRF/RBAC enforcement, and automated E2E regression suites.",
      tone: "indigo",
    },
  ],
};

export const DEFAULT_HOME_INDUSTRIES = {
  eyebrow: "03 // Industries",
  heading: "Your Industry, Our Fearless Execution.",
  lead: "Every sector has strict compliance, latency, and UX demands. We pair domain-aware architecture with battle-tested code.",
  items: [
    { name: "Artificial Intelligence", tag: "RAG / AGENTS", href: "/services#ai" },
    { name: "B2B SaaS", tag: "MULTI-TENANT", href: "/services#saas" },
    { name: "FinTech & Lending", tag: "LEDGER", href: "/industries" },
    { name: "Enterprise Comms", tag: "E2EE / RTC", href: "/services#realtime" },
    { name: "Healthcare & MedTech", tag: "COMPLIANCE", href: "/industries" },
    { name: "E-Commerce & Retail", tag: "HIGH SCALE", href: "/industries" },
    { name: "EdTech & AI LMS", tag: "ADAPTIVE", href: "/industries" },
    { name: "Cloud FinOps", tag: "TELEMETRY", href: "/services#cloud" },
    { name: "Insurance Tech", tag: "WORKFLOW", href: "/industries" },
    { name: "LegalTech & Docs", tag: "E-SIGN", href: "/industries" },
    { name: "PropTech & Real Estate", tag: "CRM OPS", href: "/industries" },
    { name: "DevTools & Databases", tag: "WIRE / CLI", href: "/products#git-sql" },
    { name: "Logistics & Supply", tag: "TRACKING", href: "/industries" },
    { name: "Media & Streaming", tag: "LOW LATENCY", href: "/services#realtime" },
    { name: "Cybersecurity", tag: "ZERO TRUST", href: "/services#cloud" },
    { name: "Manufacturing", tag: "IOT / ERP", href: "/industries" },
  ],
};

export const DEFAULT_HOME_TECHNOLOGIES: {
  eyebrow: string;
  heading: string;
  lead: string;
  categories: TechCategoryItem[];
} = {
  eyebrow: "04 // Technology Stack",
  heading: "Technologies & Platforms We Command.",
  lead: "From modern TypeScript front-ends and AI agent frameworks to relational wire protocols and Kubernetes clusters.",
  categories: [
    {
      id: "frontend",
      label: "Front-End",
      items: [
        { name: "Next.js 16", tag: "SSR / RSC" },
        { name: "React 19", tag: "UI CORE" },
        { name: "Angular", tag: "ENTERPRISE" },
        { name: "TypeScript", tag: "STRICT" },
        { name: "Vue.js / Nuxt", tag: "WEB" },
        { name: "Svelte", tag: "FAST UI" },
        { name: "Tailwind CSS", tag: "DESIGN SYS" },
        { name: "HTML5 / CSS3", tag: "STANDARDS" },
      ],
    },
    {
      id: "backend",
      label: "Back-End",
      items: [
        { name: "Node.js", tag: "RUNTIME" },
        { name: "Python / FastAPI", tag: "AI / API" },
        { name: "Go", tag: "SYSTEMS" },
        { name: "NestJS / Express", tag: "SERVICES" },
        { name: "Java / Spring Boot", tag: "ENTERPRISE" },
        { name: "GraphQL / REST", tag: "TYPED API" },
        { name: "WebSockets / RTC", tag: "REAL-TIME" },
        { name: "Zod / OpenAPI", tag: "CONTRACTS" },
      ],
    },
    {
      id: "ai",
      label: "Artificial Intelligence",
      items: [
        { name: "OpenAI APIs", tag: "GPT / REASON" },
        { name: "Anthropic Claude", tag: "AGENTS" },
        { name: "Google Gemini", tag: "MULTIMODAL" },
        { name: "LangChain", tag: "PIPELINES" },
        { name: "LlamaIndex", tag: "RAG INDEX" },
        { name: "AWS Bedrock", tag: "MANAGED" },
        { name: "Pinecone / pgvector", tag: "VECTORS" },
        { name: "PyTorch / HuggingFace", tag: "ML MODELS" },
      ],
    },
    {
      id: "mobile",
      label: "Mobile & Desktop",
      items: [
        { name: "React Native", tag: "iOS / ANDROID" },
        { name: "Flutter", tag: "CROSS-OS" },
        { name: "Electron", tag: "DESKTOP" },
        { name: "PWA", tag: "OFFLINE WEB" },
        { name: "Swift / iOS", tag: "NATIVE" },
        { name: "Kotlin / Android", tag: "NATIVE" },
      ],
    },
    {
      id: "databases",
      label: "Databases",
      items: [
        { name: "PostgreSQL", tag: "RELATIONAL" },
        { name: "MongoDB", tag: "DOCUMENT" },
        { name: "GitSQL Wire", tag: "IN-HOUSE" },
        { name: "Redis", tag: "CACHE / PUBSUB" },
        { name: "Supabase", tag: "PG PLATFORM" },
        { name: "DynamoDB", tag: "SERVERLESS" },
        { name: "Elasticsearch", tag: "SEARCH" },
        { name: "MySQL", tag: "SQL" },
      ],
    },
    {
      id: "qa",
      label: "Testing & QA",
      items: [
        { name: "Playwright", tag: "E2E GATES" },
        { name: "Cypress", tag: "WEB QA" },
        { name: "Jest / Vitest", tag: "UNIT / INT" },
        { name: "Appium", tag: "MOBILE QA" },
        { name: "JMeter / k6", tag: "LOAD TEST" },
        { name: "OWASP ZAP", tag: "SECURITY" },
      ],
    },
    {
      id: "cloud",
      label: "Cloud & DevOps",
      items: [
        { name: "AWS", tag: "CLOUD" },
        { name: "Google Cloud", tag: "GCP" },
        { name: "Microsoft Azure", tag: "ENTERPRISE" },
        { name: "Docker & K8s", tag: "CONTAINERS" },
        { name: "Terraform", tag: "IAC" },
        { name: "Cloudflare", tag: "EDGE / DNS" },
        { name: "GitHub Actions", tag: "CI / CD" },
        { name: "ServerHeartbeat", tag: "PROBES" },
      ],
    },
  ],
};

export const DEFAULT_HOME_PROCESS = {
  eyebrow: "06 // How We Work",
  heading: "Get Started in 4 Fearless Steps.",
  steps: [
    { step: "STEP 01", title: "Share Requirements", desc: "Tell us your product goals, technical constraints, and compliance needs under mutual NDA.", tone: "crimson" },
    { step: "STEP 02", title: "Meet Your Squad", desc: "We pair you directly with senior full-stack, AI, and cloud engineers matched to your stack.", tone: "indigo" },
    { step: "STEP 03", title: "Build & Ship Sprints", desc: "Rapid typed schemas, continuous live previews, strict TypeScript checks, and weekly demos.", tone: "indigo" },
    { step: "STEP 04", title: "Scale & Own 100% IP", desc: "Playwright E2E validation, telemetry watchdogs, and complete repository ownership.", tone: "emerald" },
  ],
  banner: {
    badge: "48-HOUR SQUAD ALLOCATION",
    title: "Ready to Build Without Fear?",
    desc: "Bring your hardest product challenge. We'll scope the architecture and assemble your squad in 48 hours.",
    ctaLabel: "Start Scoping Now →",
  },
};

export const DEFAULT_HOME_SQUAD_BENEFITS = {
  eyebrow: "08 // Dedicated Remote Squads",
  heading: "Build Your Fearless Engineering Team in 48 Hours.",
  lead: "Skip months of recruiting friction. Plug senior full-stack, AI, and cloud builders directly into your Slack, GitHub, and sprint cadence.",
  benefits: [
    { title: "48-Hr Fast Onboarding", desc: "Matched with senior builders who ship from week one." },
    { title: "NDA Protected Contract", desc: "Mutual confidentiality signed before technical discovery." },
    { title: "100% IP-Rights Ownership", desc: "Every line of code, model prompt, and schema is yours." },
    { title: "Flexible Engagement", desc: "Dedicated squad, fixed-scope MVP, or architecture sprint." },
    { title: "Timezone Compatibility", desc: "Daily overlap for US, EU, UK, and APAC teams." },
    { title: "Zero-Fear QA Gates", desc: "Playwright E2E, strict types, and OWASP checks included." },
  ],
};

export const DEFAULT_PAGE_CONFIGS = {
  "page.about": {
    eyebrow: "About InnoDareDevil",
    title: "Innovative by Craft. Fearless in Production.",
    description: "We are a software and AI engineering studio that builds custom client platforms—and proves our craft by operating 4 live software products ourselves.",
  },
  "page.services": {
    eyebrow: "Engineering Services",
    title: "Full-Stack, SaaS, AI & Cloud Engineering.",
    description: "Six specialized engineering practices led by senior builders under NDA with 100% IP ownership.",
  },
  "page.products": {
    eyebrow: "Live Products",
    title: "Platforms We Ship & Operate Ourselves.",
    description: "IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL—live proof of our engineering standards.",
  },
  "page.work": {
    eyebrow: "Work & Architecture",
    title: "Case Studies & Reference Blueprints.",
    description: "Deep-dive architecture breakdowns across E2EE workspaces, PostgreSQL wire protocols, and multi-tenant SaaS.",
  },
  "page.insights": {
    eyebrow: "Engineering Insights",
    title: "Technical Perspectives From Our Builders.",
    description: "Notes on real-time E2EE, Git-backed SQL, Next.js security boundaries, and applied AI.",
  },
  "page.industries": {
    eyebrow: "Industries",
    title: "Domain-Aware Software Engineering.",
    description: "Tailored compliance, latency, and UX across 16+ industries.",
  },
  "page.contact": {
    eyebrow: "01 // Project Scoping",
    title: "What Are We Building Next?",
    description: "Share your technical goals, target stack, or interest in IndiChat for Organization—our engineering team will review and respond with concrete next steps.",
  },
  "page.indichatOrg": {
    eyebrow: "Flagship Highlight",
    title: "IndiChat for Organization: 5 Team Tools in 1 Private App.",
    description: "Channels & huddles, browser video meetings, live docs & Kanban, and consent-first 12-digit IT help.",
  },
};
