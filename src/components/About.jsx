import { Box, Flex, Text, VStack } from "@chakra-ui/react";
import { EDUCATION, LOCATION } from "../data/resume";
import ScrollRevealText from "./ScrollRevealText";
import { Em, Label, Reveal, Section, SectionHeader } from "./ui";

const SidebarBlock = ({ label, children, delay }) => (
  <Reveal delay={delay} y={20} w="100%" borderTop="1px solid" borderColor="border.default" pt={7}>
    <Label as="h3" mb={4}>
      {label}
    </Label>
    {children}
  </Reveal>
);

const About = () => (
  <Section id="about" labelledBy="about-heading">
    <SectionHeader index="01" label="About" id="about-heading">
      I build interfaces people <Em>love to use.</Em>
    </SectionHeader>

    <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 16, lg: 24 }} align="flex-start">
      <VStack align="flex-start" spacing={8} flex={1}>
        <ScrollRevealText
          fontFamily="body"
          fontSize={{ base: "22px", md: "28px" }}
          fontWeight={300}
          lineHeight={1.5}
          letterSpacing="-0.01em"
          color="fg.default"
          maxW="680px"
        >
          I'm a frontend developer who sits between design and engineering. I care about the details people feel but
          rarely notice: layout precision, the timing of a transition, and whether everything still works from a
          keyboard.
        </ScrollRevealText>

        <Reveal delay={0.1} maxW="520px">
          <Text textStyle="body">
            My day-to-day is production React and TypeScript in health-tech. I'm strongest in frontend architecture,
            data-layer design and auth flows, with working knowledge of backend services, Docker and CI/CD.
          </Text>
        </Reveal>
      </VStack>

      <VStack align="flex-start" spacing={7} w={{ base: "100%", lg: "320px" }} flexShrink={0}>
        <SidebarBlock label="Education" delay={0.1}>
          <Text fontSize="18px" color="fg.default">
            {EDUCATION.degree}
          </Text>
          <Text textStyle="small" mt={1}>
            {EDUCATION.school}, {EDUCATION.years}
          </Text>
        </SidebarBlock>

        <SidebarBlock label="Interests" delay={0.18}>
          <Box as="ul" m={0} p={0}>
            {["Traveling", "Photography", "Gaming", "Open Source"].map((item) => (
              <Text as="li" listStyleType="none" key={item} fontSize="15px" color="fg.muted" fontWeight={300} mb="10px">
                {item}
              </Text>
            ))}
          </Box>
        </SidebarBlock>

        <SidebarBlock label="Based in" delay={0.26}>
          <Text fontSize="18px" color="fg.default">
            {LOCATION}, India
          </Text>
        </SidebarBlock>
      </VStack>
    </Flex>
  </Section>
);

export default About;
