import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Grid, HStack, Text } from "@chakra-ui/react";
import Layout from "../components/Layout";
import { Button, Eyebrow, Rich } from "../components/ui";
import { EDUCATION, LOCATION, PROFESSIONAL, ROLE, SKILL_GROUPS, SOLO_PROJECTS, SUMMARY } from "../data/resume";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, SOCIALS } from "../lib/site";

// The resume as a web page. It is also the PDF: the print stylesheet in index.css turns
// this page into a clean black-on-white document, so "Save as PDF" in the print dialog
// always matches what's on the site. Nothing here animates in, so printing never catches
// a half-revealed page.

const Heading = ({ id, children }) => (
  <HStack spacing={5} align="center" mb={6}>
    <Eyebrow as="h2" id={id} flexShrink={0} className="resume-accent">
      {children}
    </Eyebrow>
    <Box flex={1} h="1px" bg="border.default" className="resume-rule" />
  </HStack>
);

const Block = ({ id, title, children }) => (
  <Box as="section" aria-labelledby={id} mt={{ base: 12, md: 16 }} className="resume-section">
    <Heading id={id}>{title}</Heading>
    {children}
  </Box>
);

const EntryLink = ({ to, href, children }) => {
  const props = to ? { as: RouterLink, to } : { as: "a", href, target: "_blank", rel: "noopener noreferrer" };
  return (
    <Text {...props} fontSize="14px" color="accent" whiteSpace="nowrap" _hover={{ textDecoration: "underline" }} className="resume-accent">
      {children} ↗
    </Text>
  );
};

const Entry = ({ entry }) => (
  <Box as="article" mb={{ base: 8, md: 10 }} className="resume-entry">
    <Flex justify="space-between" align="baseline" gap={4} wrap="wrap" className="resume-entry-head">
      <Text as="h3" fontSize={{ base: "18px", md: "20px" }} fontWeight={500} color="fg.default" lineHeight={1.3}>
        {entry.title}
      </Text>
      <HStack spacing={4}>
        {entry.note && <Text textStyle="small">{entry.note}</Text>}
        {entry.live && <EntryLink href={entry.live}>Live site</EntryLink>}
        {entry.caseStudy && <EntryLink to={entry.caseStudy}>Case study</EntryLink>}
      </HStack>
    </Flex>
    <Text fontSize="14px" fontStyle="italic" color="fg.subtle" mt={1} mb={4}>
      {entry.stack.join(", ")}
    </Text>
    <Box as="ul" m={0} pl={5}>
      {entry.bullets.map((bullet) => (
        <Text as="li" key={bullet.slice(0, 40)} textStyle="body" fontSize="16px" lineHeight={1.7} mb={2} sx={{ "::marker": { color: "var(--chakra-colors-fg-subtle)" } }}>
          <Rich>{bullet}</Rich>
        </Text>
      ))}
    </Box>
  </Box>
);

const Resume = () => (
  <Layout>
    <Box as="article" className="resume" maxW="1280px" mx="auto" px={{ base: 6, md: 10 }} pt={{ base: "120px", md: "150px" }} pb={{ base: 20, md: 28 }}>
      <Box maxW="880px">
        <Flex justify="space-between" align="flex-start" gap={6} wrap="wrap">
          <Box>
            <Eyebrow mb={6} className="no-print">
              [ Resume ]
            </Eyebrow>
            <Text as="h1" fontFamily="heading" fontSize={{ base: "44px", md: "64px" }} fontWeight={400} lineHeight={1} letterSpacing="-0.02em" color="fg.default" mb={4}>
              {SITE_NAME}
            </Text>
            <Text fontSize={{ base: "17px", md: "20px" }} color="accent" className="resume-accent">
              {ROLE}
            </Text>
          </Box>
          <Button variant="outline" onClick={() => window.print()} className="no-print" mt={{ md: 10 }}>
            Print or save as PDF
          </Button>
        </Flex>

        <Flex as="ul" listStyleType="none" m={0} p={0} mt={6} columnGap={5} rowGap={1} wrap="wrap" fontSize="15px" color="fg.muted" className="resume-contact">
          <li>
            <Text as="a" href={`mailto:${CONTACT_EMAIL}`} display="inline-flex" alignItems="center" minH="44px" _hover={{ color: "accent" }}>
              {CONTACT_EMAIL}
            </Text>
          </li>
          <Flex as="li" align="center" minH="44px">
            {LOCATION}
          </Flex>
          {/* On paper a link can't be clicked, so the printed copy spells the address out */}
          <li className="print-only">{SITE_URL.replace("https://", "")}</li>
          {SOCIALS.slice(0, 2).map((s) => (
            <li key={s.label}>
              <Text as="a" href={s.href} target="_blank" rel="noopener noreferrer" display="inline-flex" alignItems="center" minH="44px" _hover={{ color: "accent" }}>
                <span className="no-print">{s.label} ↗</span>
                <span className="print-only">{s.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
              </Text>
            </li>
          ))}
        </Flex>

        <Block id="resume-summary" title="Summary">
          <Text textStyle="body" fontSize="17px" lineHeight={1.75}>
            {SUMMARY}
          </Text>
        </Block>

        <Block id="resume-work" title="Professional work · Health-tech">
          {PROFESSIONAL.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </Block>

        <Block id="resume-projects" title="Solo-built projects">
          {SOLO_PROJECTS.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </Block>

        <Block id="resume-skills" title="Skills">
          <Grid as="dl" m={0} templateColumns={{ base: "1fr", md: "180px 1fr" }} columnGap={8} rowGap={{ base: 1, md: 3 }} className="resume-skills">
            {SKILL_GROUPS.map((group) => (
              <Box key={group.label} display="contents">
                <Text as="dt" fontSize="16px" fontWeight={500} color="fg.default" mt={{ base: 3, md: 0 }}>
                  {group.label}
                </Text>
                <Text as="dd" m={0} textStyle="body" fontSize="16px" lineHeight={1.7}>
                  {group.items}
                </Text>
              </Box>
            ))}
          </Grid>
        </Block>

        <Block id="resume-education" title="Education">
          <Flex justify="space-between" align="baseline" gap={4} wrap="wrap">
            <Text fontSize="16px" color="fg.muted">
              <Text as="strong" fontWeight={500} color="fg.default">
                {EDUCATION.degree}
              </Text>
              , {EDUCATION.school}
            </Text>
            <Text textStyle="small">{EDUCATION.years}</Text>
          </Flex>
        </Block>
      </Box>
    </Box>
  </Layout>
);

export default Resume;
