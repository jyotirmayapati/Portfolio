import { Box, Flex, Text } from "@chakra-ui/react";
import { m, useScroll } from "framer-motion";
import { useActiveSection } from "../../lib/hooks";

// Contents bar for a case study. It sits in the flow after the header, then sticks
// under the navbar while you read, highlighting the current section, with a reading
// progress line along its bottom edge.
const SectionNav = ({ sections, articleRef }) => {
  const active = useActiveSection(sections.map((s) => s.id));
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start start", "end end"] });

  const jump = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <Box
      as="nav"
      aria-label="Case study sections"
      // index.css makes room for this bar when the page scrolls to an anchor or a focused element
      data-sticky-subnav=""
      position="sticky"
      top="61px"
      zIndex="sticky"
      bg="nav.bg"
      backdropFilter="blur(24px)"
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <Flex
        as="ol"
        maxW="1280px"
        mx="auto"
        px={{ base: 6, md: 10 }}
        my={0}
        listStyleType="none"
        gap={{ base: 6, md: 10 }}
        overflowX="auto"
        sx={{ scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}
      >
        {sections.map((s, i) => {
          const isActive = active === s.id;
          return (
            <Box as="li" key={s.id} flexShrink={0}>
              <Box
                as="a"
                href={`#${s.id}`}
                onClick={jump(s.id)}
                aria-current={isActive ? "location" : undefined}
                display="flex"
                alignItems="center"
                gap={2}
                minH="48px"
                data-group
              >
                <Text fontFamily="mono" fontSize="11px" color={isActive ? "accent" : "fg.subtle"} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Text
                  fontSize="13px"
                  color={isActive ? "fg.default" : "fg.subtle"}
                  _groupHover={{ color: "fg.default" }}
                  transition="color 0.25s"
                  whiteSpace="nowrap"
                >
                  {s.label}
                </Text>
              </Box>
            </Box>
          );
        })}
      </Flex>
      {/* Reading progress */}
      <m.div
        aria-hidden="true"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "0 50%",
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -1,
          height: 1,
          background: "var(--chakra-colors-accent)",
        }}
      />
    </Box>
  );
};

export default SectionNav;
