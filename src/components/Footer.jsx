import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, HStack, Text } from "@chakra-ui/react";
import { isMac } from "../lib/hooks";

const Footer = () => (
  <Box as="footer" borderTop="1px solid" borderColor="border.subtle" py={6}>
    {/* Gutter inside the max width, like every other container, so the left edges line up */}
    <Flex
      maxW="1280px"
      mx="auto"
      px={{ base: 6, md: 10 }}
      justify="space-between"
      align="center"
      direction={{ base: "column", md: "row" }}
      gap={3}
    >
      <Text textStyle="label" letterSpacing="0.15em" textTransform="none">
        © {new Date().getFullYear()} Jyotirmaya Pati
      </Text>
      <HStack spacing={6}>
        <Text
          as={RouterLink}
          to="/resume"
          textStyle="label"
          letterSpacing="0.15em"
          textTransform="none"
          _hover={{ color: "accent" }}
          transition="color 0.25s"
          py={3}
        >
          Resume
        </Text>
        <Text
          as={RouterLink}
          to="/styleguide"
          textStyle="label"
          letterSpacing="0.15em"
          textTransform="none"
          _hover={{ color: "accent" }}
          transition="color 0.25s"
          py={3}
        >
          Styleguide
        </Text>
        <Text textStyle="label" letterSpacing="0.15em" textTransform="none" display={{ base: "none", md: "block" }}>
          Press{" "}
          <Text as="kbd" fontFamily="mono" color="fg.default">
            {isMac() ? "⌘K" : "Ctrl K"}
          </Text>{" "}
          to jump anywhere
        </Text>
      </HStack>
    </Flex>
  </Box>
);

export default Footer;
