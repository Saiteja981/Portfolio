
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import {
  ExternalLink,
  ArrowUpRight,
  FolderCode,
  Star
} from "lucide-react";

function ProjectCard({ project, index, onViewDetails }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      className="project-card"
      style={{ "--project-accent": project.color }}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.12
      }}
      whileHover={{ y: -8 }}
    >

      {/* Project Screenshot */}
      <div className="project-image-wrapper">

        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.name} project screenshot`}
            className="project-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-image-fallback">
            <FolderCode size={65} />
            <h3>{project.name}</h3>
          </div>
        )}

        <div className="project-image-overlay"></div>

        {project.featured && (
          <span className="featured-label">
            <Star size={13} />
            Featured
          </span>
        )}

      </div>

      {/* Project Information */}
      <div className="project-content">

        <span className="project-category">
          {project.category}
        </span>

        <h3 className="project-name">
          {project.name}
        </h3>

        <h4 className="project-title">
          {project.title}
        </h4>

        <p className="project-description">
          {project.description}
        </p>

        {/* Technology Stack */}
        <div className="project-technologies">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="project-tech-tag"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* Project Actions */}
        <div className="project-actions">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <FaGithub size={18} />
              Code
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}

          <button
            type="button"
            className="project-details-btn"
            onClick={() => onViewDetails(project)}
          >
            Details
            <ArrowUpRight size={17} />
          </button>

        </div>

      </div>

    </motion.article>
  );
}

export default ProjectCard;
