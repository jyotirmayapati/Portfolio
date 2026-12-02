import { useLocation } from "react-router-dom";
import { useTransitionNavigate } from "../lib/viewTransition";

// Scrolls to a home-page section, navigating home first when on another page
export const useSectionLink = () => {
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
