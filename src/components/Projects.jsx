import { useRef, useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Flex, HStack, Link, LinkBox, LinkOverlay, Text, VStack } from "@chakra-ui/react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FEATURED, EARLIER } from "../data/projects";
import { MOTION } from "../theme/Theme";
import { useTransitionLink, vtName } from "../lib/viewTransition";
import { Em, Label, MotionBox, Pill, Reveal, Section, SectionHeader } from "./ui";

// The preview keeps the recording's own shape, so nothing is cropped
const PREVIEW_W = 280;
// How far the docked preview leans towards the cursor, in px
const DRIFT_X = 14;
const DRIFT_Y = 10;
const previewHeight = (project) => {
  const { w, h } = project.mediaSize ?? { w: 960, h: 612 };
  return Math.round((PREVIEW_W * h) / w);
};

// Phones, and tablets without a mouse, can't hover: they get an inline image instead
const TOUCH = "@media (hover: none), (max-width: 47.99em)";

// The preview is docked over the row's tech pills (which fade out while it shows), so it
// never covers a title, a tagline or the section heading. It leans a little towards the
// cursor; that offset lives in motion values, so moving the mouse doesn't re-render the row.
const FeaturedRow = ({ project, number, delay, skipReveal }) => {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const openCaseStudy = useTransitionLink(`/work/${project.slug}`);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 350, damping: 32, mass: 0.4 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const previewH = previewHeight(project);

  // Cursor position across the row, as -1..1 from its centre, scaled to a few pixels
  const follow = (e, instant) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * DRIFT_X;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * DRIFT_Y;
    x.set(px);
    y.set(py);
    if (instant) {
      springX.jump(px);
      springY.jump(py);
    }
  };

  const handleEnter = (e) => {
    if (e.pointerType === "touch") return;
    // Start from the cursor's side instead of sliding in from the last position
    follow(e, true);
    setHovered(true);
    const video = videoRef.current;
    if (video && !reduceMotion) {
      if (project.previewStart && video.currentTime < project.previewStart) video.currentTime = project.previewStart;
      video.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
  };

  return (
    <Reveal as="li" listStyleType="none" position="relative" zIndex={hovered ? 2 : 1} delay={delay} y={20} skip={skipReveal}>
      <LinkBox
        as="article"
        data-group
        borderTop="1px solid"
        borderColor="border.default"
        py={{ base: 7, md: 8 }}
        position="relative"
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        onPointerMove={(e) => hovered && follow(e, false)}
      >
        <Flex align={{ base: "flex-start", md: "center" }} justify="space-between" gap={{ base: 5, md: 6 }} direction={{ base: "column", md: "row" }}>
          <HStack spacing={{ base: 4, md: 10 }} align="baseline" flex={1} minW={0}>
            <Text fontFamily="mono" fontSize="12px" color="fg.subtle" letterSpacing="0.1em" flexShrink={0} aria-hidden="true">
              {number}
            </Text>
            <VStack align="flex-start" spacing={2} minW={0}>
              <Text
                as="h3"
                fontFamily="heading"
                fontSize={{ base: "34px", md: "40px", lg: "52px" }}
                fontWeight={400}
                color={hovered ? "accent" : "fg.default"}
                letterSpacing="-0.02em"
                lineHeight="1.05"
                transition="color 0.3s ease"
                sx={{ viewTransitionName: vtName("title", project.slug) }}
              >
                <LinkOverlay as={RouterLink} to={`/work/${project.slug}`} onClick={openCaseStudy}>
                  {project.title}
                </LinkOverlay>
              </Text>
              <Text fontSize="14px" color="fg.subtle" fontWeight={300} lineHeight={1.6} maxW="560px">
                {project.tagline}
              </Text>
            </VStack>
          </HStack>

          <Flex gap={3} flexShrink={0} align="center" wrap="wrap" pl={{ base: 9, md: 0 }}>
            <Box position="relative">
              <HStack
                as="ul"
                spacing={2}
                m={0}
                p={0}
                aria-label="Built with"
                flexWrap="wrap"
                rowGap={2}
                transition="opacity 0.25s ease"
                // The pills make way for the preview, except where the preview isn't shown
                sx={{ opacity: hovered ? 0 : 1, [TOUCH]: { opacity: 1 } }}
              >
                {project.tech.map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </HStack>
              {/* Docked preview: decorative, mouse only */}
              <MotionBox
                aria-hidden="true"
                position="absolute"
                top="50%"
                right={0}
                mt={`${-previewH / 2}px`}
                pointerEvents="none"
                zIndex={10}
                w={`${PREVIEW_W}px`}
                h={`${previewH}px`}
                transformOrigin="100% 50%"
                overflow="hidden"
                boxShadow="0 24px 72px rgba(0,0,0,0.35)"
                sx={{
                  [TOUCH]: { display: "none" },
                  // Only the visible preview takes part in the page transition
                  viewTransitionName: hovered ? vtName("media", project.slug) : "none",
                }}
                style={{ x: springX, y: springY }}
                initial={false}
                animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.92 }}
                transition={{ duration: 0.3, ease: MOTION.ease }}
              >
                {project.video && !reduceMotion ? (
                  <video
                    ref={videoRef}
                    src={project.video}
                    poster={project.previewPoster ?? project.poster ?? project.image}
                    muted
                    // Loop back to the interesting part rather than the very start
                    loop={!project.previewStart}
                    onEnded={(e) => {
                      e.currentTarget.currentTime = project.previewStart ?? 0;
                      e.currentTarget.play().catch(() => {});
                    }}
                    playsInline
                    preload="none"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <img src={project.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                )}
              </MotionBox>
            </Box>
            <Text fontFamily="mono" fontSize="12px" color={hovered ? "accent" : "fg.subtle"} ml={{ md: 3 }} transition="color 0.25s" aria-hidden="true">
              Case study →
            </Text>
          </Flex>
        </Flex>

        {/* Inline image for touch screens */}
        <Box
          display="none"
          sx={{ [TOUCH]: { display: "block" }, viewTransitionName: vtName("media", project.slug) }}
          mt={6}
          ml={{ base: 0, md: 14 }}
          border="1px solid"
          borderColor="border.default"
          overflow="hidden"
          aria-hidden="true"
        >
          <img
            src={project.image}
            alt=""
            width={960}
            height={612}
            loading="lazy"
            decoding="async"
            style={{ display: "block", width: "100%", height: "auto", aspectRatio: "960 / 612", objectFit: "cover" }}
          />
        </Box>

      </LinkBox>
    </Reveal>
  );
};

