import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Flex, Grid, HStack, Link, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { motion, useReducedMotion } from "framer-motion";
import Layout from "../components/Layout";
import NotFound from "./NotFound";
import { FEATURED, findProject } from "../data/projects";

const MotionBox = motion(Box);
const ease = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const Label = ({ children, ...props }) => (
  <Text
    fontFamily="'JetBrains Mono', monospace"
    fontSize="10px"
    letterSpacing="0.22em"
    textTransform="uppercase"
    color="fg.subtle"
    {...props}
  >
    {children}
  </Text>
);

const Media = ({ project, borderColor }) => {
  const reduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = project.video && !videoFailed;

  return (
    <Box border="1px solid" borderColor={borderColor} overflow="hidden" bg="blackAlpha.300" maxW={project.mediaMaxW} mx="auto">
      {showVideo ? (
        <video
          key={project.video}
          src={project.video}
          poster={project.poster}
          autoPlay={!reduceMotion}
          controls={reduceMotion}
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
          aria-label={`${project.title} in use`}
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      ) : (
        <img src={project.image} alt={`${project.title} screenshot`} style={{ display: "block", width: "100%" }} />
      )}
    </Box>
  );
};

const ProseSection = ({ heading, body, headingColor }) => (
  <Flex as="section" direction={{ base: "column", lg: "row" }} gap={{ base: 5, lg: 16 }} mt={{ base: 16, md: 24 }}>
    <Text
      as="h2"
      fontFamily="'Playfair Display', serif"
      fontSize={{ base: "28px", md: "34px" }}
      fontWeight="400"
      color={headingColor}
      w={{ lg: "320px" }}
      flexShrink={0}
      lineHeight="1.2"
    >
      {heading}
    </Text>
    <VStack align="stretch" spacing={5} maxW="760px">
      {body.map((p) => (
        <Text key={p.slice(0, 40)} fontSize="17px" fontWeight="300" lineHeight="1.85" color="fg.muted">
          {p}
        </Text>
      ))}
    </VStack>
  </Flex>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const project = findProject(slug);

  const border = useColorModeValue("#e2dfd9", "#1c1c1c");
  const heading = useColorModeValue("#0c0c0c", "#f5f5f5");

  useEffect(() => {
    if (project) document.title = `${project.title} — Case study — Jyotirmaya Pati`;
    return () => {
      document.title = "Jyotirmaya Pati — Frontend & Full-Stack Developer";
    };
  }, [project]);

  if (!project) return <NotFound />;

  const index = FEATURED.indexOf(project);
  const next = FEATURED[(index + 1) % FEATURED.length];

  return (
    <Layout>
      <Box as="article" maxW="1280px" mx="auto" px={{ base: 6, md: 10 }} pt={{ base: "130px", md: "170px" }} pb={{ base: 20, md: 32 }}>
        {/* Header */}
        <MotionBox {...fadeUp(0)}>
          <Text
            as={RouterLink}
            to="/#projects"
            display="inline-block"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10px"
            letterSpacing="0.18em"
            textTransform="uppercase"
            color="fg.subtle"
            _hover={{ color: "accent" }}
            transition="color 0.25s"
            mb={12}
          >
            ← All work
          </Text>
          <Text fontFamily="'JetBrains Mono', monospace" fontSize="11px" letterSpacing="0.25em" textTransform="uppercase" color="accent" mb={6}>
            [ Case study · {project.year} ]
          </Text>
          <Text
            as="h1"
            fontFamily="'Playfair Display', serif"
            fontSize={{ base: "48px", md: "80px", lg: "104px" }}
            fontWeight="400"
            lineHeight="1"
            letterSpacing="-0.03em"
            color={heading}
            mb={8}
          >
            {project.title}
          </Text>
          <Text fontFamily="'Inter', sans-serif" fontSize={{ base: "17px", md: "20px" }} fontWeight="300" lineHeight="1.7" color="fg.muted" maxW="820px">
            {project.summary}
          </Text>
        </MotionBox>

        {/* Meta */}
        <MotionBox {...fadeUp(0.12)} mt={14}>
          <Grid
            as="dl"
            templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
            gap={{ base: 6, md: 10 }}
            borderTop="1px solid"
            borderColor={border}
            pt={6}
          >
            <Box>
              <Label as="dt" mb={2}>Role</Label>
              <Text as="dd" m={0} fontSize="15px" color={heading}>{project.role}</Text>
            </Box>
            <Box>
              <Label as="dt" mb={2}>Year</Label>
              <Text as="dd" m={0} fontSize="15px" color={heading}>{project.year}</Text>
            </Box>
            <Box>
              <Label as="dt" mb={2}>Stack</Label>
              <Text as="dd" m={0} fontSize="15px" color={heading} lineHeight="1.6">{project.stack.join(", ")}</Text>
            </Box>
            <Box>
              <Label as="dt" mb={2}>Links</Label>
              <VStack as="dd" m={0} align="flex-start" spacing={1}>
                {project.links.map((l) => (
                  <Link key={l.href} href={l.href} isExternal fontSize="15px" color="accent" _hover={{ textDecoration: "underline" }}>
                    {l.label} ↗
                  </Link>
                ))}
                {project.badge && <Text fontSize="15px" color="fg.subtle">{project.badge}</Text>}
              </VStack>
            </Box>
          </Grid>
        </MotionBox>

        {/* Media */}
        <MotionBox {...fadeUp(0.22)} mt={{ base: 12, md: 16 }}>
          <Media project={project} borderColor={border} />
        </MotionBox>

        {/* Stats */}
        <Grid
          as="ul"
          listStyleType="none"
          m={0}
          p={0}
          mt={{ base: 14, md: 20 }}
          templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
          gap={{ base: 8, md: 10 }}
        >
          {project.stats.map((s) => (
            <Box as="li" key={s.label} borderTop="1px solid" borderColor={border} pt={5}>
              <Text fontFamily="'Playfair Display', serif" fontSize={{ base: "36px", md: "48px" }} lineHeight="1" color="accent" mb={3}>
                {s.value}
              </Text>
              <Label letterSpacing="0.14em" lineHeight="1.7">{s.label}</Label>
            </Box>
          ))}
        </Grid>

        {/* Narrative sections */}
        {project.sections.map((section) => (
          <ProseSection key={section.heading} {...section} headingColor={heading} />
        ))}

        {/* Highlights */}
        <Box as="section" mt={{ base: 16, md: 28 }} aria-labelledby="highlights-heading">
          <HStack spacing={5} align="center" mb={{ base: 8, md: 12 }}>
            <Text
              as="h2"
              id="highlights-heading"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11px"
              letterSpacing="0.25em"
              textTransform="uppercase"
              color="accent"
              flexShrink={0}
            >
              Engineering highlights
            </Text>
            <Box flex={1} h="1px" bg={border} />
          </HStack>
          <Grid as="ol" listStyleType="none" m={0} p={0} templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} columnGap={16} rowGap={{ base: 10, md: 14 }}>
            {project.highlights.map((h, i) => (
              <Box as="li" key={h.title}>
                <Text fontFamily="'JetBrains Mono', monospace" fontSize="11px" color="accent" mb={3} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Text as="h3" fontFamily="'Inter', sans-serif" fontSize="19px" fontWeight="500" color={heading} mb={3}>
                  {h.title}
                </Text>
                <Text fontSize="15px" fontWeight="300" lineHeight="1.8" color="fg.muted">
                  {h.body}
                </Text>
              </Box>
            ))}
          </Grid>
        </Box>

        {project.closing && <ProseSection {...project.closing} headingColor={heading} />}

        {/* Next */}
        {next !== project && (
          <Box mt={{ base: 20, md: 32 }} borderTop="1px solid" borderColor={border} pt={10}>
            <Label mb={4}>Next case study</Label>
            <Text
              as={RouterLink}
              to={`/work/${next.slug}`}
              display="inline-block"
              fontFamily="'Playfair Display', serif"
              fontSize={{ base: "40px", md: "64px" }}
              fontWeight="400"
              lineHeight="1.05"
              letterSpacing="-0.02em"
              color={heading}
              _hover={{ color: "accent" }}
              transition="color 0.3s"
            >
              {next.title} →
            </Text>
          </Box>
        )}
      </Box>
    </Layout>
  );
};

export default CaseStudy;
