
import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useReducedMotion
} from "framer-motion";

import {
  FolderCode,
  Award,
  Briefcase,
  Code2
} from "lucide-react";

import {
  projectsData,
  certificationsData,
  experienceData,
  skillCategories
} from "../data/portfolioData.js";

function AnimatedCounter({ value }) {

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {

    if (!isInView || reducedMotion) return;

    let frame;
    const startTime = performance.now();
    const duration = 1200;

    const animate = (time) => {

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      setCount(Math.round(progress * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }

    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);

  }, [isInView, value, reducedMotion]);

  return (
    <span ref={ref}>
      {reducedMotion ? value : count}
    </span>
  );
}

function Statistics() {

  const statistics = [
    {
      title: "Projects",
      value: projectsData.length,
      icon: FolderCode,
      color: "#818cf8"
    },
    {
      title: "Certifications",
      value: certificationsData.filter(
        (item) => item.earned
      ).length,
      icon: Award,
      color: "#c084fc"
    },
    {
      title: "Completed Internships",
      value: experienceData.filter(
        (item) =>
          item.visible && item.status === "Completed"
      ).length,
      icon: Briefcase,
      color: "#22d3ee"
    },
    {
      title: "Skill Categories",
      value: skillCategories.length,
      icon: Code2,
      color: "#4ade80"
    }
  ];

  return (
    <section
      className="statistics-section"
      aria-label="Career statistics"
    >

      <div className="section-container">

        <div className="statistics-grid">

          {statistics.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                className="statistics-card"
                style={{ "--stat-color": item.color }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}
                whileHover={{ y: -6 }}
              >

                <div className="statistics-icon">
                  <Icon size={30} />
                </div>

                <h3>
                  <AnimatedCounter value={item.value} />
                </h3>

                <p>{item.title}</p>

              </motion.article>
            );

          })}

        </div>

      </div>

    </section>
  );
}

export default Statistics;
