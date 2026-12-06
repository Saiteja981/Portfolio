
import { motion } from "framer-motion";

import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Target,
  MapPin
} from "lucide-react";

import SectionTitle from "../components/SectionTitle.jsx";
import { aboutData } from "../data/portfolioData.js";

const highlights = [
  {
    id: 1,
    title: "Academic Journey",
    description: "B.Tech in Computer Science & Engineering",
    detail: "2024 - 2028",
    icon: GraduationCap
  },
  {
    id: 2,
    title: "Development Focus",
    description: "Full Stack & Software Development",
    detail: "Building practical applications",
    icon: Code2
  },
  {
    id: 3,
    title: "Technical Interests",
    description: "Artificial Intelligence & Machine Learning",
    detail: "Exploring intelligent systems",
    icon: BrainCircuit
  },
  {
    id: 4,
    title: "Career Aspirations",
    description: "Software Engineering & Innovation",
    detail: "Open to internships",
    icon: Target
  }
];

function About() {
  return (
    <section
      id="about"
      className="portfolio-section about-section"
    >
      <div className="section-container">

        <SectionTitle
          subtitle="GET TO KNOW ME"
          title="About Me"
          description="A curious learner, creative problem solver and aspiring software engineer."
        />

        <div className="about-enhanced-grid">

          {/* Left Side - About Content */}

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h3>Who am I?</h3>

            <p>{aboutData.introduction}</p>

            <p>{aboutData.description}</p>

            <p>{aboutData.journey}</p>

            {/* Career Objective */}

            <div className="career-goal">

              <div className="career-goal-icon">
                <Target size={26} />
              </div>

              <div>
                <h4>Career Objective</h4>
                <p>{aboutData.goal}</p>
              </div>

            </div>

            {/* Location */}

            <div className="about-location">
              <MapPin size={19} />
              <span>{aboutData.location}</span>
            </div>

          </motion.div>

          {/* Right Side - Highlight Cards */}

          <div className="about-enhanced-highlights">

            {highlights.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.article
                  key={item.id}
                  className="highlight-card enhanced-highlight"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                  whileHover={{ y: -6 }}
                >

                  <div className="enhanced-highlight-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span className="highlight-detail">
                    {item.detail}
                  </span>

                </motion.article>
              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
