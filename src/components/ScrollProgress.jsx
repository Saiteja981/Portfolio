
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const reducedMotion = useReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{
        scaleX: reducedMotion
          ? scrollYProgress
          : scaleX
      }}
    />
  );
}

export default ScrollProgress;
