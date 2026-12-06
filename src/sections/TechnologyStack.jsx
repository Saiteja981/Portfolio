
import { motion } from "framer-motion";

import {
  FaJava,
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiTailwindcss,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiPostman
} from "react-icons/si";

import SectionTitle from "../components/SectionTitle.jsx";

const technologies = [
  { name: "Java", icon: FaJava, color: "#f89820" },
  { name: "Python", icon: FaPython, color: "#ffd43b" },
  { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  { name: "React.js", icon: FaReact, color: "#61dafb" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
  { name: "MySQL", icon: SiMysql, color: "#4479a1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Git", icon: FaGitAlt, color: "#f05032" },
  { name: "GitHub", icon: FaGithub, color: "#a78bfa" },
  { name: "NumPy", icon: SiNumpy, color: "#4dabcf" },
  { name: "Pandas", icon: SiPandas, color: "#a78bfa" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#f7931e" },
  { name: "Postman", icon: SiPostman, color: "#ff6c37" }
];

function TechnologyStack() {

  return (
    <section className="portfolio-section technology-section">

      <div className="section-container">

        <SectionTitle
          subtitle="MY DEVELOPMENT TOOLKIT"
          title="Technology Stack"
          description="Languages, frameworks and tools I use and continue to learn."
        />

        <div className="technology-grid">

          {technologies.map((tech, index) => {

            const Icon = tech.icon;

            return (
              <motion.article
                key={tech.name}
                className="technology-card"
                style={{ "--tech-color": tech.color }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: (index % 8) * 0.05
                }}
                whileHover={{ y: -7 }}
              >

                <Icon
                  className="technology-icon"
                  size={42}
                  aria-hidden="true"
                />

                <h3>{tech.name}</h3>

              </motion.article>
            );

          })}

        </div>

      </div>

    </section>
  );
}

export default TechnologyStack;
