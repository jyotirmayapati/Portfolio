# Portfolio

Personal site of Jyotirmaya Pati: [portfolio-8w53.vercel.app](https://portfolio-8w53.vercel.app/)

Built with React 18, Chakra UI and Framer Motion, bundled with Vite and tested with Vitest and Testing Library.

## What's in it

- **Home** (`/`): intro, about, selected work, skills and contact.
- **Case studies** (`/work/:slug`): one page per featured project, driven by `src/data/projects.js`.
- **Accessibility**: semantic headings and landmarks, a skip link, real links for every navigation target, labelled form fields, visible keyboard focus, and text colours that pass WCAG AA in both themes (see the semantic tokens in `src/theme/Theme.jsx`). Animations respect the OS "reduce motion" setting.
- **Hover previews** follow the cursor using Framer Motion values and a spring, so the row doesn't re-render on every mouse move. Previews are short muted videos from `public/videos/`, played only while hovered.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # Vitest
npm run build     # production build in build/
npm run preview   # serve the build locally
```

## Editing content

- Projects and case studies: `src/data/projects.js`
- Skills: `src/components/Skills.jsx`
- Contact email: `CONTACT_EMAIL` in `src/components/Contact.jsx`

`vercel.json` rewrites every path to `index.html`, so case study URLs work when opened directly.
