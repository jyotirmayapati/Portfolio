import { useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Text, HStack, VStack, LinkBox, LinkOverlay, Link, useColorModeValue } from "@chakra-ui/react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FEATURED, EARLIER } from "../data/projects";

const MotionBox = motion(Box);

const ease = [0.22, 1, 0.36, 1];

const PREVIEW_W = 260;
const PREVIEW_H = 166;

const Pill = ({ children, borderColor }) => (
  <Text
    as="li"
    listStyleType="none"
    fontFamily="'JetBrains Mono', monospace"
    fontSize="9px"
    letterSpacing="0.18em"
    textTransform="uppercase"
    color="fg.subtle"
    border="1px solid"
    borderColor={borderColor}
    px={3}
    py="5px"
  >
    {children}
  </Text>
);

// The cursor position lives in motion values, so following the mouse
// moves the preview without re-rendering the row.
const FeaturedRow = ({ project, number, delay, isInView, rowBorder, titleDefault, pillBorder }) => {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 350, damping: 32, mass: 0.4 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  // Centre the preview on the cursor, kept inside the row's width so it never causes sideways scrolling
  const follow = (e, instant) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(Math.max(e.clientX - rect.left - PREVIEW_W / 2, 0), rect.width - PREVIEW_W);
    const py = e.clientY - rect.top - PREVIEW_H / 2;
    x.set(px);
    y.set(py);
    if (instant) {
      springX.jump(px);
      springY.jump(py);
    }
  };

  const handleMouseMove = (e) => follow(e, false);

  const handleEnter = (e) => {
    // Start where the cursor is instead of sliding in from the last position
    follow(e, true);
    setHovered(true);
    if (!reduceMotion) videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
  };

  return (
    <MotionBox
      position="relative"
      zIndex={hovered ? 2 : 1}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease }}
    >
      <LinkBox
        as="article"
        borderTop="1px solid"
        borderColor={rowBorder}
        py={8}
        position="relative"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onMouseMove={handleMouseMove}
      >
        <Flex align="center" justify="space-between" gap={6}>
          <HStack spacing={{ base: 5, md: 10 }} align="center" flex={1} minW={0}>
            <Text
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11px"
              color="fg.subtle"
              letterSpacing="0.1em"
              flexShrink={0}
              aria-hidden="true"
            >
              {number}
            </Text>
            <VStack align="flex-start" spacing={1} minW={0}>
              <Text
                as="h3"
                fontFamily="'Playfair Display', serif"
                fontSize={{ base: "26px", md: "40px", lg: "52px" }}
                fontWeight="400"
                color={hovered ? "accent" : titleDefault}
                letterSpacing="-0.02em"
                lineHeight="1"
                transition="color 0.3s ease"
                noOfLines={1}
              >
                <LinkOverlay as={RouterLink} to={`/work/${project.slug}`}>
                  {project.title}
                </LinkOverlay>
              </Text>
              <Text
                fontFamily="'Inter', sans-serif"
                fontSize="13px"
                color="fg.subtle"
                fontWeight="300"
                display={{ base: "none", md: "block" }}
              >
                {project.tagline}
              </Text>
            </VStack>
          </HStack>

          <HStack spacing={3} flexShrink={0} display={{ base: "none", md: "flex" }}>
            <HStack as="ul" spacing={3} m={0} p={0} aria-label="Built with">
              {project.tech.map((t) => (
                <Pill key={t} borderColor={pillBorder}>
                  {t}
                </Pill>
              ))}
            </HStack>
            <Text
              fontFamily="'JetBrains Mono', monospace"
              fontSize="10px"
              color={hovered ? "accent" : "fg.subtle"}
              ml={3}
              transition="color 0.25s"
              aria-hidden="true"
            >
              Case study →
            </Text>
          </HStack>
        </Flex>

        {/* Floating preview: decorative, mouse only */}
        <MotionBox
          aria-hidden="true"
          position="absolute"
          top={0}
          left={0}
          pointerEvents="none"
          zIndex={10}
          w={`${PREVIEW_W}px`}
          h={`${PREVIEW_H}px`}
          overflow="hidden"
          boxShadow="0 24px 72px rgba(0,0,0,0.35)"
          display={{ base: "none", md: "block" }}
          style={{ x: springX, y: springY }}
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.92 }}
          transition={{ duration: 0.3, ease }}
        >
          {project.video && !reduceMotion ? (
            <video
              ref={videoRef}
              src={project.video}
              poster={project.image}
              muted
              loop
              playsInline
              preload="none"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <img src={project.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          )}
        </MotionBox>
      </LinkBox>
    </MotionBox>
  );
};

