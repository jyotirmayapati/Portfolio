import { forwardRef } from "react";
import { Box, HStack, Text } from "@chakra-ui/react";
import { m } from "framer-motion";
import { MOTION } from "../theme/Theme";

export const MotionBox = m(Box);

// Fades and lifts its children in the first time they scroll into view.
// `skip` renders them in place, e.g. when arriving through a page transition.
export const Reveal = ({ children, delay = 0, x = 0, y = 24, skip = false, ...props }) => (
  <MotionBox
    initial={skip ? false : { opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: MOTION.duration.slow, delay, ease: MOTION.ease }}
    {...props}
  >
    {children}
  </MotionBox>
);

export const Eyebrow = (props) => <Text textStyle="eyebrow" {...props} />;
export const Label = (props) => <Text textStyle="label" {...props} />;

// "[ 01 / About ] ————" followed by the section's h2
export const SectionHeader = ({ index, label, id, children, skipReveal, mb = 16 }) => (
  <Reveal mb={mb} y={16} skip={skipReveal}>
    <HStack spacing={5} align="center" mb={10}>
      <Eyebrow flexShrink={0} aria-hidden="true">
        [ {index} / {label} ]
      </Eyebrow>
      <Box flex={1} h="1px" bg="border.subtle" />
    </HStack>
    <Text as="h2" id={id} textStyle="h2" color="fg.default">
      {children}
    </Text>
  </Reveal>
);

// Text where **double asterisks** mark a figure to show in a stronger weight
export const Rich = ({ children }) =>
  children.split("**").map((part, i) =>
    i % 2 ? (
      <Text as="strong" key={i} fontWeight={500} color="fg.default">
        {part}
      </Text>
    ) : (
      part
    )
  );

// Italic accent phrase used at the end of headings
export const Em = ({ children }) => (
  <Text as="span" fontStyle="italic" color="accent">
    {children}
  </Text>
);

// A full-width page section with the standard gutter and max width
export const Section = forwardRef(({ id, bg, children, labelledBy, ...props }, ref) => (
  <Box
    as="section"
    id={id}
    ref={ref}
    aria-labelledby={labelledBy}
    bg={bg}
    py={{ base: 20, md: 28 }}
    scrollMarginTop="40px"
    {...props}
  >
    {/* Same container as the navbar, hero and case studies, so every left edge lines up */}
    <Box maxW="1280px" mx="auto" px={{ base: 6, md: 10 }}>
      {children}
    </Box>
  </Box>
));
Section.displayName = "Section";

export const Pill = ({ children, ...props }) => (
  <Text
    as="li"
    listStyleType="none"
    textStyle="label"
    letterSpacing="0.16em"
    border="1px solid"
    borderColor="border.strong"
    px={3}
    py="5px"
    whiteSpace="nowrap"
    {...props}
  >
    {children}
  </Text>
);

const buttonBase = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  minH: "44px",
  fontFamily: "mono",
  fontSize: "12px",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  cursor: "pointer",
  transition: `background 0.25s, color 0.25s, border-color 0.25s, transform 0.12s ${MOTION.easeCss}`,
  _active: { transform: "scale(0.97)" },
  _disabled: { opacity: 0.6, cursor: "not-allowed", _active: { transform: "none" } },
};

const buttonVariants = {
  solid: {
    px: 10,
    bg: "accent",
    color: "accent.contrast",
    border: "1px solid transparent",
    fontWeight: 500,
    _hover: { bg: "accent.hover" },
  },
  outline: {
    px: 8,
    bg: "transparent",
    color: "accent",
    border: "1px solid",
    borderColor: "accent",
    _hover: { bg: "accent", color: "accent.contrast" },
  },
  ghost: {
    px: 0,
    bg: "transparent",
    color: "fg.subtle",
    border: "none",
    _hover: { color: "fg.default" },
  },
};

// Renders a <button>, or whatever `as` says (a link). Same look either way.
export const Button = forwardRef(({ variant = "solid", as = "button", type, ...props }, ref) => (
  <Box
    as={as}
    ref={ref}
    type={as === "button" ? type ?? "button" : type}
    {...buttonBase}
    {...buttonVariants[variant]}
    {...props}
  />
));
Button.displayName = "Button";

// Visually hidden but read by screen readers
export const VisuallyHidden = (props) => (
  <Box
    as="span"
    position="absolute"
    w="1px"
    h="1px"
    p={0}
    m="-1px"
    overflow="hidden"
    clipPath="inset(50%)"
    whiteSpace="nowrap"
    border={0}
    {...props}
  />
);
