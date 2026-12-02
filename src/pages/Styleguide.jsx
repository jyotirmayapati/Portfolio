import { useState } from "react";
import { Box, Flex, Grid, HStack, Text, VStack, useColorMode } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Layout from "../components/Layout";
import { Button, Em, Eyebrow, Label, Pill, Reveal, Section, SectionHeader } from "../components/ui";
import { COLOR_TOKENS, CONTRAST_CHECKS, MOTION } from "../theme/Theme";
import theme from "../theme/Theme";
import { contrastRatio } from "../lib/contrast";

const Swatch = ({ name, light, dark, note }) => (
  <Box as="li" listStyleType="none" border="1px solid" borderColor="border.default">
    <Flex h="64px">
      <Box flex={1} bg={light} title={`${name} in light mode`} />
      <Box flex={1} bg={dark} title={`${name} in dark mode`} />
    </Flex>
    <Box p={4}>
      <Text fontFamily="mono" fontSize="13px" color="fg.default" mb={1}>
        {name}
      </Text>
      <Text fontFamily="mono" fontSize="12px" color="fg.subtle" mb={2}>
        {light} · {dark}
      </Text>
      <Text fontSize="13px" color="fg.muted">
        {note}
      </Text>
    </Box>
  </Box>
);

const ContrastRow = ({ fg, bg, min, mode }) => {
  const f = COLOR_TOKENS[fg][mode];
  const b = COLOR_TOKENS[bg][mode];
  const ratio = contrastRatio(f, b);
  const pass = ratio >= min;
  return (
    <Flex as="li" listStyleType="none" align="center" gap={4} py={3} borderTop="1px solid" borderColor="border.default">
      <Flex align="center" justify="center" w="56px" h="40px" bg={b} color={f} border="1px solid" borderColor="border.default" fontFamily="heading" fontSize="18px" flexShrink={0} aria-hidden="true">
        Aa
      </Flex>
      <Text fontFamily="mono" fontSize="13px" color="fg.default" flex={1}>
        {fg} <Text as="span" color="fg.subtle">on</Text> {bg}
      </Text>
      <Text fontFamily="mono" fontSize="13px" color="fg.default" w="64px" textAlign="right">
        {ratio.toFixed(2)}:1
      </Text>
      <Text fontFamily="mono" fontSize="11px" letterSpacing="0.1em" px={2} py={1} border="1px solid" borderColor={pass ? "accent" : "red.500"} color={pass ? "accent" : "red.500"} whiteSpace="nowrap" flexShrink={0}>
        {pass ? "Pass" : "Fail"} {min}:1
      </Text>
    </Flex>
  );
};

const TYPE_SAMPLES = [
  { style: "display", sample: "Jyotirmaya" },
  { style: "h1", sample: "Case study title" },
  { style: "h2", sample: "Section heading" },
  { style: "h3", sample: "Subsection heading" },
  { style: "lead", sample: "Lead paragraph that opens a page and sets its tone." },
  { style: "body", sample: "Body copy for longer reading. Light weight, generous line height, kept under about 75 characters per line." },
  { style: "small", sample: "Small supporting text and captions." },
  { style: "eyebrow", sample: "[ 01 / Section ]" },
  { style: "label", sample: "Label · metadata" },
];

const describe = (style) => {
  const s = theme.textStyles[style];
  const size = Array.isArray(s.fontSize) ? s.fontSize.filter(Boolean).join(" → ") : s.fontSize;
  const family = { heading: "Playfair Display", body: "Inter", mono: "JetBrains Mono" }[s.fontFamily];
  return `${family} · ${size}${s.lineHeight ? ` · lh ${s.lineHeight}` : ""}${s.letterSpacing ? ` · ${s.letterSpacing}` : ""}`;
};

