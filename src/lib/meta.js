// Title, description and social preview image for every page.
// Used by the app at runtime (document.title) and by the build, which writes a
// static index.html per route so link previews work without running JavaScript.
import { FEATURED } from "../data/projects.js";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "./site.js";

// The hero photo. The home page preloads it, so its URLs and sizes live here and Hero.jsx reads them.
export const PORTRAIT = {
  srcSet: "/images/portrait-370.webp 370w, /images/portrait-480.webp 480w, /images/portrait-714.webp 714w",
  sizes: "(min-width: 62em) 370px, (min-width: 48em) 310px, 240px",
  src: "/images/portrait-714.webp",
};

export const PAGES = [
  { path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION, image: "/og/home.png", preload: PORTRAIT },
  ...FEATURED.map((p) => ({
    path: `/work/${p.slug}`,
    title: `${p.title} — Case study — ${SITE_NAME}`,
    description: p.tagline,
    image: `/og/${p.slug}.png`,
  })),
  {
    path: "/resume",
    title: `Resume — ${SITE_NAME}`,
    description:
      "Frontend-focused full stack engineer: a config-driven dashboard platform, a production PWA, a WebGL product configurator and a tool-using AI agent.",
    image: "/og/home.png",
  },
  {
    path: "/styleguide",
    title: `Styleguide — ${SITE_NAME}`,
    description:
      "The design system behind this site: colour tokens with live contrast checks, the type scale, motion rules and components.",
    image: "/og/styleguide.png",
  },
];

export const metaFor = (path) => PAGES.find((p) => p.path === path);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export const renderMetaTags = ({ path, title, description, image, preload }) =>
  [
    // The page's largest image starts downloading with the HTML instead of after the JavaScript runs
    preload &&
      `<link rel="preload" as="image" type="image/webp" imagesrcset="${preload.srcSet}" imagesizes="${preload.sizes}" fetchpriority="high" />`,
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(SITE_NAME)}" />`,
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${SITE_URL}${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
    .filter(Boolean)
    .join("\n    ");
