
import { useState, useEffect } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";

import { Code2 } from "lucide-react";

import { personalInfo } from "../data/portfolioData.js";

function PageLoader() {

  const [loading, setLoading] = useState(true);

  const reducedMotion = useReducedMotion();

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 650);

    return () => clearTimeout(timer);

  }, []);

  if (reducedMotion) {
    return null;
  }

  return (

    <AnimatePresence>

      {loading && (

        <motion.div
          className="page-loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >

          <div className="loader-content">

            {/* Loader Logo */}

            <div className="loader-logo">

              <Code2 size={48} />

            </div>

            {/* Developer Name */}

            <h2 className="gradient-text">

              {personalInfo.name}

            </h2>

            <p>Welcome to my portfolio</p>

            {/* Loading Progress Bar */}

            <div className="loader-track">

              <motion.div
                className="loader-progress"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 0.65,
                  ease: "easeInOut"
                }}
              />

            </div>

          </div>

        </motion.div>

      )}

    </AnimatePresence>

  );
}

export default PageLoader;
