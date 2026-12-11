import { Box, Flex, Grid, HStack, Text, VStack } from "@chakra-ui/react";
import { m, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useActiveSection } from "../../lib/hooks";
import { MOTION } from "../../theme/Theme";
import { Label, Reveal } from "../ui";

const KIND = {
  input: { tag: "Member", solid: false },
  output: { tag: "Member", solid: false },
  code: { tag: "Code", solid: false },
  model: { tag: "Model", solid: true },
};

const stepId = (slug, i) => `${slug}-step-${i + 1}`;

// Square node: outlined for code, filled for a model call, round for the member
const Node = ({ kind, isActive, size = 14 }) => {
  const round = kind === "input" || kind === "output";
  const solid = KIND[kind].solid;
  return (
    <Box
      w={`${size}px`}
      h={`${size}px`}
      flexShrink={0}
      borderRadius={round ? "full" : 0}
      border="1.5px solid"
      borderColor={isActive ? "accent" : "border.input"}
      bg={solid ? (isActive ? "accent" : "border.input") : "bg.canvas"}
      transform={isActive ? "scale(1.25)" : "scale(1)"}
      transition={`transform 0.35s ${MOTION.easeCss}, background-color 0.35s ${MOTION.easeCss}, border-color 0.35s ${MOTION.easeCss}`}
      aria-hidden="true"
    />
  );
};

const KindTag = ({ kind }) => (
  <Text
    as="span"
    fontFamily="mono"
    fontSize="11px"
    letterSpacing="0.16em"
    textTransform="uppercase"
    px={2}
    py="3px"
    border="1px solid"
    borderColor={KIND[kind].solid ? "accent" : "border.strong"}
    bg={KIND[kind].solid ? "accent" : "transparent"}
    color={KIND[kind].solid ? "accent.contrast" : "fg.subtle"}
  >
    {KIND[kind].tag}
  </Text>
);

