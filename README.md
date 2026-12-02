# Portfolio

Personal site of Jyotirmaya Pati: [portfolio-8w53.vercel.app](https://portfolio-8w53.vercel.app/)

Built with React 18, Chakra UI and Framer Motion, bundled with Vite and tested with Vitest and Testing Library.

## What's in it

- **Home** (`/`): intro, about, professional experience, selected work, skills and contact.
- **Resume** (`/resume`): the full resume as a page. Its print stylesheet turns it into a two-page black-on-white document, so "Print or save as PDF" always matches the site. Content lives in `src/data/resume.js`.
- **Case studies** (`/work/:slug`): one page per featured project, driven by `src/data/projects.js`. A sticky contents bar tracks the current section and reading progress. Report Explainer has a scroll-driven walkthrough of one real question going through the pipeline.
- **Styleguide** (`/styleguide`): the colour tokens, contrast ratios, type scale, motion and components, read live from `src/theme/Theme.jsx`.
- **Page transitions**: project titles and media morph between the list and the case study (View Transitions API, with a plain navigation fallback). The theme switch grows as a circle from the toggle.
- **Command menu**: press ⌘K / Ctrl K to jump to any section or case study, switch theme or copy the email address. It is an ARIA combobox with full keyboard support.
- **Contact form**: inline validation, sending/sent/error states, sent through Formspree (see below).
- **Accessibility**: semantic headings and landmarks, a skip link, real links for every navigation target, labelled form fields, 44px touch targets, visible keyboard focus, and colours that pass WCAG AA in both themes (checked by a test). Every animation respects the OS "reduce motion" setting.
- **Loading**: only the home page is in the first download. Case studies, the styleguide, the resume, the command menu and the phone menu are separate chunks, fetched when the browser is idle or on first use. The site's own animations use Framer Motion's light `m` components.
- **Link previews**: the build writes a static HTML file per route with its own title, description and `og:image`, so LinkedIn and Slack previews are correct without running JavaScript.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # Vitest
npm run build     # production build in build/
npm run preview   # serve the build locally
```

## Contact form setup

The form posts to [Formspree](https://formspree.io). Create a form there, then set its ID as an environment variable (in Vercel: Project → Settings → Environment Variables):

```
VITE_FORMSPREE_ID=yourFormId
```

Without it, the form falls back to opening the visitor's mail app with the message filled in.

## Editing content

- Projects, case studies and the pipeline walkthrough: `src/data/projects.js`
- Professional experience and the resume: `src/data/resume.js`
- Skills and where each was used: `src/components/Skills.jsx`
- Email, social links, site URL and section list: `src/lib/site.js`
- Colours, type and motion: `src/theme/Theme.jsx`
- Page titles and preview images: `src/lib/meta.js` (images live in `public/og/`)
