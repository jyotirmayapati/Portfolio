import { Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import Home from "./pages/Home";
import Layout from "./components/Layout";
import { CommandMenuProvider } from "./components/CommandMenu";
import { metaFor } from "./lib/meta";
import { CaseStudy, NotFound, Resume, Styleguide, preloadAllPages } from "./lib/pages";
import { SITE_NAME } from "./lib/site";
import Provider from "./theme/Provider";

// On a route change, go to the #section in the URL, or to the top of the page.
// "instant" so the browser doesn't smooth-scroll the new page from the old position.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
};

// Keeps the tab title and meta description in sync with the route
const MetaManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = metaFor(pathname.replace(/\/$/, "") || "/");
    document.title = page ? page.title : `Page not found — ${SITE_NAME}`;
    if (page) document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
  }, [pathname]);

  return null;
};

// Shown for the moment a page's code is still on its way: the navbar and footer stay put
const PageLoading = () => (
  <Layout>
    <Box minH="100vh" aria-busy="true" />
  </Layout>
);

// Once the first page has settled, fetch the other pages in the background
const usePreloadPages = () => {
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(preloadAllPages);
    return () => cancel(handle);
  }, []);
};

function App() {
  usePreloadPages();

  return (
    <Provider>
      {/* Honour the OS "reduce motion" setting in every Framer Motion animation */}
      <MotionConfig reducedMotion="user">
        {/* The site's own animations use the light `m` components with just these features
            (animate, exit, in-view, hover, tap), not the full `motion` build with drag and layout */}
        <LazyMotion features={domAnimation}>
          <CommandMenuProvider>
            <ScrollManager />
            <MetaManager />
            <Suspense fallback={<PageLoading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work/:slug" element={<CaseStudy />} />
                <Route path="/styleguide" element={<Styleguide />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </CommandMenuProvider>
        </LazyMotion>
      </MotionConfig>
    </Provider>
  );
}

export default App;
