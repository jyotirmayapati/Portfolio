import { Box } from "@chakra-ui/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => (
  <Box bg="bg.canvas" minH="100vh">
    <Box
      as="a"
      href="#main"
      position="absolute"
      left="-9999px"
      zIndex="skipLink"
      textStyle="label"
      _focus={{ left: 4, top: 4, px: 4, py: 3, bg: "accent", color: "accent.contrast" }}
    >
      Skip to content
    </Box>
    <Navbar />
    <Box as="main" id="main" tabIndex={-1} _focus={{ outline: "none" }}>
      {children}
    </Box>
    <Footer />
  </Box>
);

export default Layout;
