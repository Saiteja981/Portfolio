
import { motion } from "framer-motion";

import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
  Laptop,
  Network,
  Boxes
} from "lucide-react";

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
import { skillCategories } from "../data/portfolioData.js";

const categoryIcons = {
  code: Code2,
  frontend: Monitor,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  analytics: BarChart3,
  tools: Wrench,
  computer: Laptop
};

const skillIcons = {
  "Java": {
    icon: FaJava,
    color: "#f89820"
  },
  "Python": {
    icon: FaPython,
    color: "#3776ab"
  },
  "JavaScript": {
    icon: FaJs,
    color: "#eab308"
  },
  "SQL": {
    icon: Database,
    color: "#4479a1"
  },
  "HTML5": {
    icon: FaHtml5,
    color: "#e34f26"
  },
  "CSS3": {
    icon: FaCss3Alt,
    color: "#1572b6"
  },
  "React.js": {
    icon: FaReact,
    color: "#0891b2"
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#06b6d4"
  },
  "Spring Boot": {
    icon: SiSpringboot,
    color: "#6db33f"
  },
  "REST APIs": {
    icon: Network,
    color: "#a855f7"
  },
  "JDBC": {
    icon: FaJava,
    color: "#f89820"
  },
  "MySQL": {
    icon: SiMysql,
    color: "#4479a1"
  },
  "MongoDB": {
    icon: SiMongodb,
    color: "#47a248"
  },
  "Machine Learning": {
    icon: BrainCircuit,
    color: "#a855f7"
  },
  "NumPy": {
    icon: SiNumpy,
    color: "#4dabcf"
  },
  "Pandas": {
    icon: SiPandas,
    color: "#8b5cf6"
  },
  "Scikit-learn": {
    icon: SiScikitlearn,
    color: "#f7931e"
  },
  "Data Analysis": {
    icon: BarChart3,
    color: "#a855f7"
  },
  "Matplotlib": {
    icon: BarChart3,
    color: "#2563eb"
  },
  "Seaborn": {
    icon: BarChart3,
    color: "#0891b2"
  },
  "Tableau": {
    icon: BarChart3,
    color: "#ea580c"
  },
  "Git": {
    icon: FaGitAlt,
    color: "#f05032"
  },
  "GitHub": {
    icon: FaGithub,
    color: "#a78bfa"
  },
  "VS Code": {
    icon: Code2,
    color: "#007acc"
  },
  "Postman": {
    icon: SiPostman,
    color: "#ff6c37"
  },
  "Data Structures": {
    icon: Network,
    color: "#a855f7"
  },
  "Algorithms": {
    icon: Code2,
    color: "#818cf8"
  },
  "OOP": {
    icon: Boxes,
    color: "#2563eb"
  },
  "DBMS": {
    icon: Database,
    color: "#0891b2"
  },
  "Operating Systems": {
    icon: Monitor,
    color: "#64748b"
  }
};

function Skills() {
  return (
    <section
      id="skills"
      className="portfolio-section skills-section"
    >
      <div className="section-container">

        <SectionTitle
          subtitle="MY DEVELOPMENT TOOLKIT"
          title="Technical Skills"
          description="Technologies, frameworks and tools I use to build practical software solutions."
        />

        <div className="combined-skills-grid">

          {skillCategories.map((category, index) => {

            const CategoryIcon =
              categoryIcons[category.icon] || Code2;

            return (
              <motion.article
                key={category.title}
                className="combined-skill-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.1
                }}
                whileHover={{ y: -5 }}
              >

                {/* Category Header */}

                <div className="combined-skill-header">

                  <div className="combined-category-icon">
                    <CategoryIcon size={27} />
                  </div>

                  <h3>{category.title}</h3>

                </div>

                {/* Individual Technologies */}

                <div className="combined-technology-list">

                  {category.skills.map((skill) => {

                    const technology = skillIcons[skill] || {
                      icon: Code2,
                      color: "#a855f7"
                    };

                    const Icon = technology.icon;

                    return (
                      <div
                        key={skill}
                        className="combined-technology-item"
                        style={{
                          "--technology-color": technology.color
                        }}
                      >

                        <Icon
                          size={25}
                          className="combined-technology-icon"
                          aria-hidden="true"
                        />

                        <span>{skill}</span>

                      </div>
                    );

                  })}

                </div>

              </motion.article>
            );

          })}

        </div>

        <p className="combined-skills-note">
          Continuously learning, improving and applying
          technical knowledge through hands-on projects
          and practical problem-solving.
        </p>

      </div>
    </section>
  );
}

export default Skills;