// Sticky rail on wide screens: the steps as nodes on a line, filling as you read
const Rail = ({ steps, slug, activeIndex }) => {
  const fill = useSpring(0, { stiffness: 120, damping: 24 });
  useEffect(() => {
    fill.set(activeIndex < 0 ? 0 : activeIndex / (steps.length - 1));
  }, [activeIndex, steps.length, fill]);

  return (
    <Box position="sticky" top="160px" display={{ base: "none", lg: "block" }}>
      <Box as="ol" listStyleType="none" m={0} p={0} position="relative">
        {/* Track and its fill, running through the node centres */}
        <Box position="absolute" left="7px" top="22px" bottom="22px" w="1px" bg="border.strong" aria-hidden="true">
          <m.div
            style={{ scaleY: fill, transformOrigin: "50% 0", width: "100%", height: "100%", background: "var(--chakra-colors-accent)" }}
          />
        </Box>
        {steps.map((step, i) => {
          const isActive = i === activeIndex;
          return (
            <Box as="li" key={step.title} position="relative">
              <Flex
                as="a"
                href={`#${stepId(slug, i)}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(stepId(slug, i))?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                aria-current={isActive ? "step" : undefined}
                align="center"
                gap={4}
                minH="44px"
                data-group
              >
                <Node kind={step.kind} isActive={isActive || i < activeIndex} />
                <Text
                  fontSize="15px"
                  color={isActive ? "fg.default" : "fg.subtle"}
                  fontWeight={isActive ? 500 : 300}
                  _groupHover={{ color: "fg.default" }}
                  transition={`color ${MOTION.duration.fast}s ${MOTION.easeCss}`}
                >
                  {step.title}
                </Text>
              </Flex>
            </Box>
          );
        })}
      </Box>
      <HStack spacing={5} mt={8} pl="2px" aria-hidden="true">
        <HStack spacing={2}>
          <Node kind="code" isActive={false} size={10} />
          <Label letterSpacing="0.12em">Code</Label>
        </HStack>
        <HStack spacing={2}>
          <Node kind="model" isActive={false} size={10} />
          <Label letterSpacing="0.12em">Model call</Label>
        </HStack>
      </HStack>
    </Box>
  );
};

const Quote = ({ children, fromMember }) => (
  <Text
    fontSize="16px"
    lineHeight={1.6}
    px={5}
    py={4}
    mt={5}
    maxW="520px"
    ml={fromMember ? "auto" : 0}
    bg={fromMember ? "fg.default" : "transparent"}
    color={fromMember ? "bg.canvas" : "fg.default"}
    border="1px solid"
    borderColor={fromMember ? "fg.default" : "border.strong"}
    borderRadius={fromMember ? "18px 18px 4px 18px" : "4px 18px 18px 18px"}
  >
    {children}
  </Text>
);

// On wide screens the step you're reading is highlighted and the others step back. They dim by
// colour, not opacity, so their text still passes AA contrast.
const dimmed = (isActive, color) => ({ base: color, lg: isActive ? color : "fg.subtle" });
const colorFade = `color 0.4s ${MOTION.easeCss}`;

const StepCard = ({ step, index, slug, isActive }) => (
  <Box
    as="li"
    id={stepId(slug, index)}
    listStyleType="none"
    position="relative"
    py={{ base: 8, lg: "12vh" }}
    pl={{ base: 8, lg: 0 }}
    borderLeft={{ base: "1px solid", lg: "none" }}
    borderColor="border.strong"
    scrollMarginTop="10px"
  >
    {/* Timeline node on small screens */}
    <Box position="absolute" left="-8px" top="42px" display={{ base: "block", lg: "none" }} bg="bg.canvas" p="1px">
      <Node kind={step.kind} isActive />
    </Box>

    <HStack spacing={3} mb={4}>
      <Text fontFamily="mono" fontSize="12px" color={dimmed(isActive, "accent")} transition={colorFade}>
        {String(index + 1).padStart(2, "0")}
      </Text>
      <KindTag kind={step.kind} />
      {step.actor.toLowerCase() !== KIND[step.kind].tag.toLowerCase() && (
        <Text textStyle="label" letterSpacing="0.12em" textTransform="none">
          {step.actor}
        </Text>
      )}
    </HStack>
    <Text
      as="h3"
      fontFamily="heading"
      fontSize={{ base: "26px", md: "32px" }}
      color={dimmed(isActive, "fg.default")}
      transition={colorFade}
      mb={3}
    >
      {step.title}
    </Text>
    <Text textStyle="body" fontSize="16px" maxW="560px">
      {step.body}
    </Text>

    {step.quote && <Quote fromMember={step.kind === "input"}>{step.quote}</Quote>}

    {step.calls && (
      <VStack as="ol" listStyleType="none" m={0} mt={5} p={0} spacing={0} align="stretch" maxW="560px" border="1px solid" borderColor="border.default">
        {step.calls.map((c, i) => (
          <Box as="li" key={c.name} px={4} py={3} borderTop={i ? "1px solid" : "none"} borderColor="border.default">
            <Text fontFamily="mono" fontSize="13px" color="accent">
              {c.name}
            </Text>
            <Text fontSize="14px" color="fg.muted" mt={1}>
              → {c.out}
            </Text>
          </Box>
        ))}
      </VStack>
    )}

    {step.checks && (
      <VStack as="ul" listStyleType="none" m={0} mt={5} p={0} spacing={2} align="stretch" maxW="560px">
        {step.checks.map((c) => (
          <HStack as="li" key={c} align="flex-start" spacing={3} fontSize="15px" color="fg.muted">
            <Text as="span" color="accent" aria-hidden="true">
              ✓
            </Text>
            <span>{c}</span>
          </HStack>
        ))}
      </VStack>
    )}

    {step.result && (
      <Text display="inline-block" mt={5} fontFamily="mono" fontSize="12px" letterSpacing="0.1em" color="accent" border="1px solid" borderColor="accent" px={3} py={1}>
        → {step.result}
      </Text>
    )}
  </Box>
);

const FlowDiagram = ({ flow, slug, id }) => {
  const ids = flow.steps.map((_, i) => stepId(slug, i));
  const activeId = useActiveSection(ids);
  const activeIndex = activeId ? ids.indexOf(activeId) : -1;

  return (
    <Box as="section" id={id} aria-labelledby={`${id}-heading`} mt={{ base: 16, md: 28 }}>
      <Reveal>
        <Text as="h2" id={`${id}-heading`} textStyle="h3" color="fg.default" mb={4}>
          {flow.heading}
        </Text>
        <Text textStyle="body" fontSize="17px" maxW="680px">
          {flow.intro}
        </Text>
      </Reveal>
      <Grid templateColumns={{ base: "1fr", lg: "320px 1fr" }} columnGap={16} mt={{ base: 10, lg: 4 }} alignItems="start">
        <Rail steps={flow.steps} slug={slug} activeIndex={activeIndex} />
        <Box as="ol" m={0} p={0} ml={{ base: 2, lg: 0 }}>
          {flow.steps.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} slug={slug} isActive={i === activeIndex} />
          ))}
        </Box>
      </Grid>
    </Box>
  );
};

export default FlowDiagram;
