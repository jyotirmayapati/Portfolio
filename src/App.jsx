import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { MotionConfig } from "framer-motion";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Styleguide from "./pages/Styleguide";
import NotFound from "./pages/NotFound";
import { CommandMenuProvider } from "./components/CommandMenu";
import { metaFor } from "./lib/meta";
import { SITE_NAME } from "./lib/site";
import theme from "./theme/Theme";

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

function App() {
  return (
    <ChakraProvider theme={theme}>
      {/* Honour the OS "reduce motion" setting in every Framer Motion animation */}
      <MotionConfig reducedMotion="user">
        <CommandMenuProvider>
          <ScrollManager />
          <MetaManager />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/styleguide" element={<Styleguide />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </CommandMenuProvider>
      </MotionConfig>
    </ChakraProvider>
  );
}

export default App;
