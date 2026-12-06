
import { motion } from "framer-motion";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen
} from "lucide-react";

import SectionTitle from "../components/SectionTitle.jsx";
import { educationData } from "../data/portfolioData.js";

function Education() {
  return (
    <section
      id="education"
      className="portfolio-section education-section"
    >

      <div className="section-container">

        <SectionTitle
          subtitle="MY ACADEMIC JOURNEY"
          title="Education"
          description="Building a strong foundation for a career in technology."
        />

        <div className="education-timeline">

          {educationData.map((item, index) => (

            <motion.article
              key={item.id}
              className="education-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
            >

              <div className="education-icon">
                <GraduationCap size={36} />
              </div>

              <div className="education-content">

                <span className="education-status">
                  <span className="status-dot"></span>
                  {item.status}
                </span>

                <h3>{item.degree}</h3>

                <h4>{item.branch}</h4>

                <p className="institution">
                  {item.institution}
                </p>

                <div className="education-meta">

                  <span>
                    <CalendarDays size={17} />
                    {item.duration}
                  </span>

                  <span>
                    <MapPin size={17} />
                    {item.location}
                  </span>

                </div>

                <div className="education-description">
                  <BookOpen size={20} />
                  <p>{item.description}</p>
                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;
