import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  Link,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiSun, FiMoon, FiSearch } from "react-icons/fi";
import { CONTACT_EMAIL, SECTIONS, SOCIALS } from "../lib/site";
import { centreOf, isMac, useActiveSection, useThemeSwitch } from "../lib/hooks";
import { useTransitionNavigate } from "../lib/viewTransition";
import { MOTION } from "../theme/Theme";
import { useCommandMenu } from "./CommandMenu";
import { MotionBox } from "./ui";

let navHasEntered = false;

// Scrolls to a home-page section, navigating home first when on another page
const useSectionLink = () => {
  const { pathname } = useLocation();
  const go = useTransitionNavigate();
  return (id) => (e) => {
    e.preventDefault();
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
    } else {
      go(`/#${id}`);
    }
  };
};

const NavLink = ({ label, id, isActive, onClick }) => (
  <Box
    as="a"
    href={`/#${id}`}
    onClick={onClick}
    aria-current={isActive ? "location" : undefined}
    data-group
    display="flex"
    alignItems="center"
    position="relative"
    minH="44px"
  >
    <Text
      textStyle="label"
      letterSpacing="0.18em"
      color={isActive ? "fg.default" : "fg.subtle"}
      _groupHover={{ color: "fg.default" }}
      transition="color 0.25s ease"
    >
      {label}
    </Text>
    <Box
      position="absolute"
      bottom="10px"
      left={0}
      height="1px"
      bg="accent"
      width={isActive ? "100%" : "0%"}
      _groupHover={{ width: "100%" }}
      _groupFocusVisible={{ width: "100%" }}
      transition={`width 0.3s ${MOTION.easeCss}`}
    />
  </Box>
);

const IconButton = ({ label, children, ...props }) => (
  <Box
    as="button"
    type="button"
    aria-label={label}
    display="flex"
    alignItems="center"
    justifyContent="center"
    w="44px"
    h="44px"
    bg="transparent"
    border="none"
    cursor="pointer"
    color="fg.subtle"
    _hover={{ color: "fg.default" }}
    _active={{ transform: "scale(0.92)" }}
    transition="color 0.25s, transform 0.12s"
    {...props}
  >
    {children}
  </Box>
);

const ThemeToggle = () => {
  const { colorMode, toggle } = useThemeSwitch();
  return (
    <IconButton
      label={colorMode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={(e) => toggle(centreOf(e.currentTarget))}
    >
      {colorMode === "dark" ? <FiSun size="16px" /> : <FiMoon size="16px" />}
    </IconButton>
  );
};

// Two lines that cross into an X when the menu is open
const MenuIcon = ({ isOpen }) => (
  <Box position="relative" w="20px" h="10px" aria-hidden="true">
    {[0, 1].map((i) => (
      <MotionBox
        key={i}
        position="absolute"
        left={0}
        right={0}
        h="1px"
        bg="fg.default"
        top={i === 0 ? 0 : "9px"}
        initial={false}
        animate={isOpen ? { y: i === 0 ? 4.5 : -4.5, rotate: i === 0 ? 45 : -45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.35, ease: MOTION.ease }}
      />
    ))}
  </Box>
);

const MobileMenu = ({ isOpen, onClose, activeId }) => {
  const sectionLink = useSectionLink();
  const { open: openCommands } = useCommandMenu();

  return (
    <Drawer isOpen={isOpen} onClose={onClose} placement="top" size="full">
      <DrawerOverlay bg="transparent" />
      <DrawerContent bg="bg.canvas" pt="88px" px={6} pb={10} aria-label="Menu" boxShadow="none" display="flex" flexDirection="column">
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
            <motion.li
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
            </motion.li>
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
            {SOCIALS.map((s) => (
              <Link key={s.label} href={s.href} isExternal textStyle="label" py={3}>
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

const Navbar = () => {
  const { pathname } = useLocation();
  const menu = useDisclosure();
  const sectionLink = useSectionLink();
  const { open: openCommands } = useCommandMenu();
  const activeId = useActiveSection(
    SECTIONS.map((s) => s.id),
    pathname === "/"
  );

  return (
    <MotionBox
      as="nav"
      aria-label="Main"
      position="fixed"
      top={0}
      left={0}
      right={0}
      // Above the mobile menu drawer, so the close button stays in place
      zIndex="popover"
      // Slide in on the first page load only, not on every route change
      initial={navHasEntered ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      onAnimationComplete={() => {
        navHasEntered = true;
      }}
      transition={{ duration: 0.9, ease: MOTION.ease }}
      borderBottom="1px solid"
      borderColor="border.subtle"
      backdropFilter="blur(24px)"
      bg="nav.bg"
      sx={{ viewTransitionName: "site-nav" }}
    >
      <Flex maxW="1280px" mx="auto" px={{ base: 4, md: 10 }} py={2} justify="space-between" align="center">
        <Flex
          as={RouterLink}
          to="/"
          aria-label="Jyotirmaya Pati, home"
          onClick={() => {
            menu.onClose();
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          align="center"
          minH="44px"
          px={2}
          mx={-2}
          fontFamily="heading"
          fontSize="20px"
          color="fg.default"
          letterSpacing="0.04em"
        >
          JP
        </Flex>

        <HStack as="ul" listStyleType="none" m={0} p={0} spacing={10} display={{ base: "none", md: "flex" }}>
          {SECTIONS.map((item) => (
            <li key={item.id}>
              <NavLink {...item} isActive={activeId === item.id} onClick={sectionLink(item.id)} />
            </li>
          ))}
        </HStack>

        <HStack spacing={{ base: 0, md: 2 }}>
          <Box
            as="button"
            type="button"
            onClick={openCommands}
            aria-label="Open command menu"
            aria-keyshortcuts={isMac() ? "Meta+K" : "Control+K"}
            display={{ base: "none", md: "flex" }}
            alignItems="center"
            gap={2}
            h="32px"
            px={3}
            mr={2}
            border="1px solid"
            borderColor="border.strong"
            bg="transparent"
            color="fg.subtle"
            cursor="pointer"
            _hover={{ color: "fg.default", borderColor: "fg.subtle" }}
            _active={{ transform: "scale(0.96)" }}
            transition="color 0.25s, border-color 0.25s, transform 0.12s"
          >
            <FiSearch size="13px" aria-hidden="true" />
            <Text as="kbd" fontFamily="mono" fontSize="11px" letterSpacing="0.1em">
              {isMac() ? "⌘K" : "Ctrl K"}
            </Text>
          </Box>
          {SOCIALS.slice(0, 2).map((s) => (
            <Link
              key={s.label}
              href={s.href}
              isExternal
              textStyle="label"
              letterSpacing="0.18em"
              _hover={{ color: "fg.default" }}
              transition="color 0.25s"
              display={{ base: "none", lg: "flex" }}
              alignItems="center"
              minH="44px"
              px={2}
            >
              {s.label}
            </Link>
          ))}

          <ThemeToggle />

          <IconButton
            label={menu.isOpen ? "Close menu" : "Open menu"}
            aria-expanded={menu.isOpen}
            onClick={menu.onToggle}
            display={{ base: "flex", md: "none" }}
          >
            <MenuIcon isOpen={menu.isOpen} />
          </IconButton>
        </HStack>
      </Flex>

      <MobileMenu isOpen={menu.isOpen} onClose={menu.onClose} activeId={activeId} />
    </MotionBox>
  );
};

export default Navbar;
