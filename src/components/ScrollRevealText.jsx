import { useRef } from "react";
import { Text } from "@chakra-ui/react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Unread words start at this opacity. Lower looks more dramatic, but at 0.6 the paragraph's
// fg.default text still clears 4.5:1 on both themes (about 5:1 light, 6.8:1 dark).
const UNREAD_OPACITY = 0.6;

// One word whose opacity follows a slice of the paragraph's scroll progress
const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [UNREAD_OPACITY, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
};

// A paragraph that "reads itself in" word by word as it scrolls through the viewport.
// The words are real text in the DOM, so copying and screen readers are unaffected.
// With reduced motion it's just a paragraph.
const ScrollRevealText = ({ children, ...props }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  if (reduceMotion || typeof children !== "string") {
    return (
      <Text ref={ref} {...props}>
        {children}
      </Text>
    );
  }

  const words = children.split(" ");
  return (
    <Text ref={ref} {...props}>
      {words.map((word, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Text>
  );
};

export default ScrollRevealText;
