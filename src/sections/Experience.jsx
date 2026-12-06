
import { motion } from "framer-motion";

import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  FileText
} from "lucide-react";

import SectionTitle from "../components/SectionTitle.jsx";
import { experienceData } from "../data/portfolioData.js";

function Experience() {

  const experiences = experienceData.filter(
    (item) => item.visible
  );

  return (
    <section
      id="experience"
      className="portfolio-section experience-section"
    >

      <div className="section-container">

        <SectionTitle
          subtitle="PRACTICAL LEARNING"
          title="Internships & Experience"
          description="Technical learning, virtual internships and professional development opportunities."
        />

        <div className="experience-timeline">

          {experiences.map((item, index) => (

            <motion.article
              key={item.id}
              className="experience-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
            >

              <div className="experience-icon">
                <Briefcase size={30} />
              </div>

              <div className="experience-content">

                <span
                  className={`experience-status ${
                    item.status === "Offer Received"
                      ? "offer-status"
                      : ""
                  }`}
                >
                  {item.status}
                </span>

                <h3>{item.role}</h3>

                <h4>{item.organization}</h4>

                <p className="experience-type">
                  {item.type}
                </p>

                <div className="experience-duration">
                  <CalendarDays size={17} />
                  {item.duration}
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                {item.responsibilities.length > 0 && (
                  <div className="experience-responsibilities">

                    {item.responsibilities.map((task) => (
                      <div
                        key={task}
                        className="responsibility-item"
                      >
                        <CheckCircle2 size={17} />
                        <span>{task}</span>
                      </div>
                    ))}

                  </div>
                )}

                <div className="project-technologies">

                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="project-tech-tag"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {item.certificate && (
                  <a
                    href={item.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-btn"
                  >
                    <FileText size={18} />
                    View Certificate
                  </a>
                )}

              </div>

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;
