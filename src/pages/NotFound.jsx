import { useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Text } from "@chakra-ui/react";
import Layout from "../components/Layout";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page not found — Jyotirmaya Pati";
  }, []);

  return (
    <Layout>
      <Box maxW="1280px" mx="auto" px={{ base: 6, md: 10 }} pt="200px" pb="160px">
        <Text fontFamily="'JetBrains Mono', monospace" fontSize="11px" letterSpacing="0.25em" color="accent" mb={6}>
          [ 404 ]
        </Text>
        <Text as="h1" fontFamily="'Playfair Display', serif" fontSize={{ base: "40px", md: "64px" }} fontWeight="400" lineHeight="1.1" mb={8}>
          This page doesn't{" "}
          <Text as="span" fontStyle="italic" color="accent">
            exist.
          </Text>
        </Text>
        <Text
          as={RouterLink}
          to="/"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="11px"
          letterSpacing="0.18em"
          textTransform="uppercase"
          color="fg.subtle"
          _hover={{ color: "accent" }}
        >
          ← Back home
        </Text>
      </Box>
    </Layout>
  );
};

export default NotFound;
