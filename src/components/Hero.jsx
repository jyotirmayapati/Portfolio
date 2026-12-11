import { Box, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PORTRAIT } from "../lib/meta";
import { MOTION } from "../theme/Theme";
import { Button, Eyebrow, MotionBox, VisuallyHidden } from "./ui";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: MOTION.ease },
});

// One line of the name. Each letter rises out of a clipped line, one after another.
// Screen readers get the plain name from the h1's hidden text instead.
const LetterLine = ({ text, delay, ...textProps }) => (
  // textStyle on the clipping box too, so its em-based padding is sized to the 96px name
  // and leaves room for the descenders of "J" and "y"
  <Box as="span" display="block" textStyle="display" overflow="hidden" pb="0.25em" mb="-0.25em" aria-hidden="true">
    <Text as="span" display="block" textStyle="display" whiteSpace="nowrap" {...textProps}>
      {[...text].map((ch, i) => (
        <m.span
          key={i}
          style={{ display: "inline-block" }}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, delay: delay + i * 0.035, ease: MOTION.ease }}
        >
          {ch}
        </m.span>
      ))}
    </Text>
  </Box>
);

const scrollToSection = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  window.history.replaceState(null, "", `#${id}`);
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  // Photo drifts slower than the page, its outline frame a little faster
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 800], [0, reduceMotion ? 0 : 70]);
  const frameY = useTransform(scrollY, [0, 800], [0, reduceMotion ? 0 : -30]);

  return (
    <Box id="home" minH="100svh" pt="64px" position="relative" overflow="hidden">
      {/* Subtle grid */}
      <Box
        position="absolute"
        inset={0}
        backgroundImage="linear-gradient(var(--chakra-colors-grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--chakra-colors-grid-line) 1px, transparent 1px)"
        backgroundSize="72px 72px"
        pointerEvents="none"
      />

      <Flex
        maxW="1280px"
        mx="auto"
        px={{ base: 6, md: 10 }}
        minH="calc(100svh - 64px)"
        align={{ base: "flex-start", lg: "center" }}
        justify="space-between"
        direction={{ base: "column", lg: "row" }}
        gap={{ base: 14, lg: 0 }}
        pt={{ base: 14, lg: 0 }}
        pb={{ base: 20, lg: 0 }}
        position="relative"
      >
        <VStack align="flex-start" spacing={0} flex={1} maxW="560px">
          <MotionBox {...fadeUp(0)} mb={8}>
            <Eyebrow letterSpacing="0.28em">[ Frontend Developer ]</Eyebrow>
          </MotionBox>

          <Box as="h1" mb={8} fontWeight={400}>
            <VisuallyHidden>Jyotirmaya Pati</VisuallyHidden>
            <LetterLine text="Jyotirmaya" delay={0.1} color="fg.default" />
            <LetterLine text="Pati." delay={0.45} color="accent" fontStyle="italic" />
          </Box>

          <MotionBox {...fadeUp(0.6)} w="52px" h="1px" bg="border.strong" mb={8} />

          <MotionBox {...fadeUp(0.68)} mb={10} maxW="420px">
            <Text textStyle="body">
              I design and ship production React and TypeScript systems: a config-driven dashboard platform, a WebGL
              product configurator, and an AI agent whose safety rules live in code.
            </Text>
          </MotionBox>

          <MotionBox {...fadeUp(0.76)}>
            <HStack spacing={8} align="center">
              <Button as="a" href="#projects" variant="outline" onClick={scrollToSection("projects")}>
                View work
              </Button>
              <Button as="a" href="#contact" variant="ghost" onClick={scrollToSection("contact")}>
                Get in touch →
              </Button>
            </HStack>
          </MotionBox>
        </VStack>

        {/* Photo */}
        <MotionBox
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.2, ease: MOTION.ease }}
          position="relative"
          flexShrink={0}
          alignSelf={{ base: "center", lg: "auto" }}
        >
          <Box position="relative" w={{ base: "240px", md: "310px", lg: "370px" }} aspectRatio="370 / 470">
            <MotionBox
              position="absolute"
              top="18px"
              right="-18px"
              w="100%"
              h="100%"
              border="1px solid"
              borderColor="border.strong"
              zIndex={0}
              style={{ y: frameY }}
            />
            <MotionBox position="relative" zIndex={1} w="100%" h="100%" overflow="hidden" style={{ y: photoY }}>
              <Box
                as="img"
                src={PORTRAIT.src}
                srcSet={PORTRAIT.srcSet}
                sizes={PORTRAIT.sizes}
                alt="Jyotirmaya Pati"
                width={714}
                height={907}
                fetchpriority="high"
                decoding="async"
                w="100%"
                h="100%"
                objectFit="cover"
                filter="grayscale(15%) contrast(1.06)"
                display="block"
              />
              <Box
                position="absolute"
                inset={0}
                bgGradient="linear(to-t, blackAlpha.400 0%, transparent 55%)"
                _light={{ bgGradient: "linear(to-t, whiteAlpha.200 0%, transparent 55%)" }}
              />
            </MotionBox>
          </Box>
        </MotionBox>
      </Flex>

      {/* Scroll indicator */}
      <MotionBox
        position="absolute"
        bottom={8}
        left="50%"
        transform="translateX(-50%)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        display={{ base: "none", md: "flex" }}
        flexDirection="column"
        alignItems="center"
        gap={2}
        aria-hidden="true"
      >
        <Text textStyle="label" letterSpacing="0.3em">
          Scroll
        </Text>
        {!reduceMotion && (
          <m.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
            <Box w="1px" h="44px" bgGradient="linear(to-b, fg.subtle, transparent)" />
          </m.div>
        )}
      </MotionBox>
    </Box>
  );
};

export default Hero;
