
import {
  useState,
  useEffect,
  useRef
} from "react";

import {
  motion,
  AnimatePresence
} from "framer-motion";

import {
  X,
  ExternalLink,
  CheckCircle2,
  FolderCode,
  Lightbulb,
  Target
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projectsData, personalInfo } from "../data/portfolioData.js";

// Project Details Popup
function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current.close();
        }
      }}
    >

      <div className="project-modal-content">

        {/* Close Button */}
        <button
          type="button"
          className="modal-close"
          aria-label="Close project details"
          onClick={() => dialogRef.current.close()}
        >
          <X size={24} />
        </button>

        <span className="project-category">
          {project.category}
        </span>

        <h2
          id="project-modal-title"
          className="gradient-text"
        >
          {project.name}
        </h2>

        <h3>{project.title}</h3>

        <p className="modal-description">
          {project.description}
        </p>

        {/* Problem Statement */}
        <div className="modal-section">

          <h4>
            <Target size={22} />
            Problem Statement
          </h4>

          <p>{project.problem}</p>

        </div>

        {/* Proposed Solution */}
        <div className="modal-section">

          <h4>
            <Lightbulb size={22} />
            Proposed Solution
          </h4>

          <p>{project.solution}</p>

        </div>

        {/* Project Features */}
        <div className="modal-section">

          <h4>
            <CheckCircle2 size={22} />
            Project Features
          </h4>

          <div className="modal-features">

            {project.features.map((feature) => (
              <div
                key={feature}
                className="modal-feature"
              >
                <CheckCircle2 size={17} />
                <span>{feature}</span>
              </div>
            ))}

          </div>

        </div>

        {/* Technologies */}
        {project.technologies.length > 0 && (
          <div className="modal-section">

            <h4>
              <FolderCode size={22} />
              Technology Stack
            </h4>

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

          </div>
        )}

        {/* External Links */}
        <div className="modal-actions">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              <FaGithub size={19} />
              View Source Code
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          )}

        </div>

      </div>

    </dialog>
  );
}

// Main Projects Section
function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const categories = [
    "All",
    ...new Set(
      projectsData.map((project) => project.category)
    )
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter(
          (project) =>
            project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="portfolio-section projects-section"
    >

      <div className="section-container">

        <SectionTitle
          subtitle="MY DEVELOPMENT WORK"
          title="Featured Projects"
          description="A collection of my projects exploring software development, artificial intelligence and real-world problem-solving."
        />

        {/* Project Filters */}
        <div
          className="project-filters"
          aria-label="Filter projects"
        >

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

        {/* Project Cards */}
        <motion.div
          layout
          className="projects-grid"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project, index) => (

              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewDetails={setSelectedProject}
              />

            ))}

          </AnimatePresence>

        </motion.div>

        {/* GitHub Profile Button */}
        {personalInfo.github && (
          <div className="more-projects">

            <p>
              Explore more of my development work on GitHub.
            </p>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              <FaGithub size={20} />
              View All Projects
              <ExternalLink size={16} />
            </a>

          </div>
        )}

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </section>
  );
}

export default Projects;