const ExternalLink = ({ href, children, label }) => (
  <Link
    href={href}
    isExternal
    aria-label={label}
    textStyle="label"
    letterSpacing="0.12em"
    _hover={{ color: "accent" }}
    transition="color 0.25s"
    py={3}
  >
    {children}
  </Link>
);

const EarlierWork = () => (
  <Reveal mt={{ base: 16, md: 24 }} y={16} delay={0.2}>
    <Label as="h3" id="earlier-work" mb={4} scrollMarginTop="100px">
      Earlier work
    </Label>
    <Box as="ul" m={0} p={0} borderBottom="1px solid" borderColor="border.default">
      {EARLIER.map((p) => (
        <Flex
          as="li"
          key={p.title}
          listStyleType="none"
          borderTop="1px solid"
          borderColor="border.default"
          py={4}
          gap={{ base: 1, md: 8 }}
          direction={{ base: "column", md: "row" }}
          align={{ base: "flex-start", md: "center" }}
        >
          <Text fontSize="17px" color="fg.default" w={{ md: "200px" }} flexShrink={0}>
            {p.title}
          </Text>
          <Text fontSize="14px" fontWeight={300} color="fg.subtle" flex={1}>
            {p.tagline}
          </Text>
          <HStack spacing={6} flexShrink={0}>
            <ExternalLink href={p.link} label={`${p.title} live site`}>
              Live ↗
            </ExternalLink>
            <ExternalLink href={p.github} label={`${p.title} source code`}>
              Code ↗
            </ExternalLink>
          </HStack>
        </Flex>
      ))}
    </Box>
  </Reveal>
);

const Projects = () => {
  // Arriving from a case study through a page transition: show rows immediately
  // so the morphing title has somewhere visible to land
  const skipReveal = Boolean(useLocation().state?.vt);

  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHeader index="03" label="Work" id="projects-heading" skipReveal={skipReveal}>
        Selected <Em>projects.</Em>
      </SectionHeader>

      <Box as="ul" m={0} p={0} borderBottom="1px solid" borderColor="border.default">
        {FEATURED.map((project, i) => (
          <FeaturedRow
            key={project.slug}
            project={project}
            number={String(i + 1).padStart(2, "0")}
            delay={0.08 + i * 0.08}
            skipReveal={skipReveal}
          />
        ))}
      </Box>

      <EarlierWork />
    </Section>
  );
};

export default Projects;
