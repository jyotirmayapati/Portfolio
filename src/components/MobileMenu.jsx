import { Link as RouterLink } from "react-router-dom";
import { Box, Drawer, DrawerContent, DrawerOverlay, Flex, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { m } from "framer-motion";
import { CONTACT_EMAIL, SECTIONS, SOCIALS } from "../lib/site";
import { MOTION } from "../theme/Theme";
import { useCommandMenu } from "./CommandMenu";
import { MotionBox } from "./ui";
import { useSectionLink } from "./sectionLink";

// The full-screen menu on phones. Loaded the first time it is needed (see Navbar),
// which keeps the drawer and its focus-trap code out of the first download.
const MobileMenu = ({ isOpen, onClose, activeId }) => {
  const sectionLink = useSectionLink();
  const { open: openCommands } = useCommandMenu();

  return (
    <Drawer isOpen={isOpen} onClose={onClose} placement="top" size="full">
      <DrawerOverlay bg="transparent" />
      <DrawerContent bg="bg.canvas" pt="88px" px={6} pb={10} aria-label="Menu" boxShadow="none" display="flex" flexDirection="column" overflowY="auto" overscrollBehavior="contain">
        {/* Focus stays inside the open menu, so keyboard users get their own close button (Esc works too) */}
        <Box
          as="button"
          type="button"
          onClick={onClose}
          position="absolute"
          top="-999px"
          left={4}
          textStyle="label"
          bg="accent"
          color="accent.contrast"
          px={4}
          py={3}
          border="none"
          _focusVisible={{ top: "76px" }}
        >
          Close menu
        </Box>
        <VStack as="ul" listStyleType="none" m={0} p={0} align="stretch" spacing={0}>
          {SECTIONS.map((s, i) => (
            <m.li
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 + i * 0.06, ease: MOTION.ease }}
            >
              <Flex
                as="a"
                href={`/#${s.id}`}
                aria-current={activeId === s.id ? "location" : undefined}
                onClick={(e) => {
                  onClose();
                  sectionLink(s.id)(e);
                }}
                align="baseline"
                gap={5}
                py={4}
                borderBottom="1px solid"
                borderColor="border.default"
              >
                <Text textStyle="label" color="accent" aria-hidden="true">
                  0{i + 1}
                </Text>
                <Text fontFamily="heading" fontSize="40px" lineHeight="1.1" color={activeId === s.id ? "accent" : "fg.default"}>
                  {s.label}
                </Text>
              </Flex>
            </m.li>
          ))}
        </VStack>

        {/* Pinned to the bottom of the screen, so the open menu doesn't end in empty space */}
        <MotionBox
          mt="auto"
          pt={10}
          borderTop="1px solid"
          borderColor="border.default"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: MOTION.ease }}
        >
          <Text textStyle="label" mb={3}>
            Get in touch
          </Text>
          <Link
            href={`mailto:${CONTACT_EMAIL}`}
            display="inline-block"
            fontFamily="heading"
            fontSize="24px"
            color="accent"
            wordBreak="break-all"
            py={1}
          >
            {CONTACT_EMAIL}
          </Link>
          <HStack spacing={6} mt={6} flexWrap="wrap">
            <Link as={RouterLink} to="/resume" onClick={onClose} textStyle="label" color="fg.subtle" py={3}>
              Resume
            </Link>
            {SOCIALS.slice(0, 2).map((s) => (
              <Link key={s.label} href={s.href} isExternal textStyle="label" color="fg.subtle" py={3}>
                {s.label} ↗
              </Link>
            ))}
            <Box
              as="button"
              type="button"
              py={3}
              textStyle="label"
              bg="transparent"
              border="none"
              cursor="pointer"
              onClick={() => {
                onClose();
                openCommands();
              }}
            >
              Search
            </Box>
          </HStack>
        </MotionBox>
      </DrawerContent>
    </Drawer>
  );
};

export default MobileMenu;
