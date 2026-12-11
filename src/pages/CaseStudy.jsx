import { useRef, useState } from "react";
import { Link as RouterLink, useLocation, useParams } from "react-router-dom";
import { Box, Flex, Grid, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import Layout from "../components/Layout";
import NotFound from "./NotFound";
import CountUp from "../components/case/CountUp";
import FlowDiagram from "../components/case/FlowDiagram";
import SectionNav from "../components/case/SectionNav";
import { Eyebrow, Label, MotionBox, Reveal } from "../components/ui";
import { FEATURED, findProject } from "../data/projects";
import { useTransitionLink, vtName } from "../lib/viewTransition";
import { MOTION } from "../theme/Theme";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Container = (props) => <Box maxW="1280px" mx="auto" px={{ base: 6, md: 10 }} {...props} />;

// Anything that moves for more than five seconds needs a way to stop it (WCAG 2.2.2)
const PlayPause = ({ paused, onToggle, title }) => (
  <Box
    as="button"
    type="button"
    onClick={onToggle}
    aria-label={`${paused ? "Play" : "Pause"} ${title} video`}
    position="absolute"
    right={3}
    bottom={3}
    display="flex"
    alignItems="center"
    gap={2}
    minH="44px"
    px={4}
    bg="bg.canvas"
    color="fg.default"
    border="1px solid"
    borderColor="border.strong"
    fontFamily="mono"
    fontSize="11px"
    letterSpacing="0.2em"
    textTransform="uppercase"
    cursor="pointer"
    transition={`color ${MOTION.duration.fast}s ${MOTION.easeCss}, border-color ${MOTION.duration.fast}s ${MOTION.easeCss}`}
    _hover={{ color: "accent", borderColor: "accent" }}
    sx={{ touchAction: "manipulation" }}
  >
    <Box as="svg" viewBox="0 0 10 10" w="10px" h="10px" fill="currentColor" aria-hidden="true">
      {paused ? <path d="M2 1l7 4-7 4z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
    </Box>
    {paused ? "Play" : "Pause"}
  </Box>
);

const Media = ({ project }) => {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  // With reduced motion the video doesn't autoplay and shows the browser's own controls instead
  const [paused, setPaused] = useState(Boolean(reduceMotion));
  const showVideo = project.video && !videoFailed;
  const { w, h } = project.mediaSize ?? { w: 960, h: 612 };
  const image = project.imageSize ?? { w: 960, h: 612 };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <Box
      position="relative"
      border="1px solid"
      borderColor="border.default"
      overflow="hidden"
      bg="blackAlpha.300"
      maxW={project.mediaMaxW}
      mx="auto"
      sx={{ viewTransitionName: vtName("media", project.slug) }}
    >
      {showVideo ? (
        <video
          ref={videoRef}
          key={project.video}
          src={project.video}
          poster={project.poster}
          width={w}
          height={h}
          autoPlay={!reduceMotion}
          controls={reduceMotion}
          muted
          loop
          playsInline
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onError={() => setVideoFailed(true)}
          aria-label={`${project.title} in use`}
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      ) : (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          width={image.w}
          height={image.h}
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      )}
      {showVideo && !reduceMotion && <PlayPause paused={paused} onToggle={togglePlay} title={project.title} />}
    </Box>
  );
};

const ProseSection = ({ id, heading, body }) => (
  <Reveal as="section" id={id} aria-labelledby={`${id}-heading`} mt={{ base: 16, md: 28 }}>
    <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 5, lg: 16 }}>
      <Text as="h2" id={`${id}-heading`} textStyle="h3" color="fg.default" w={{ lg: "320px" }} flexShrink={0}>
        {heading}
      </Text>
      <VStack align="stretch" spacing={5} maxW="760px">
        {body.map((p) => (
          <Text key={p.slice(0, 40)} textStyle="body" fontSize="17px">
            {p}
          </Text>
        ))}
      </VStack>
    </Flex>
  </Reveal>
);

