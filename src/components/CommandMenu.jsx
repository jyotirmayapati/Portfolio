import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Box, Flex, Modal, ModalContent, ModalOverlay, Text } from "@chakra-ui/react";
import { FiArrowRight, FiCopy, FiCheck, FiFileText, FiHash, FiMail, FiMoon, FiSun, FiExternalLink, FiLayers } from "react-icons/fi";
import { FEATURED } from "../data/projects";
import { CONTACT_EMAIL, SECTIONS, SOCIALS } from "../lib/site";
import { useThemeSwitch } from "../lib/hooks";
import { useTransitionNavigate } from "../lib/viewTransition";
import { VisuallyHidden } from "./ui";

const CommandMenuContext = createContext({ open: () => {} });
export const useCommandMenu = () => useContext(CommandMenuContext);

// Ranks how well `query` matches `text`: whole-prefix beats word-start beats
// substring beats letters-in-order. Returns 0 for no match.
export const scoreMatch = (text, query) => {
  const t = text.toLowerCase();
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  if (t.startsWith(q)) return 4;
  if (t.split(/[\s/·-]+/).some((w) => w.startsWith(q))) return 3;
  if (t.includes(q)) return 2;
  let i = 0;
  for (const ch of t) if (ch === q[i]) i += 1;
  return i === q.length ? 1 : 0;
};

