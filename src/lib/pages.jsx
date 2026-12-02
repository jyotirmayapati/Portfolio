import { lazy, useState } from "react";

// Every page except the home page is loaded on demand, so the first visit doesn't pay
// for case studies, the styleguide or the resume.
//
// A plain React.lazy page always suspends on its first render, even when its code has
// already arrived. A View Transition needs the new page on screen in the same tick, so
// each page here also remembers when it is in memory and then renders straight away.
const lazyPage = (load) => {
  let Loaded = null;
  let pending = null;
  const preload = () => {
    pending ??= load().then((module) => {
      Loaded = module.default;
    });
    return pending;
  };
  const Lazy = lazy(load);

  const Page = (props) => {
    // Decided once per mount, so a page never swaps component type (and remounts) under the reader
    const [Component] = useState(() => Loaded ?? Lazy);
    return <Component {...props} />;
  };
  Page.preload = preload;
  return Page;
};

export const CaseStudy = lazyPage(() => import("../pages/CaseStudy"));
export const Styleguide = lazyPage(() => import("../pages/Styleguide"));
export const Resume = lazyPage(() => import("../pages/Resume"));
export const NotFound = lazyPage(() => import("../pages/NotFound"));

const LAZY_PAGES = [
  { matches: (path) => path.startsWith("/work/"), page: CaseStudy },
  { matches: (path) => path === "/styleguide", page: Styleguide },
  { matches: (path) => path === "/resume", page: Resume },
];

// Fetches the code for the page at `to` (if it isn't the home page). Resolves when it's ready to render.
export const preloadPage = (to) => {
  const path = String(to).split("#")[0];
  const match = LAZY_PAGES.find((p) => p.matches(path));
  return match ? match.page.preload() : Promise.resolve();
};

// Fetches every page while the browser is idle, so later navigation is instant
export const preloadAllPages = () => {
  for (const { page } of LAZY_PAGES) page.preload().catch(() => {});
};