const MetaItem = ({ label, children }) => (
  <Box>
    <Label as="dt" mb={2}>
      {label}
    </Label>
    <Box as="dd" m={0} fontSize="15px" color="fg.default" lineHeight={1.6}>
      {children}
    </Box>
  </Box>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  const articleRef = useRef(null);
  // Arrived through a page transition: render the morphing title and media in place
  const arrivedByTransition = Boolean(useLocation().state?.vt);
  const index = FEATURED.indexOf(project);
  const next = FEATURED[(index + 1) % FEATURED.length];
  const backToWork = useTransitionLink("/#projects");
  const toNext = useTransitionLink(`/work/${next?.slug}`);

  if (!project) return <NotFound />;

  const enter = (delay) =>
    arrivedByTransition
      ? { initial: false }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: MOTION.ease } };

  // Every long-form block gets an id, so the contents bar can link to it
  const blocks = [
    ...project.sections.map((s) => ({ ...s, id: slugify(s.heading), type: "prose" })),
    ...(project.flow ? [{ id: "walkthrough", heading: project.flow.heading, label: "Walkthrough", type: "flow" }] : []),
    { id: "highlights", heading: "Engineering highlights", label: "Highlights", type: "highlights" },
    ...(project.closing ? [{ ...project.closing, id: slugify(project.closing.heading), type: "prose" }] : []),
  ];
  const contents = blocks.map((b) => ({ id: b.id, label: b.label ?? b.heading.replace(/^The (\w)/, (_, c) => c.toUpperCase()) }));

  return (
    <Layout>
      <Box as="article" ref={articleRef} pb={{ base: 20, md: 32 }}>
        <Container pt={{ base: "120px", md: "150px" }}>
          <MotionBox {...enter(0)}>
            <Text
              as={RouterLink}
              to="/#projects"
              onClick={backToWork}
              display="inline-flex"
              alignItems="center"
              minH="44px"
              textStyle="label"
              letterSpacing="0.18em"
              _hover={{ color: "accent" }}
              transition="color 0.25s"
              mb={8}
            >
              ← All work
            </Text>
            <Eyebrow mb={6}>[ Case study · {project.year} ]</Eyebrow>
          </MotionBox>
          <MotionBox {...enter(0.04)}>
            <Text
              as="h1"
              textStyle="h1"
              color="fg.default"
              mb={8}
              display="inline-block"
              sx={{ viewTransitionName: vtName("title", project.slug) }}
            >
              {project.title}
            </Text>
          </MotionBox>
          <MotionBox {...enter(0.08)}>
            <Text textStyle="lead" maxW="820px">
              {project.summary}
            </Text>
          </MotionBox>

          <MotionBox {...enter(0.14)} mt={14}>
            <Grid as="dl" templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={{ base: 6, md: 10 }} borderTop="1px solid" borderColor="border.default" pt={6}>
              <MetaItem label="Role">{project.role}</MetaItem>
              <MetaItem label="Year">{project.year}</MetaItem>
              <MetaItem label="Stack">{project.stack.join(", ")}</MetaItem>
              <MetaItem label="Links">
                <VStack align="flex-start" spacing={1}>
                  {project.links.map((l) => (
                    <Link key={l.href} href={l.href} isExternal color="accent" _hover={{ textDecoration: "underline" }}>
                      {l.label} ↗
                    </Link>
                  ))}
                  {project.badge && <Text color="fg.subtle">{project.badge}</Text>}
                </VStack>
              </MetaItem>
            </Grid>
          </MotionBox>

          <Box mt={{ base: 12, md: 16 }}>
            <Media project={project} />
          </Box>

          <Grid
            as="ul"
            listStyleType="none"
            m={0}
            p={0}
            mt={{ base: 14, md: 20 }}
            mb={{ base: 12, md: 16 }}
            templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
            gap={{ base: 8, md: 10 }}
          >
            {project.stats.map((s) => (
              <Box as="li" key={s.label} borderTop="1px solid" borderColor="border.default" pt={5}>
                <Text fontFamily="heading" fontSize={{ base: "36px", md: "48px" }} lineHeight="1" color="accent" mb={3}>
                  <CountUp value={s.value} />
                </Text>
                <Label letterSpacing="0.12em" lineHeight="1.7">
                  {s.label}
                </Label>
              </Box>
            ))}
          </Grid>
        </Container>

        <SectionNav sections={contents} articleRef={articleRef} />

        <Container>
          {blocks.map((b) => {
            if (b.type === "prose") return <ProseSection key={b.id} {...b} />;
            if (b.type === "flow") return <FlowDiagram key={b.id} id={b.id} flow={project.flow} slug={project.slug} />;
            return (
              <Box as="section" key={b.id} id={b.id} mt={{ base: 16, md: 28 }} aria-labelledby="highlights-heading">
                <HStack spacing={5} align="center" mb={{ base: 8, md: 12 }}>
                  <Eyebrow as="h2" id="highlights-heading" flexShrink={0}>
                    Engineering highlights
                  </Eyebrow>
                  <Box flex={1} h="1px" bg="border.default" />
                </HStack>
                <Grid as="ol" listStyleType="none" m={0} p={0} templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} columnGap={16} rowGap={{ base: 10, md: 14 }}>
                  {project.highlights.map((h, i) => (
                    <Reveal as="li" key={h.title} delay={(i % 2) * 0.08}>
                      <Text fontFamily="mono" fontSize="12px" color="accent" mb={3} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </Text>
                      <Text as="h3" fontSize="19px" fontWeight={500} color="fg.default" mb={3}>
                        {h.title}
                      </Text>
                      <Text textStyle="body" fontSize="15px" lineHeight={1.8}>
                        {h.body}
                      </Text>
                    </Reveal>
                  ))}
                </Grid>
              </Box>
            );
          })}

          {next && next !== project && (
            <Box mt={{ base: 20, md: 32 }} borderTop="1px solid" borderColor="border.default" pt={10}>
              <Label mb={4}>Next case study</Label>
              <Text
                as={RouterLink}
                to={`/work/${next.slug}`}
                onClick={toNext}
                display="inline-block"
                fontFamily="heading"
                fontSize={{ base: "40px", md: "64px" }}
                fontWeight={400}
                lineHeight="1.05"
                letterSpacing="-0.02em"
                color="fg.default"
                _hover={{ color: "accent" }}
                transition="color 0.3s"
              >
                <Box as="span" display="inline-block" sx={{ viewTransitionName: vtName("title", next.slug) }}>
                  {next.title}
                </Box>{" "}
                →
              </Text>
            </Box>
          )}
        </Container>
      </Box>
    </Layout>
  );
};

export default CaseStudy;