// The site's easing curve, drawn: cubic-bezier(0.22, 1, 0.36, 1)
const EaseCurve = () => {
  const [x1, y1, x2, y2] = MOTION.ease;
  const p = (x, y) => `${x * 100},${100 - y * 100}`;
  return (
    <Box as="svg" viewBox="-6 -6 112 112" w="180px" h="180px" flexShrink={0} aria-label="Easing curve: a fast start that settles gently">
      <rect x="0" y="0" width="100" height="100" fill="none" stroke="var(--chakra-colors-border-default)" />
      <line x1="0" y1="100" x2="100" y2="0" stroke="var(--chakra-colors-border-strong)" strokeDasharray="2 3" />
      <line x1="0" y1="100" x2={x1 * 100} y2={100 - y1 * 100} stroke="var(--chakra-colors-fg-subtle)" strokeWidth="0.5" />
      <line x1="100" y1="0" x2={x2 * 100} y2={100 - y2 * 100} stroke="var(--chakra-colors-fg-subtle)" strokeWidth="0.5" />
      <path d={`M${p(0, 0)} C${p(x1, y1)} ${p(x2, y2)} ${p(1, 1)}`} fill="none" stroke="var(--chakra-colors-accent)" strokeWidth="2" />
    </Box>
  );
};

const MotionDemo = () => {
  const [run, setRun] = useState(0);
  const tracks = [
    { label: "Site ease", ease: MOTION.ease },
    { label: "Linear", ease: "linear" },
  ];
  return (
    <VStack align="stretch" spacing={4} flex={1} minW={0}>
      {tracks.map((t) => (
        <Box key={t.label}>
          <Label mb={2}>{t.label}</Label>
          <Box position="relative" h="24px" borderBottom="1px solid" borderColor="border.default">
            <motion.div
              key={run}
              initial={{ left: "0%" }}
              animate={{ left: "calc(100% - 16px)" }}
              transition={{ duration: MOTION.duration.slow, ease: t.ease }}
              style={{ position: "absolute", top: 4, width: 16, height: 16, background: "var(--chakra-colors-accent)" }}
            />
          </Box>
        </Box>
      ))}
      <Box>
        <Button variant="outline" onClick={() => setRun((r) => r + 1)}>
          Replay
        </Button>
      </Box>
    </VStack>
  );
};

const A11Y = [
  "One h1 per page, sections labelled by their h2, lists marked up as lists.",
  "Skip link, landmarks, and real links for every navigation target, so middle-click and copy-link work.",
  "Visible focus ring in the accent colour; mouse clicks don't show it.",
  "Buttons and navigation targets are at least 44 × 44 px, and no text is smaller than 11px.",
  "Every text colour pair above is checked against WCAG AA, here and in the test suite.",
  "Form errors are linked to their fields with aria-describedby, and focus moves to the first one.",
  "The command menu is an ARIA combobox: arrow keys move, Enter opens, Esc closes, results are announced.",
  "With reduced motion on, transforms, parallax, page transitions and the theme reveal are all turned off.",
];

