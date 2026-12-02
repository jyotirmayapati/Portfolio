import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useColorMode } from "@chakra-ui/react";
import { withViewTransition } from "./viewTransition";

// Scroll-spy: the last of the given sections whose top has passed a line 45% down
// the viewport. Checked at most once per frame while scrolling, so it is always
// correct (including in the gaps between sections), not just when something changes.
export const useActiveSection = (ids, enabled = true) => {
  const [active, setActive] = useState(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }
    const sectionIds = key.split(",");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // Past the end of the last section: nothing is current
      const last = document.getElementById(sectionIds.at(-1));
      if (last && last.getBoundingClientRect().bottom < line) current = null;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key, enabled]);

  return active;
};

// Switches between light and dark. Where View Transitions are supported, the new
// theme grows as a circle from `origin` (usually the toggle button).
export const useThemeSwitch = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  const toggle = (origin) => {
    const transition = withViewTransition(() => flushSync(toggleColorMode), { className: "theme-transition" });
    if (!transition) return;

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
  };

  return { colorMode, toggle };
};

// Centre of an element, for starting the theme reveal from a button
export const centreOf = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

export const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
