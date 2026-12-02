// Site-wide constants, shared by the UI and the build step that writes per-page meta tags.

export const SITE_URL = "https://portfolio-8w53.vercel.app";
export const SITE_NAME = "Jyotirmaya Pati";
export const SITE_TITLE = "Jyotirmaya Pati — Frontend & Full-Stack Developer";
export const SITE_DESCRIPTION =
  "Jyotirmaya Pati builds interfaces that feel considered: AI agents, interactive 3D on the web, and full-stack React applications.";

export const CONTACT_EMAIL = "jyotirmayapati70@gmail.com";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/jyotirmayapati" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jyotirmaya-pati-17213a20b/" },
];

// Sections on the home page, in order. The navbar, the command menu and scroll-spy all use this.
export const SECTIONS = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];