const Styleguide = () => {
  const { colorMode } = useColorMode();

  return (
    <Layout>
      <Section pt={{ base: "130px", md: "170px" }} pb={0}>
        <Reveal>
          <Eyebrow mb={6}>[ Styleguide ]</Eyebrow>
          <Text as="h1" textStyle="h1" color="fg.default" mb={8}>
            The system behind <Em>this site.</Em>
          </Text>
          <Text textStyle="lead" maxW="760px">
            Every colour, type style and motion value here is read from the same theme file the site uses, so this page
            can't drift out of date. Contrast ratios are calculated live. Switch the theme to see the other half.
          </Text>
        </Reveal>
      </Section>

      <Section id="colour" labelledBy="colour-heading">
        <SectionHeader index="01" label="Colour" id="colour-heading" mb={10}>
          Semantic <Em>tokens.</Em>
        </SectionHeader>
        <Text textStyle="small" mt={-4} mb={8}>
          Each swatch shows light mode on the left and dark mode on the right. Components only ever use these names, never raw hex values.
        </Text>
        <Grid as="ul" m={0} p={0} templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={4}>
          {Object.entries(COLOR_TOKENS).map(([name, t]) => (
            <Swatch key={name} name={name} {...t} />
          ))}
        </Grid>

        <Box mt={16}>
          <Label as="h3" mb={4}>
            Contrast checks · {colorMode} mode
          </Label>
          <Box as="ul" m={0} p={0} maxW="760px" borderBottom="1px solid" borderColor="border.default">
            {CONTRAST_CHECKS.map((c) => (
              <ContrastRow key={`${c.fg}-${c.bg}`} {...c} mode={colorMode} />
            ))}
          </Box>
        </Box>
      </Section>

      <Section id="type" labelledBy="type-heading" bg="bg.alt">
        <SectionHeader index="02" label="Type" id="type-heading" mb={10}>
          Type <Em>scale.</Em>
        </SectionHeader>
        <Box as="ul" m={0} p={0}>
          {TYPE_SAMPLES.map(({ style, sample }) => (
            <Grid
              as="li"
              key={style}
              listStyleType="none"
              templateColumns={{ base: "1fr", md: "220px 1fr" }}
              gap={{ base: 2, md: 8 }}
              py={6}
              borderTop="1px solid"
              borderColor="border.default"
              alignItems="baseline"
            >
              <Box>
                <Text fontFamily="mono" fontSize="13px" color="fg.default">
                  {style}
                </Text>
                <Text fontFamily="mono" fontSize="12px" color="fg.subtle" mt={1}>
                  {describe(style)}
                </Text>
              </Box>
              <Text textStyle={style} color={["eyebrow", "label", "lead", "body", "small"].includes(style) ? undefined : "fg.default"} noOfLines={2}>
                {sample}
              </Text>
            </Grid>
          ))}
        </Box>
      </Section>

      <Section id="motion" labelledBy="motion-heading">
        <SectionHeader index="03" label="Motion" id="motion-heading" mb={10}>
          One curve, <Em>three speeds.</Em>
        </SectionHeader>
        <Flex direction={{ base: "column", md: "row" }} gap={{ base: 8, md: 16 }} align={{ md: "center" }}>
          <EaseCurve />
          <MotionDemo />
        </Flex>
        <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={8} mt={12}>
          {[
            ["Fast · 0.25s", "Colour and hover changes."],
            ["Base · 0.45s", "Menus, panels and small layout changes."],
            ["Slow · 0.8s", "Content entering the page. Page transitions run at 0.6s."],
          ].map(([title, body]) => (
            <Box key={title} borderTop="1px solid" borderColor="border.default" pt={4}>
              <Text fontFamily="mono" fontSize="13px" color="fg.default" mb={2}>
                {title}
              </Text>
              <Text textStyle="small">{body}</Text>
            </Box>
          ))}
        </Grid>
      </Section>

      <Section id="components" labelledBy="components-heading" bg="bg.alt">
        <SectionHeader index="04" label="Components" id="components-heading" mb={10}>
          Building <Em>blocks.</Em>
        </SectionHeader>
        <VStack align="stretch" spacing={12}>
          <Box>
            <Label as="h3" mb={5}>
              Buttons
            </Label>
            <HStack spacing={6} flexWrap="wrap" rowGap={4}>
              <Button>Solid</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost →</Button>
              <Button disabled>Disabled</Button>
            </HStack>
          </Box>
          <Box>
            <Label as="h3" mb={5}>
              Pills
            </Label>
            <HStack as="ul" m={0} p={0} spacing={2}>
              <Pill>React</Pill>
              <Pill>Three.js</Pill>
              <Pill>TypeScript</Pill>
            </HStack>
          </Box>
          <Box>
            <Label as="h3" mb={5}>
              Section header
            </Label>
            <Box border="1px dashed" borderColor="border.strong" p={{ base: 5, md: 8 }}>
              <HStack spacing={5} align="center" mb={6}>
                <Eyebrow flexShrink={0}>[ 01 / Example ]</Eyebrow>
                <Box flex={1} h="1px" bg="border.subtle" />
              </HStack>
              <Text textStyle="h2" color="fg.default">
                A heading with an <Em>accent.</Em>
              </Text>
            </Box>
          </Box>
        </VStack>
      </Section>

      <Section id="accessibility" labelledBy="a11y-heading" pb={{ base: 24, md: 32 }}>
        <SectionHeader index="05" label="Accessibility" id="a11y-heading" mb={10}>
          Built in, <Em>not bolted on.</Em>
        </SectionHeader>
        <Grid as="ul" m={0} p={0} templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} columnGap={16}>
          {A11Y.map((item) => (
            <HStack as="li" key={item} listStyleType="none" align="flex-start" spacing={4} py={4} borderTop="1px solid" borderColor="border.default">
              <Text as="span" color="accent" aria-hidden="true">
                ✓
              </Text>
              <Text textStyle="body" fontSize="15px" lineHeight={1.7}>
                {item}
              </Text>
            </HStack>
          ))}
        </Grid>
      </Section>
    </Layout>
  );
};

export default Styleguide;
