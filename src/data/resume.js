// Resume content. The home page's Experience section and the /resume page both read from here.
// Plain data with no imports. **Double asterisks** mark the figures shown in bold.

export const ROLE = "Frontend-Focused Full Stack Engineer";
export const LOCATION = "Bangalore, Karnataka";

export const SUMMARY =
  "Frontend-focused full stack engineer who designs and ships production React and TypeScript systems. Built a config-driven dashboard platform (~170k LOC, 15+ view types, 36 field types, RBAC across 5 roles), a production PWA and a WebGL product configurator, and recently a tool-using AI agent on the Claude API with safety enforced in code, checked citations and automated evals. Strongest in frontend architecture, data-layer design and auth flows, with working knowledge of backend services, Docker and CI/CD.";

// Professional work. `lead`, `facts` and `points` are the short version shown on the home page.
export const PROFESSIONAL = [
  {
    id: "dashboard-platform",
    title: "Config-Driven Admin Dashboard Platform",
    context: "Health-tech",
    stack: ["React", "TypeScript", "AG Grid", "TanStack Query", "ECharts"],
    lead: "A CRUD engine that renders tables, forms, record views and tabs from JSON view configs, so new tables and views ship with near-zero code changes.",
    facts: [
      { value: "~170k", label: "lines of code" },
      { value: "15+", label: "view types" },
      { value: "36", label: "form field types" },
      { value: "~1,900", label: "commits owning the frontend" },
    ],
    bullets: [
      "Architected a config-driven CRUD engine that renders tables, forms, record views and tabs from JSON view configs, so new tables and views ship with near-zero code changes across a ~170k LOC codebase.",
      "Built a declarative view system with **15+ view types** (list, pivot, calendar, time-series, timeline, task boards) switchable through layout registries, and a form engine with **36 field types** integrated with AG Grid for inline editing with blur auto-save.",
      "Designed UI-layer RBAC for 5 roles (admin, doctor, concierge, nutritionist, assistant): action permissions, role-aware deep links, and global filters synced to the URL so dashboard states are shareable.",
      "Rebuilt the data layer on TanStack Query (**50+ custom hooks**) with caching and selective refetch, and restructured the codebase into feature folders.",
      "Owned the frontend across **~1,900 commits**, migrating legacy monolithic views to the config-driven architecture while shipping production fixes.",
    ],
  },
  {
    id: "care-team-app",
    title: "Clinical Coaching and Care-Team Web Application",
    context: "Health-tech",
    stack: ["React", "TypeScript", "TanStack Query", "Supabase", "ECharts"],
    lead: "The app doctors, nutritionists and concierges work in every day, from a member's clinical playbook to their meals and prescriptions.",
    points: [
      "Clinical playbook view with biomarker readings and five protocols",
      "Meals feature end to end, with review, photo lightbox and structured feedback",
      "Prescriptions with PDF generation, polling and a WhatsApp trigger",
      "OTP and Google login, plus Excel, PDF and DOCX exports",
    ],
    bullets: [
      "Built the clinical playbook view (analysis, biomarker readings and five protocols across supplements, nutrition and activity), embedded in the member preview through a separate biomarker API.",
      "Built the meals feature end to end (meal detail, review screen, photo lightbox, editable food items, structured feedback) and rich-text doctor notes with an AI rewrite popup and unsaved-changes guards.",
      "Built a prescriptions tab with PDF generation, polling and a WhatsApp trigger, plus time-series anthropometrics charts and meeting-notes sharing with access requests.",
      "Implemented OTP and Google login with refresh-token handling, Excel, PDF and DOCX export pipelines, and faster dashboard loading through API call optimisation.",
    ],
  },
];

export const SOLO_PROJECTS = [
  {
    id: "report-explainer",
    title: "AI Health-Report Explainer Agent",
    stack: ["TypeScript", "Node.js", "Claude API (Anthropic SDK)", "MCP", "Express", "React", "Vite", "Vitest"],
    caseStudy: "/work/report-explainer",
    bullets: [
      "Built a tool-using agent on the raw Claude API (no agent frameworks) that explains biomarker results in plain language, using read-only tools for readings, trends and a Markdown knowledge base (synthetic data only).",
      "Enforced safety in code: emergency and out-of-scope checks (English and Hindi) run before any model call, and a small-model triage net can only add the pre-written safety message, never remove it.",
      "Built an answer validator that checks every citation and rejects any number not in the source data, plus a second-model reviewer with fixed yes/no questions, one retry and a safe fallback.",
      "Designed a ports-and-adapters core (data, model, memory and safety rules as plug-ins) served over HTTP and as an MCP server, with fuzzy result matching and “did you mean” clarification.",
      "Built an eval runner (**256 cases** across answerable, out-of-scope and emergency groups, 5 runs each, pass^5 reporting) backed by **1,300+ automated tests**.",
    ],
  },
  {
    id: "collection-pwa",
    title: "Sample-Collection Order Management PWA",
    note: "Healthcare logistics",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "PWA", "Docker"],
    bullets: [
      "Built a production PWA with separate Admin and Phlebotomist apps in one codebase: OTP auth, role-based access, and silent JWT refresh through a typed API client behind a Next.js middleware proxy.",
      "Built the visit workflow (ETA slots, slide-to-confirm arrival, photo proof with client-side HEIC to JPEG conversion) and a mobile-first UI with pull-to-refresh, infinite scroll, bottom sheets and an overdue board.",
      "Deployed as a Docker standalone build through Cloud Build.",
    ],
  },
  {
    id: "hiperstructures",
    title: "Interactive 3D Product Platform",
    stack: ["React 19", "TypeScript", "Three.js", "Tailwind CSS v4", "Vite"],
    caseStudy: "/work/hiperstructures",
    live: "https://dsinetiles.netlify.app/",
    bullets: [
      "Built a parametric WebGL configurator with **27 procedural 3D product models** driven by a declarative ModelDef config, and live first-angle engineering drawings (front, side, plan) generated from the same models.",
      "Optimised with route-based code splitting, instanced meshes, material caching and GPU resource disposal; added a CO₂ and water-savings calculator for 8 product types, with light and dark themes.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    label: "Frontend",
    items: "React, Next.js, TypeScript, JavaScript, TanStack Query, Redux, AG Grid, Three.js, Tailwind CSS, HTML, CSS",
  },
  {
    label: "AI and LLM",
    items: "Claude API (Anthropic SDK), tool use and agent loops, MCP, prompt design, output validation, LLM evals",
  },
  {
    label: "Architecture",
    items: "Config-driven UI, RBAC, data-layer design, code splitting, PWA, ports-and-adapters",
  },
  {
    label: "Backend, DevOps",
    items: "Node.js, Express, MongoDB, Supabase, JWT auth, Docker, Cloud Build, Git (GitLab flow)",
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Indira Gandhi Institute of Technology",
  years: "2018 – 2022",
};
