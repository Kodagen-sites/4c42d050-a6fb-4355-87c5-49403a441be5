// ============================================================
// Continuum — AI deployment workflows platform
// Single source of truth for copy, navigation, services, SEO.
// Voice: V6 (technical / precise). Palette: Deep Navy & Cream.
// ============================================================

export type HeroLine = { text: string; accent?: boolean };

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageSlot: string;
  capabilities: string[];
  outcome: string;
};

export const siteConfig = {
  company: {
    name: "Continuum",
    legalName: "Continuum Systems, Inc.",
    tagline: "AI deployment workflows",
    description:
      "Continuum is the deployment plane for production AI. Ship models, agents, and inference pipelines with the same rigor as the rest of your stack — versioned, observable, and reversible.",
    email: "hello@continuum.dev",
    phone: "+1 (415) 555-0142",
    addressLine: "548 Market Street, Suite 22",
    city: "San Francisco, CA 94104",
    location: "San Francisco · Remote-first · Worldwide",
  },

  brand: {
    bg: "#FAF6EE",
    surface: "#E8DFCF",
    accent: "#1F3252",
    contrast: "#0E1C33",
  },

  headerVariant: "pill-floating" as const,

  nav: [
    { label: "Platform", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  cta: {
    primary: "Request access",
    secondary: "Explore the platform",
  },

  hero: {
    eyebrow: "Deployment plane for production AI",
    h1: [
      { text: "Ship AI like" },
      { text: "you ship", },
      { text: "software.", accent: true },
    ] as HeroLine[],
    sub: "Continuum turns model artifacts, agents, and inference graphs into versioned, observable deployments — with rollback that actually works.",
  },

  // Archetype G — scrub-cinematic (Mode 2). The hero scrubs an ffmpeg
  // frame sequence hosted on the CDN (frames-manifest.frameUrlTemplate).
  scrollHero: {
    archetype: "G" as const,
    gRenderMode: "scrub-cinematic" as const,
    assetMode: "live-generate" as const,
    scrollDistance: 6,
    padLength: 4,
    loadingVariant: "L2" as const,
    loadingLabel: "Continuum",
  },

  stats: [
    { value: 99.98, suffix: "%", label: "Inference uptime across managed fleets", decimals: 2 },
    { value: 40, suffix: "s", label: "Median rollback to last-good revision" },
    { value: 6, suffix: "x", label: "Faster path from checkpoint to production" },
    { value: 1200, suffix: "+", label: "Models under continuous observability" },
  ],

  overview: {
    eyebrow: "Platform overview",
    title: "One control plane from checkpoint to production traffic.",
    description:
      "Continuum sits between your model registry and your serving layer. Promote a revision, route a fraction of traffic, watch drift and latency in real time, and revert in a single command — no bespoke glue, no 3 a.m. guesswork.",
    imageSlot: "section-overview",
    points: [
      { title: "Declarative rollouts", description: "Describe the target state; Continuum reconciles canary, shadow, and blue-green for you." },
      { title: "Live drift detection", description: "Statistical and embedding drift surfaced per feature, per cohort, in real time." },
      { title: "Instant rollback", description: "Every deploy is an immutable revision. Reverting is one click, fully audited." },
    ],
  },

  manifesto: {
    eyebrow: "Why Continuum",
    word: "Reversible",
    description:
      "Most AI outages aren't model failures — they're deployment failures. Continuum treats every model promotion as a reversible, observable transaction, so a bad revision is a 40-second rollback, not an incident.",
  },

  servicesHeading: "What the platform covers",
  servicesIntro:
    "Six surfaces, one control plane. Adopt them together or wire in the pieces you need.",

  services: [
    {
      slug: "deployment-pipelines",
      name: "Deployment Pipelines",
      tagline: "From registry to traffic, declaratively.",
      description:
        "Promote model revisions through canary, shadow, and blue-green stages with policy gates and automatic verification at each step.",
      imageSlot: "service-deployment-pipelines",
      capabilities: [
        "Canary, shadow, and blue-green strategies out of the box",
        "Policy gates tied to eval suites and SLOs",
        "GitOps-style declarative revision manifests",
        "Automatic promotion or hold on verification failure",
      ],
      outcome: "Promotions become routine, auditable, and safe to repeat.",
    },
    {
      slug: "inference-orchestration",
      name: "Inference Orchestration",
      tagline: "Route, scale, and compose model graphs.",
      description:
        "Orchestrate multi-model inference graphs across GPUs and regions with autoscaling, batching, and request-level routing.",
      imageSlot: "service-inference-orchestration",
      capabilities: [
        "Request-level routing across model revisions",
        "GPU autoscaling with cost-aware bin-packing",
        "Dynamic batching and speculative execution",
        "Multi-region failover with locality routing",
      ],
      outcome: "Lower latency and spend without hand-tuning infrastructure.",
    },
    {
      slug: "observability-drift",
      name: "Observability & Drift",
      tagline: "See every prediction, catch every shift.",
      description:
        "Trace inputs, outputs, and embeddings end to end. Detect data and concept drift per cohort before it reaches your users.",
      imageSlot: "service-observability-drift",
      capabilities: [
        "Per-feature and embedding-space drift detection",
        "Full request tracing with token-level cost attribution",
        "Cohort and segment-aware quality dashboards",
        "Alerting wired to PagerDuty, Slack, and webhooks",
      ],
      outcome: "Regressions surface as signals, not support tickets.",
    },
    {
      slug: "governance-rollback",
      name: "Governance & Rollback",
      tagline: "Immutable revisions, audited reverts.",
      description:
        "Every deployment is a signed, immutable revision. Roll back to any last-good state in seconds, with a complete audit trail.",
      imageSlot: "service-governance-rollback",
      capabilities: [
        "Signed, immutable model revisions",
        "One-command rollback to any prior state",
        "Approval workflows and change records",
        "Exportable audit logs for compliance reviews",
      ],
      outcome: "A bad revision is a 40-second rollback, not an incident.",
    },
    {
      slug: "workflow-automation",
      name: "Workflow Automation",
      tagline: "Wire AI into the systems you already run.",
      description:
        "Trigger retraining, evaluation, and promotion from events across your stack. Compose pipelines without standing up bespoke glue.",
      imageSlot: "service-workflow-automation",
      capabilities: [
        "Event-driven retrain and re-eval triggers",
        "Reusable pipeline templates and SDK",
        "Native hooks for CI, data warehouses, and queues",
        "Scheduled and conditional promotion jobs",
      ],
      outcome: "The boring parts of MLOps run themselves.",
    },
    {
      slug: "enterprise-security",
      name: "Enterprise Security",
      tagline: "Built for regulated, high-stakes deployments.",
      description:
        "Run Continuum in your VPC with SSO, granular RBAC, encryption in transit and at rest, and tenant isolation by default.",
      imageSlot: "service-enterprise-security",
      capabilities: [
        "VPC and self-hosted deployment options",
        "SSO/SAML with granular role-based access control",
        "Encryption in transit and at rest, BYOK supported",
        "SOC 2-aligned controls and tenant isolation",
      ],
      outcome: "Security and compliance teams sign off with confidence.",
    },
  ] as Service[],

  process: {
    eyebrow: "How adoption works",
    title: "Production in weeks, not quarters.",
    steps: [
      { n: "01", title: "Connect", description: "Point Continuum at your model registry and serving layer. No rip-and-replace." },
      { n: "02", title: "Shadow", description: "Mirror live traffic to new revisions and compare quality with zero user risk." },
      { n: "03", title: "Promote", description: "Roll out by cohort or traffic fraction behind policy gates and live SLOs." },
      { n: "04", title: "Operate", description: "Watch drift, attribute cost, and roll back instantly when signals demand it." },
    ],
  },

  whyUs: {
    eyebrow: "Built for the people on call",
    title: "The deployment plane teams trust at 3 a.m.",
    items: [
      { title: "Reversible by design", description: "Immutable revisions mean every change can be undone in seconds." },
      { title: "Provider-agnostic", description: "Works across clouds, GPUs, and model providers — no lock-in." },
      { title: "Evidence, not vibes", description: "Every promotion is backed by evals, traces, and live SLOs." },
    ],
  },

  ctaBlock: {
    eyebrow: "Get started",
    heading: "Deploy your next model with a rollback button.",
    description:
      "Join the startups and enterprises shipping production AI on Continuum. Tell us about your stack and we'll get you into a workspace.",
  },

  trustBar: [
    "SOC 2 Type II aligned",
    "VPC & self-hosted",
    "SSO / SAML",
    "99.98% inference uptime",
    "Worldwide deployment",
  ],

  about: {
    eyebrow: "About Continuum",
    title: "We build the boring infrastructure that makes AI safe to ship.",
    intro:
      "Continuum was founded by infrastructure and ML engineers who spent years patching together deployment glue at scale. We're building the deployment plane we always wished we had.",
    imageSlot: "section-about",
    values: [
      { title: "Reliability over hype", description: "We optimize for the deploy that doesn't page you, not the demo that trends." },
      { title: "Open by default", description: "Standard formats, exportable data, and no lock-in. Your models stay yours." },
      { title: "Operator empathy", description: "Built by people who carried the pager, for the people who still do." },
    ],
    timeline: [
      { year: "2023", title: "Founded", description: "Started by infra and ML engineers from large-scale serving teams." },
      { year: "2024", title: "First fleets", description: "Early customers move production inference onto Continuum." },
      { year: "2025", title: "Enterprise tier", description: "VPC deployments and governance controls ship to regulated teams." },
      { year: "2026", title: "Worldwide", description: "Multi-region orchestration and global rollout primitives." },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell us about your deployment.",
    intro:
      "Share your stack and what you're shipping. We'll set up a workspace and walk through a real rollout — no slideware.",
    email: "hello@continuum.dev",
    phone: "+1 (415) 555-0142",
    address: "548 Market Street, Suite 22, San Francisco, CA 94104",
    mapQuery: "548 Market Street, San Francisco, CA",
    hours: "Mon–Fri · 8am–6pm PT",
  },

  social: [
    { platform: "github", href: "https://github.com" },
    { platform: "linkedin", href: "https://linkedin.com" },
    { platform: "x", href: "https://x.com" },
  ],

  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],

  seo: {
    siteUrl: "https://continuum.dev",
    titleDefault: "Continuum — AI deployment workflows",
    titleTemplate: "%s · Continuum",
    description:
      "Continuum is the deployment plane for production AI. Versioned, observable, reversible rollouts for models, agents, and inference pipelines.",
    ogImageSlot: "og-image",
    twitter: "@continuum",
  },
};

export type SiteConfig = typeof siteConfig;
