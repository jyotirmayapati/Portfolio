import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, HStack, Text } from "@chakra-ui/react";
import { FEATURED } from "../data/projects";
import { MOTION } from "../theme/Theme";
import { Em, Label, Reveal, Section, SectionHeader } from "./ui";

// Where each skill was used, instead of a self-rated level.
// Keys are featured project slugs, or "work" (the Experience section), "resume" (the resume page),
// "site" (this portfolio) / "earlier" (the earlier work list).
const FRONTEND = [
  { name: "React", usedIn: ["work", "report-explainer", "hiperstructures", "site"] },
  { name: "TypeScript", usedIn: ["work", "report-explainer", "hiperstructures"] },
  { name: "TanStack Query / AG Grid / ECharts", usedIn: ["work"] },
  { name: "Next.js / PWA", usedIn: ["resume"] },
  { name: "Three.js / WebGL", usedIn: ["hiperstructures"] },
  { name: "Framer Motion", usedIn: ["site"] },
  { name: "Chakra UI / Tailwind CSS", usedIn: ["site", "hiperstructures"] },
  { name: "Accessibility (WCAG AA)", usedIn: ["site"] },
  { name: "JavaScript, HTML, CSS", usedIn: ["site", "earlier"] },
];

const TOOLS = [
  { name: "LLM agents (Claude API, MCP)", usedIn: ["report-explainer"] },
  { name: "Node.js / Express", usedIn: ["report-explainer", "earlier"] },
  { name: "Vitest / Testing Library", usedIn: ["report-explainer", "site"] },
  { name: "Vite", usedIn: ["report-explainer", "hiperstructures", "site"] },
  { name: "Auth (OTP, JWT refresh, RBAC)", usedIn: ["work", "resume"] },
  { name: "Supabase / MongoDB", usedIn: ["work", "earlier"] },
  { name: "Docker / Cloud Build", usedIn: ["resume"] },
  { name: "Vercel / Netlify", usedIn: ["hiperstructures", "site"] },
];

const PLACES = {
  ...Object.fromEntries(FEATURED.map((p) => [p.slug, { label: p.title, to: `/work/${p.slug}` }])),
  work: { label: "Professional work", href: "#experience" },
  resume: { label: "Resume", to: "/resume" },
  site: { label: "This site", to: "/styleguide" },
  earlier: { label: "Earlier work", href: "#earlier-work" },
};

const PlaceLink = ({ place }) => {
  const { label, to, href } = PLACES[place];
  const linkProps = to ? { as: RouterLink, to } : { as: "a", href };
  return (
    <Text
      {...linkProps}
      fontSize="13px"
      color="fg.subtle"
      borderBottom="1px solid"
      borderColor="border.strong"
      py="2px"
      _hover={{ color: "accent", borderColor: "accent" }}
      transition="color 0.25s, border-color 0.25s"
      whiteSpace="nowrap"
    >
      {label}
    </Text>
  );
};

const SkillRow = ({ name, usedIn, delay }) => (
  <Reveal as="li" listStyleType="none" delay={delay} x={-16} y={0} data-group borderTop="1px solid" borderColor="border.default" position="relative">
    <Flex
      justify="space-between"
      align={{ base: "flex-start", md: "center" }}
      direction={{ base: "column", md: "row" }}
      gap={{ base: 2, md: 6 }}
      py={5}
    >
      <Text
        fontSize={{ base: "18px", md: "21px" }}
        fontWeight={300}
        color="fg.body"
        _groupHover={{ color: "fg.default" }}
        letterSpacing="-0.01em"
        transition="color 0.25s ease"
      >
        {name}
      </Text>
      <HStack as="ul" m={0} p={0} spacing={4} flexWrap="wrap" aria-label={`${name} used in`}>
        {usedIn.map((place) => (
          <Box as="li" listStyleType="none" key={place}>
            <PlaceLink place={place} />
          </Box>
        ))}
      </HStack>
    </Flex>
    <Box
      position="absolute"
      bottom={0}
      left={0}
      h="1px"
      bg="accent"
      w="0%"
      _groupHover={{ w: "100%" }}
      transition={`width 0.4s ${MOTION.easeCss}`}
    />
  </Reveal>
);

const SkillList = ({ title, skills }) => (
  <Box flex={1}>
    <Label as="h3" mb={4}>
      {title}
    </Label>
    <Box as="ul" m={0} p={0} borderBottom="1px solid" borderColor="border.default">
      {skills.map((skill, i) => (
        <SkillRow key={skill.name} {...skill} delay={0.04 + i * 0.05} />
      ))}
    </Box>
  </Box>
);

const Skills = () => (
  <Section id="skills" labelledBy="skills-heading" bg="bg.alt">
    <SectionHeader index="04" label="Skills" id="skills-heading">
      Technologies I <Em>work with.</Em>
    </SectionHeader>
    <Text textStyle="small" mt={-8} mb={12} maxW="520px">
      No self-rated levels. Each one links to where I used it, so you can judge the work.
    </Text>
    <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 12, lg: 16 }}>
      <SkillList title="Frontend" skills={FRONTEND} />
      <SkillList title="Tools & backend" skills={TOOLS} />
    </Flex>
  </Section>
);

export default Skills;
