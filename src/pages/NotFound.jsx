import { Link as RouterLink } from "react-router-dom";
import { Box, Text } from "@chakra-ui/react";
import Layout from "../components/Layout";
import { Em, Eyebrow } from "../components/ui";
import { useCommandMenu } from "../components/CommandMenu";

const NotFound = () => {
  const { open } = useCommandMenu();
  return (
    <Layout>
      <Box maxW="1280px" mx="auto" px={{ base: 6, md: 10 }} pt="200px" pb="160px">
        <Eyebrow mb={6}>[ 404 ]</Eyebrow>
        <Text as="h1" fontFamily="heading" fontSize={{ base: "40px", md: "64px" }} fontWeight={400} lineHeight="1.1" mb={8}>
          This page doesn't <Em>exist.</Em>
        </Text>
        <Box display="flex" gap={8} flexWrap="wrap">
          <Text as={RouterLink} to="/" textStyle="label" letterSpacing="0.18em" _hover={{ color: "accent" }} py={3}>
            ← Back home
          </Text>
          <Box
            as="button"
            type="button"
            onClick={open}
            textStyle="label"
            letterSpacing="0.18em"
            bg="transparent"
            border="none"
            cursor="pointer"
            _hover={{ color: "accent" }}
            py={3}
          >
            Search the site
          </Box>
        </Box>
      </Box>
    </Layout>
  );
};

export default NotFound;
