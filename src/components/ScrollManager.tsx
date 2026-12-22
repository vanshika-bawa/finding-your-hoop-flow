import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Starts every new page at the top. Links can pass `state={{ scrollTo: id }}`
 * to land on a section instead. Going back keeps the browser's own position.
 */
export const ScrollManager = () => {
  const { key, state } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;
    const section = state?.scrollTo && document.getElementById(state.scrollTo);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [key, state, navigationType]);

  return null;
};
