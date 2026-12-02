import { useRef } from "react";
import { Text } from "@chakra-ui/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// One word whose opacity follows a slice of the paragraph's scroll progress
const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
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