const useCommands = ({ copied }) => {
  const go = useTransitionNavigate();
  const { colorMode, toggle } = useThemeSwitch();

  return useMemo(
    () => [
      ...SECTIONS.map((s) => ({
        id: `section-${s.id}`,
        group: "Go to",
        label: s.label,
        hint: "Section",
        icon: FiHash,
        run: () => go(`/#${s.id}`),
      })),
      ...FEATURED.map((p) => ({
        id: `case-${p.slug}`,
        group: "Case studies",
        label: p.title,
        hint: p.tech.slice(0, 2).join(" · "),
        keywords: p.stack.join(" "),
        icon: FiFileText,
        run: () => go(`/work/${p.slug}`),
      })),
      {
        id: "styleguide",
        group: "Case studies",
        label: "Styleguide",
        hint: "This site's design system",
        keywords: "design system tokens colours type motion",
        icon: FiLayers,
        run: () => go("/styleguide"),
      },
      {
        id: "theme",
        group: "Actions",
        label: colorMode === "dark" ? "Switch to light theme" : "Switch to dark theme",
        keywords: "theme dark light mode colour",
        icon: colorMode === "dark" ? FiSun : FiMoon,
        run: () => toggle(),
      },
      {
        id: "copy-email",
        group: "Actions",
        label: copied ? "Email address copied" : "Copy email address",
        hint: CONTACT_EMAIL,
        keywords: "contact mail",
        icon: copied ? FiCheck : FiCopy,
        keepOpen: true,
        run: () => navigator.clipboard?.writeText(CONTACT_EMAIL),
      },
      {
        id: "send-email",
        group: "Actions",
        label: "Send an email",
        keywords: "contact mail",
        icon: FiMail,
        run: () => {
          window.location.href = `mailto:${CONTACT_EMAIL}`;
        },
      },
      ...SOCIALS.map((s) => ({
        id: `social-${s.label.toLowerCase()}`,
        group: "Elsewhere",
        label: `Open ${s.label}`,
        icon: FiExternalLink,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ],
    [go, toggle, colorMode, copied]
  );
};

const CommandList = ({ onClose, pendingRef }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const uid = useId();
  const commands = useCommands({ copied });

  const results = useMemo(() => {
    const scored = commands
      .map((c, order) => ({ c, order, score: Math.max(scoreMatch(c.label, query), scoreMatch(c.keywords ?? "", query) - 1) }))
      .filter((r) => r.score > 0);
    // With a query, best matches first; without one, keep the natural grouping
    if (query.trim()) scored.sort((a, b) => b.score - a.score || a.order - b.order);
    return scored.map((r) => r.c);
  }, [commands, query]);

  useEffect(() => setActiveIndex(0), [query]);

  const optionId = (cmd) => `${uid}-opt-${cmd.id}`;
  const active = results[activeIndex];

  useEffect(() => {
    if (active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  });

  const runCommand = (cmd) => {
    if (cmd.keepOpen) {
      Promise.resolve(cmd.run()).then(() => setCopied(true)).catch(() => {});
      inputRef.current?.focus();
      return;
    }
    // Run after the dialog has closed and focus has been restored, so a page
    // transition snapshots the page, not the dialog
    pendingRef.current = cmd.run;
    onClose();
  };

  const onKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && active) {
      e.preventDefault();
      runCommand(active);
    }
  };

  // Group headers only make sense in the unfiltered, grouped order
  const showGroups = !query.trim();

  return (
    <>
      <Flex align="center" borderBottom="1px solid" borderColor="border.default" px={5}>
        <Text textStyle="label" color="accent" aria-hidden="true" mr={3}>
          ⌘
        </Text>
        <Box
          as="input"
          ref={inputRef}
          data-autofocus
          id={`${uid}-input`}
          role="combobox"
          aria-expanded="true"
          aria-controls={`${uid}-list`}
          aria-activedescendant={active ? optionId(active) : undefined}
          aria-autocomplete="list"
          aria-label="Search pages and actions"
          placeholder="Search pages and actions…"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          flex={1}
          h="60px"
          bg="transparent"
          border="none"
          outline="none"
          color="fg.default"
          fontSize="17px"
          fontWeight={300}
          _placeholder={{ color: "fg.subtle" }}
          _focusVisible={{ outline: "none" }}
        />
      </Flex>

      <Box as="ul" role="listbox" id={`${uid}-list`} aria-label="Results" ref={listRef} m={0} p={2} maxH="min(420px, 60vh)" overflowY="auto">
        {results.map((cmd, i) => {
          const header = showGroups && cmd.group !== results[i - 1]?.group;
          const isActive = i === activeIndex;
          const Icon = cmd.icon;
          return (
            <Box as="li" key={cmd.id} listStyleType="none" role="presentation">
              {header && (
                <Text textStyle="label" px={3} pt={i === 0 ? 2 : 4} pb={2} aria-hidden="true">
                  {cmd.group}
                </Text>
              )}
              <Flex
                id={optionId(cmd)}
                role="option"
                aria-selected={isActive}
                align="center"
                gap={3}
                px={3}
                minH="44px"
                cursor="pointer"
                bg={isActive ? "border.default" : "transparent"}
                color={isActive ? "fg.default" : "fg.body"}
                borderLeft="2px solid"
                borderColor={isActive ? "accent" : "transparent"}
                onMouseMove={() => i !== activeIndex && setActiveIndex(i)}
                onClick={() => runCommand(cmd)}
              >
                <Box as={Icon} flexShrink={0} color={isActive ? "accent" : "fg.subtle"} aria-hidden="true" />
                <Text flex={1} fontSize="15px">
                  {cmd.label}
                </Text>
                {cmd.hint && (
                  <Text fontSize="13px" color="fg.subtle" noOfLines={1} maxW="45%" textAlign="right">
                    {cmd.hint}
                  </Text>
                )}
                {isActive && <Box as={FiArrowRight} color="accent" flexShrink={0} aria-hidden="true" />}
              </Flex>
            </Box>
          );
        })}
        {!results.length && (
          <Box as="li" listStyleType="none" role="presentation" px={3} py={8} textAlign="center">
            <Text textStyle="small">No results for “{query}”</Text>
          </Box>
        )}
      </Box>

      <Flex
        borderTop="1px solid"
        borderColor="border.default"
        px={5}
        py={3}
        gap={5}
        display={{ base: "none", md: "flex" }}
        aria-hidden="true"
      >
        {[
          ["↑ ↓", "move"],
          ["↵", "open"],
          ["esc", "close"],
        ].map(([key, action]) => (
          <Text key={action} textStyle="label" letterSpacing="0.12em">
            <Text as="kbd" fontFamily="mono" color="fg.default" mr={2}>
              {key}
            </Text>
            {action}
          </Text>
        ))}
      </Flex>

      {/* Announce result counts and copy confirmations to screen readers */}
      <VisuallyHidden role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : `${results.length} result${results.length === 1 ? "" : "s"}`}
      </VisuallyHidden>
    </>
  );
};

export const CommandMenuProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pendingRef = useRef(null);
  const { pathname } = useLocation();
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close if the route changes underneath (e.g. browser back)
  useEffect(() => setIsOpen(false), [pathname]);

  const onCloseComplete = () => {
    const run = pendingRef.current;
    pendingRef.current = null;
    run?.();
  };

  const value = useMemo(() => ({ open }), [open]);

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      <Modal isOpen={isOpen} onClose={close} onCloseComplete={onCloseComplete} motionPreset="slideInTop" size="xl">
        <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(6px)" />
        <ModalContent
          aria-label="Command menu"
          mt={{ base: "12vh", md: "16vh" }}
          mx={4}
          bg="bg.canvas"
          border="1px solid"
          borderColor="border.strong"
          borderRadius={0}
          boxShadow="0 40px 120px rgba(0,0,0,0.45)"
          overflow="hidden"
        >
          <CommandList onClose={close} pendingRef={pendingRef} />
        </ModalContent>
      </Modal>
    </CommandMenuContext.Provider>
  );
};