const ExternalLink = ({ href, children, label }) => (
  <Link
    href={href}
    isExternal
    aria-label={label}
    fontFamily="'JetBrains Mono', monospace"
    fontSize="10px"
    letterSpacing="0.12em"
    textTransform="uppercase"
    color="fg.subtle"
    _hover={{ color: "accent" }}
    transition="color 0.25s"
  >
    {children}
  </Link>
);

const EarlierWork = ({ isInView, rowBorder, titleDefault }) => (
  <MotionBox
    mt={{ base: 16, md: 24 }}
    initial={{ opacity: 0, y: 16 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.7, delay: 0.3, ease }}
  >
    <Text
      as="h3"
      fontFamily="'JetBrains Mono', monospace"
      fontSize="10px"
      letterSpacing="0.22em"
      textTransform="uppercase"
      color="fg.subtle"
      mb={4}
    >
      Earlier work
    </Text>
    <Box as="ul" m={0} p={0}>
      {EARLIER.map((p) => (
        <Flex
          as="li"
          key={p.title}
          listStyleType="none"
          borderTop="1px solid"
          borderColor={rowBorder}
          py={5}
          gap={{ base: 2, md: 8 }}
          direction={{ base: "column", md: "row" }}
          align={{ base: "flex-start", md: "center" }}
        >
          <Text fontFamily="'Inter', sans-serif" fontSize="17px" color={titleDefault} w={{ md: "200px" }} flexShrink={0}>
            {p.title}
          </Text>
          <Text fontFamily="'Inter', sans-serif" fontSize="13px" fontWeight="300" color="fg.subtle" flex={1}>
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
    <Box borderTop="1px solid" borderColor={rowBorder} />
  </MotionBox>
);

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const dividerLine = useColorModeValue("#e8e4de", "#161616");
  const rowBorder = useColorModeValue("#e2dfd9", "#1c1c1c");
  const headingPrimary = useColorModeValue("#0c0c0c", "#f5f5f5");
  const titleDefault = useColorModeValue("#0c0c0c", "#f0f0f0");
  const pillBorder = useColorModeValue("#d8d4ce", "#2a2a2a");

  return (
    <Box as="section" id="projects" aria-labelledby="projects-heading" py={{ base: 24, md: 36 }} px={{ base: 6, md: 10 }} ref={ref}>
      <Box maxW="1280px" mx="auto">
        <MotionBox
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          mb={16}
        >
          <HStack spacing={5} align="center" mb={10}>
            <Text
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11px"
              letterSpacing="0.25em"
              textTransform="uppercase"
              color="accent"
              flexShrink={0}
            >
              [ 02 / Work ]
            </Text>
            <Box flex={1} h="1px" bg={dividerLine} />
          </HStack>
          <Text
            as="h2"
            id="projects-heading"
            fontFamily="'Playfair Display', serif"
            fontSize={{ base: "34px", md: "50px" }}
            fontWeight="400"
            color={headingPrimary}
            lineHeight="1.18"
            letterSpacing="-0.01em"
          >
            Selected{" "}
            <Text as="span" fontStyle="italic" color="accent">
              projects.
            </Text>
          </Text>
        </MotionBox>

        <Box>
          {FEATURED.map((project, i) => (
            <FeaturedRow
              key={project.slug}
              project={project}
              number={String(i + 1).padStart(2, "0")}
              delay={0.08 + i * 0.08}
              isInView={isInView}
              rowBorder={rowBorder}
              titleDefault={titleDefault}
              pillBorder={pillBorder}
            />
          ))}
          <Box borderTop="1px solid" borderColor={rowBorder} />
        </Box>

        <EarlierWork isInView={isInView} rowBorder={rowBorder} titleDefault={titleDefault} />
      </Box>
    </Box>
  );
};

export default Projects;
