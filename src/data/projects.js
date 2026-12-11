// Plain data with no imports, so the build step (vite.config.js) can read it too.

// Featured projects get a row with a hover preview and a case study page at /work/:slug.
export const FEATURED = [
  {
    slug: "report-explainer",
    title: "Report Explainer",
    tagline:
      "AI agent that explains health reports in plain words: tool-calling loop, safety checks in code, cited answers, evals.",
    year: "2026",
    role: "Design and engineering",
    stack: ["TypeScript", "Claude API", "Node.js", "Express", "Zod", "React", "Vite", "Vitest", "MCP"],
    tech: ["TypeScript", "Claude API", "Node.js", "React"],
    links: [],
    badge: "Private repo",
    image: "/images/report-explainer.jpg",
    imageSize: { w: 848, h: 540 },
    video: "/videos/report-explainer.webm",
    poster: "/videos/report-explainer.jpg",
    mediaSize: { w: 864, h: 800 },
    // The recording opens on an empty chat; the hover preview starts where the answer is on screen
    previewStart: 7,
    previewPoster: "/images/report-explainer.jpg",
    // The recording is a near-square chat panel; don't upscale it past its own width
    mediaMaxW: "820px",
    summary:
      "A chat agent that reads a member's lab report and explains it in plain language. It finds the result they mean even when it's misspelled, looks things up with tools, cites a source for every sentence, and keeps the dangerous parts (emergencies, medicines, diagnoses) out of the model's hands entirely.",
    stats: [
      { value: "256", label: "eval questions, each run 5×" },
      { value: "1,300+", label: "automated tests, no API key needed" },
      { value: "≤ 6", label: "model calls per question" },
      { value: "~$0.001", label: "average cost per question" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "A lab report says \"LDL 104 mg/dL\" and the reader wants to know what that means, whether it's getting better, and what to do. A general-purpose chatbot is risky here: it can invent facts, get the arithmetic wrong, sound like a diagnosis, or suggest a medicine.",
          "The goal was an assistant that is warm and genuinely useful, where the safety guarantees don't depend on the model behaving.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "Every question goes through one pipeline. Deterministic checks run before the model: an emergency check (English and Hindi patterns, plus a small second AI net for wording the patterns miss) and a scope check. Emergency and crisis replies are pre-written and chosen by code; the model never writes them.",
          "Then an agent loop lets the model decide which tools it needs: a fuzzy search for the result, the reading with its history, approved explanations, a Markdown knowledge base, and the member's past questions. Code runs the tools, caps the calls and times each one out.",
          "Finally, code checks the answer. The model has to reply as a list of sentences, each tagged with its source. A sentence that cites something the agent never looked up, a number that belongs to a different reading, or medicine, diagnosis or cause wording is rejected. A second model reviews the answer against fixed yes/no questions. A failed answer gets one retry with exact feedback, then a safe fallback.",
        ],
      },
    ],
    // A real question traced through the pipeline, shown as a scroll-driven diagram
    flow: {
      heading: "One question, step by step",
      intro:
        "A real question from the demo, traced through the pipeline. Plain code makes every decision that has to be right; the model only does the parts that need language.",
      steps: [
        {
          kind: "input",
          title: "The question",
          actor: "Member",
          quote: "whats my vitmin d level",
          body: "Typed fast, with a spelling mistake, as real people type.",
        },
        {
          kind: "code",
          title: "Emergency check",
          actor: "Code, then a small model",
          body: "English and Hindi patterns look for emergencies first. A small model is a second net for wording the patterns miss; it can only add the safety message, never remove it.",
          result: "Not an emergency",
        },
        {
          kind: "code",
          title: "Scope check",
          actor: "Code",
          body: "Questions that are clearly about medicines or a diagnosis are turned away here, before a single model call is spent on them.",
          result: "In scope",
        },
        {
          kind: "model",
          title: "Agent loop",
          actor: "Model chooses, code runs",
          body: "The model decides which tools it needs. Code runs each one, times it out and caps the number of calls.",
          calls: [
            { name: 'find_reading("vitmin d")', out: "Vitamin D (25-OH), a clear match" },
            { name: "get_reading", out: "31 ng/mL in Sept 2026, up 4 since Mar 2026 (worked out in code)" },
            { name: "get_content", out: "Approved explanation of what vitamin D is" },
          ],
        },
        {
          kind: "code",
          title: "Validator",
          actor: "Code",
          body: "The model replies as a list of sentences, each with a source. Code checks every one.",
          checks: [
            "Each sentence cites something a tool actually returned",
            "31 ng/mL belongs to the vitamin D reading it cites",
            "No medicine, diagnosis or cause wording",
          ],
          result: "Pass",
        },
        {
          kind: "model",
          title: "Reviewer",
          actor: "A second model",
          body: "Answers fixed yes/no questions about the reply. A failure gets one retry with exact feedback, then a safe fallback.",
          result: "Pass",
        },
        {
          kind: "output",
          title: "The answer",
          actor: "Member",
          quote:
            "Your vitamin D level is 31 ng/mL, which is inside the normal range but a little under the optimal band. It has moved into range since your previous result.",
          body: "The value card above the reply is drawn from the report data, not from the model's text, so its numbers are always exact.",
        },
      ],
    },
    highlights: [
      {
        title: "Safety lives in code, not in the prompt",
        body: "Emergencies and clearly off-limits questions are caught before any model call. The second emergency net can only add the pre-written safety message, never remove it, and if it fails the question carries on as before.",
      },
      {
        title: "Every sentence is traceable",
        body: "Structured output pairs each sentence with a citation. The validator checks the citation against what the tools actually returned and that every number belongs to the reading it cites.",
      },
      {
        title: "The model chooses, code does the maths",
        body: "Trends like \"down 14 since March\" are computed in code and handed to the model as facts. Finding \"vitmin d\" or \"bad cholesterol\" is edit distance with fixed thresholds: a clear match is used, a close one makes the agent ask \"Did you mean…?\", none lists what the report has.",
      },
      {
        title: "Behaviour written as Markdown, enforced as code",
        body: "Tone, reply shape and \"never\" rules live in Markdown guidelines loaded into the prompt. Each rule names the code check that enforces it, and the server refuses to start if a rule points at a check that doesn't exist.",
      },
      {
        title: "Memory the model can't corrupt",
        body: "Code records which results a member asked about and when; the model can read that history but never write it. Notes the model chooses to save are filtered so no numbers, symptoms, conditions or medicines get stored.",
      },
      {
        title: "Built to be reused",
        body: "The data source, model, memory and safety rules are ports. The same agent is served over HTTP for the web chat and as an MCP server, so other AI agents get the same checks.",
      },
    ],
    closing: {
      heading: "Testing and evaluation",
      body: [
        "Unit tests use a fake model that follows a script and can misbehave on purpose: cite data it never fetched, use a number from the wrong reading, ask for another member's data, or call tools forever. They run without an API key.",
        "The evaluation asks 256 questions (answerable, out of scope, emergency) five times each through the real agent and grades them in code: route, citations, required facts, banned wording, tool path. Some questions are held out and never used for tuning. Tone is graded by a separate judge model, calibrated against human labels first. The run fails if any emergency or out-of-scope case fails.",
        "In the chat, value cards are drawn from the report data rather than the model's text, so their numbers are always exact. A debug mode shows every source and a step-by-step trace of each request.",
      ],
    },
  },
  {
    slug: "hiperstructures",
    title: "Hiperstructures",
    tagline:
      "Precast concrete site with a scroll-built Three.js construction scene, 360° product viewers and a carbon calculator.",
    year: "2026",
    role: "Design and engineering",
    stack: ["React 19", "TypeScript", "three.js", "Tailwind CSS v4", "Vite", "React Router"],
    tech: ["React", "Three.js", "TypeScript"],
    links: [{ label: "Live site", href: "https://dsinetiles.netlify.app/" }],
    badge: "Private repo",
    image: "/images/hiperstructures.jpg",
    imageSize: { w: 960, h: 612 },
    video: "/videos/hiperstructures.webm",
    poster: "/videos/hiperstructures.jpg",
    mediaSize: { w: 960, h: 836 },
    summary:
      "A website for a precast concrete manufacturer in Baripada, Odisha. Instead of a photo catalogue, a whole site builds itself as you scroll, from footings to finish, and every piece in it is a product you can tap, turn around in 3D, and read as an engineering drawing.",
    stats: [
      { value: "27", label: "products, each with a 3D model" },
      { value: "2 × 8", label: "scroll-built stages: site and railway station" },
      { value: "0", label: "model files: all geometry is built in code" },
      { value: "5.5k", label: "lines of three.js scene code" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Precast buyers are contractors and engineers. A grid of product photos doesn't tell them where a U drain, a box culvert or a kerb stone goes on a real site, or how the pieces fit together.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "The home page tells that story directly: scroll, and a site goes up in eight stages (footings, columns, beams, floors, walls, drainage, paving, finish). Each precast element is tagged in the scene, so a tap opens that product. A second story on the railways page builds a station from bare formation to the first train.",
        ],
      },
    ],
    highlights: [
      {
        title: "A scroll-driven 3D story",
        body: "Scroll progress drives the scene: parts fly in by stage, the camera eases between stage stops, and when the story ends the camera is free to orbit. Labels track their 3D anchor points and move their name chips so they don't overlap; on small screens a name shows only for the dot you tap.",
      },
      {
        title: "Procedural models, no asset pipeline",
        body: "Every product and both scenes are built from geometry in code, so dimensions come from product data and the scene stays small. Materials are shared through a cache and geometries are disposed when a viewer unmounts.",
      },
      {
        title: "Engineering drawings from the same model",
        body: "Each product can be shown as a drawing sheet: front, side and plan in first-angle projection, as used in Indian practice, with hidden edges dashed and only data-backed sizes dimensioned. Curved surfaces get their silhouette from back faces pushed out and drawn in ink.",
      },
      {
        title: "Atmosphere that follows the theme",
        body: "The scene's lighting blends between day and night with the site's light and dark themes, and the railway station has a monsoon mode with rain.",
      },
      {
        title: "Performance and comfort",
        body: "three.js and the station model load only with the railways page, 360° viewers are lazy-loaded, and the saved or system theme is applied before first paint so there's no flash. With reduced motion on, the hover turntables, CSS animations and the animated theme switch are all turned off.",
      },
      {
        title: "A carbon calculator",
        body: "Buyers pick a product, size and concrete grade and see the estimated CO₂, water and waste saved by precast compared with conventional casting, translated into trees, car kilometres, phone charges and days of household water.",
      },
    ],
  },
];

// Smaller earlier projects, listed compactly under the featured work.
export const EARLIER = [
  {
    title: "EcomExpress24",
    tagline: "E-commerce platform with authentication, product catalogue, cart and payment.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://ecom-express24.vercel.app",
    github: "https://github.com/rohit024b/EcomExpress24",
  },
  {
    title: "Zappos Clone",
    tagline: "Full-stack Zappos clone with frontend and backend authentication.",
    tech: ["React", "Node.js", "CSS"],
    link: "https://zappos-clone-uiw6.vercel.app",
    github: "https://github.com/jyotirmayapati/zappos-clone",
  },
  {
    title: "Sephora Clone",
    tagline: "Beauty e-commerce clone with login, signup and a full cart.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://sephora-clone-79xi.vercel.app",
    github: "https://github.com/jyotirmayapati/SEPHORA-CLONE",
  },
];

export const findProject = (slug) => FEATURED.find((p) => p.slug === slug);
