
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="floating-back-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={23} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default BackToTop;
