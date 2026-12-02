import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Grid, HStack, Text } from "@chakra-ui/react";
import { PROFESSIONAL } from "../data/resume";
import { useTransitionLink } from "../lib/viewTransition";
import CountUp from "./case/CountUp";
import { Button, Em, Label, Pill, Reveal, Section, SectionHeader } from "./ui";

// One product: what it is on the left, the short version of what I did on the right.
// The full bullet list lives on the resume page.
const Product = ({ product, delay }) => (
  <Reveal as="li" listStyleType="none" delay={delay} y={20} borderTop="1px solid" borderColor="border.default" py={{ base: 8, md: 10 }}>
    <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 6, lg: 16 }}>
      <Box w={{ lg: "420px" }} flexShrink={0}>
        <Label mb={3}>{product.context}</Label>
        <Text as="h3" textStyle="h3" color="fg.default" mb={5}>
          {product.title}
        </Text>
        <HStack as="ul" spacing={2} m={0} p={0} flexWrap="wrap" rowGap={2} aria-label="Built with">
          {product.stack.map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </HStack>
      </Box>

      <Box flex={1} minW={0}>
        <Text textStyle="body" fontSize="17px" maxW="640px" mb={8}>
          {product.lead}
        </Text>

        {product.facts && (
          <Grid as="ul" listStyleType="none" m={0} p={0} templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }} gap={{ base: 6, md: 8 }}>
            {product.facts.map((f) => (
              <Box as="li" key={f.label}>
                <Text fontFamily="heading" fontSize={{ base: "32px", md: "40px" }} lineHeight="1" color="accent" mb={2}>
                  <CountUp value={f.value} />
                </Text>
                <Label letterSpacing="0.12em" lineHeight="1.7">
                  {f.label}
                </Label>
              </Box>
            ))}
          </Grid>
        )}

        {product.points && (
          <Grid as="ul" listStyleType="none" m={0} p={0} templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} columnGap={10} rowGap={4}>
            {product.points.map((point) => (
              <Text as="li" key={point} fontSize="15px" fontWeight={300} lineHeight={1.6} color="fg.body" pl={5} position="relative">
                <Box as="span" position="absolute" left={0} top="0.75em" w="8px" h="1px" bg="accent" aria-hidden="true" />
                {point}
              </Text>
            ))}
          </Grid>
        )}
      </Box>
    </Flex>
  </Reveal>
);

const Experience = () => {
  const openResume = useTransitionLink("/resume");

  return (
    <Section id="experience" labelledBy="experience-heading" bg="bg.alt">
      <SectionHeader index="02" label="Experience" id="experience-heading">
        Professional <Em>work.</Em>
      </SectionHeader>
      <Text textStyle="small" mt={-8} mb={12} maxW="520px">
        Production health-tech products. The code is private, so the numbers are here and the detail is in my resume.
      </Text>

      <Box as="ul" m={0} p={0} borderBottom="1px solid" borderColor="border.default">
        {PROFESSIONAL.map((product, i) => (
          <Product key={product.id} product={product} delay={0.06 + i * 0.08} />
        ))}
      </Box>

      <Reveal mt={10} y={16}>
        <Button as={RouterLink} to="/resume" variant="outline" onClick={openResume}>
          Full resume →
        </Button>
      </Reveal>
    </Section>
  );
};

export default Experience;
