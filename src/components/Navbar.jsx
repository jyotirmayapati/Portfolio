import { Link as RouterLink, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect, useState } from "react";
import { Box, Flex, HStack, Link, Text, useDisclosure } from "@chakra-ui/react";
import { FiSun, FiMoon, FiSearch } from "react-icons/fi";
import { SECTIONS, SOCIALS } from "../lib/site";
import { centreOf, isMac, useActiveSection, useThemeSwitch } from "../lib/hooks";
import { useTransitionLink } from "../lib/viewTransition";
import { MOTION } from "../theme/Theme";
import { useCommandMenu } from "./CommandMenu";
import { MotionBox } from "./ui";
import { useSectionLink } from "./sectionLink";

// The phone menu (a drawer with a focus trap) is fetched when the browser is idle, or on the first tap
const loadMobileMenu = () => import("./MobileMenu");
const MobileMenu = lazy(loadMobileMenu);

let navHasEntered = false;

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

const Navbar = () => {
  const { pathname } = useLocation();
  const menu = useDisclosure();
  const sectionLink = useSectionLink();
  const { open: openCommands, preload: preloadCommands } = useCommandMenu();
  const openResume = useTransitionLink("/resume");
  // Mounted from the first time it is opened, so its closing animation can still play
  const [menuWanted, setMenuWanted] = useState(false);
  useEffect(() => {
    if (menu.isOpen) setMenuWanted(true);
  }, [menu.isOpen]);
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(() => loadMobileMenu().catch(() => {}));
    return () => cancel(handle);
  }, []);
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
          // Starts with the visible "JP", so voice control users can say "click JP" (WCAG 2.5.3)
          aria-label="JP, Jyotirmaya Pati, home"
          onClick={() => {
            menu.onClose();
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          align="center"
          minH="44px"
          px={2}
          // Pull the hit area out so the letters sit on the content edge (the phone gutter is already 8px narrower)
          mx={{ base: 0, md: -2 }}
          fontFamily="heading"
          fontSize="20px"
          color="fg.default"
          letterSpacing="0.04em"
        >
          JP
        </Flex>

        <HStack as="ul" listStyleType="none" m={0} p={0} spacing={{ md: 6, lg: 10 }} display={{ base: "none", md: "flex" }}>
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
            onPointerEnter={preloadCommands}
            onFocus={preloadCommands}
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
          <Link
            as={RouterLink}
            to="/resume"
            onClick={openResume}
            aria-current={pathname === "/resume" ? "page" : undefined}
            textStyle="label"
            letterSpacing="0.18em"
            color={pathname === "/resume" ? "fg.default" : "fg.subtle"}
            _hover={{ color: "fg.default", textDecoration: "none" }}
            transition="color 0.25s"
            display={{ base: "none", lg: "flex" }}
            alignItems="center"
            minH="44px"
            px={2}
          >
            Resume
          </Link>
          {SOCIALS.slice(0, 2).map((s) => (
            <Link
              key={s.label}
              href={s.href}
              isExternal
              textStyle="label"
              letterSpacing="0.18em"
              color="fg.subtle"
              _hover={{ color: "fg.default", textDecoration: "none" }}
              transition="color 0.25s"
              display={{ base: "none", xl: "flex" }}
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
            onPointerDown={() => loadMobileMenu().catch(() => {})}
            display={{ base: "flex", md: "none" }}
          >
            <MenuIcon isOpen={menu.isOpen} />
          </IconButton>
        </HStack>
      </Flex>

      {menuWanted && (
        <Suspense fallback={null}>
          <MobileMenu isOpen={menu.isOpen} onClose={menu.onClose} activeId={activeId} />
        </Suspense>
      )}
    </MotionBox>
  );
};

export default Navbar;
