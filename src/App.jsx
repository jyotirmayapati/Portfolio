import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { MotionConfig } from "framer-motion";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import theme from "./theme/Theme";

// On a route change, go to the #section in the URL, or to the top of the page
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <ChakraProvider theme={theme}>
      {/* Honour the OS "reduce motion" setting in every Framer Motion animation */}
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MotionConfig>
    </ChakraProvider>
  );
}

export default App;
