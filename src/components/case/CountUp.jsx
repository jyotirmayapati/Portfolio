import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { MOTION } from "../../theme/Theme";
import { VisuallyHidden } from "../ui";

// Only whole numbers count up ("256", "1,300+", "≤ 6").
// Values like "~$0.001" or "2 × 8" read better as they are.
const COUNTABLE = /^(\D*?)(\d{1,3}(?:,\d{3})+|\d+)(k?\+?)$/;

export const parseCountable = (value) => {
  const m = COUNTABLE.exec(value);
  if (!m) return null;
  return { prefix: m[1], target: Number(m[2].replace(/,/g, "")), suffix: m[3], grouped: m[2].includes(",") };
};

const format = (n, grouped) => (grouped ? n.toLocaleString("en-US") : String(n));

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const parsed = parseCountable(value);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!parsed || !inView || reduceMotion) return undefined;
    const controls = animate(0, parsed.target, {
      duration: 1.4,
      ease: MOTION.ease,
      onUpdate: (v) => setCurrent(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, parsed?.target]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!parsed || reduceMotion) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref}>
      {/* Screen readers get the final value, not every intermediate number */}
      <VisuallyHidden>{value}</VisuallyHidden>
      <span aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums" }}>
        {parsed.prefix}
        {format(inView ? current : 0, parsed.grouped)}
        {parsed.suffix}
      </span>
    </span>
  );
};

export default CountUp;
