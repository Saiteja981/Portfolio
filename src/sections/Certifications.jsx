
import { useState } from "react";

import SectionTitle from "../components/SectionTitle.jsx";
import CertificateCard from "../components/CertificateCard.jsx";
import { certificationsData } from "../data/portfolioData.js";

function Certifications() {

  const [activeFilter, setActiveFilter] = useState("All");

  const certificates = certificationsData.filter(
    (item) => item.earned
  );

  const categories = [
    "All",
    ...new Set(
      certificates.map((item) => item.category)
    )
  ];

  const filteredCertificates =
    activeFilter === "All"
      ? certificates
      : certificates.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section
      id="certifications"
      className="portfolio-section certifications-section"
    >
      <div className="section-container">

        <SectionTitle
          subtitle="CONTINUOUS LEARNING"
          title="Certifications"
          description="Recognized courses and technical credentials that demonstrate my commitment to continuous learning."
        />

        <div className="project-filters">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeFilter === category}
              className={`filter-btn ${
                activeFilter === category
                  ? "active-filter"
                  : ""
              }`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="certificates-grid">

          {filteredCertificates.map((item, index) => (
            <CertificateCard
              key={item.id}
              certificate={item}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;
