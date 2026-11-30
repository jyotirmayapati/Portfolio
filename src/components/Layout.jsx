import { Box, useColorModeValue } from "@chakra-ui/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  const bg = useColorModeValue("#f8f7f4", "#0a0a0a");

  return (
    <Box bg={bg} minH="100vh" transition="background 0.3s ease">
      <Box
        as="a"
        href="#main"
        position="absolute"
        left="-9999px"
        zIndex={200}
        _focus={{ left: 4, top: 4, px: 4, py: 2, bg: "accent", color: bg }}
      >
        Skip to content
      </Box>
      <Navbar />
      <Box as="main" id="main">
        {children}
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;
