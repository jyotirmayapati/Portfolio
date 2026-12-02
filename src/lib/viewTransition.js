import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { preloadPage } from "./pages";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const canTransition = () =>
  typeof document !== "undefined" && typeof document.startViewTransition === "function" && !prefersReducedMotion();

// Runs a DOM-changing update inside a View Transition when the browser supports it.
// `update` must change the DOM synchronously (use flushSync for React state).
export const withViewTransition = (update, { className } = {}) => {
  if (!canTransition()) {
    update();
    return null;
  }
  const root = document.documentElement;
  if (className) root.classList.add(className);
  const transition = document.startViewTransition(update);
  transition.finished.finally(() => className && root.classList.remove(className));
  return transition;
};

// Scroll to the #hash target, or the top, immediately (not smoothly), so the
// "after" snapshot of a view transition shows the right part of the page.
const jumpTo = (to) => {
  const hash = typeof to === "string" && to.includes("#") ? to.slice(to.indexOf("#") + 1) : "";
  const target = hash && document.getElementById(hash);
  if (target) target.scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
};

// navigate() that morphs shared elements (titles, media) between pages.
// The new page receives `state.vt` so it can skip entrance animations that would
// otherwise hide the elements being morphed.
export const useTransitionNavigate = () => {
  const navigate = useNavigate();
  return useCallback(
    (to) => {
      const go = () => {
        if (!canTransition()) {
          navigate(to);
          return;
        }
        withViewTransition(() => {
          flushSync(() => navigate(to, { state: { vt: true } }));
          jumpTo(to);
        });
      };
      // Pages load on demand. Wait for the destination's code first, so the transition's
      // "after" snapshot is the real page and not a loading state. If the fetch fails,
      // navigate anyway and let the router show what it can.
      preloadPage(to).then(go, go);
    },
    [navigate]
  );
};

// onClick handler for a link that should navigate with a transition.
// Modified clicks (new tab, etc.) are left to the browser.
export const useTransitionLink = (to) => {
  const go = useTransitionNavigate();
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to);
  };
};

// Stable view-transition-name values for elements shared between pages
export const vtName = (kind, slug) => `${kind}-${slug}`;
