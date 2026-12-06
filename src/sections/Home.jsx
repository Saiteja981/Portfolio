import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData.js";
import ParticleBackground from "../components/ParticleBackground.jsx";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Mail,
  Download,
  ArrowUpRight,
  ChevronDown
} from "lucide-react";

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex];

    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < currentRole.length) {
          setText(currentRole.substring(0, text.length + 1));
        } else {
          setDeleting(true);
        }
      } else {
        if (text.length > 0) {
          setText(text.substring(0, text.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((roleIndex + 1) % personalInfo.roles.length);
        }
      }
    }, !deleting && text === currentRole ? 1800 : deleting ? 40 : 85);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  const socialLinks = [
    {
      name: "GitHub",
      url: personalInfo.github,
      icon: FaGithub
    },
    {
      name: "LinkedIn",
      url: personalInfo.linkedin,
      icon: FaLinkedin
    },
    {
      name: "Email",
      url: personalInfo.email ? `mailto:${personalInfo.email}` : "",
      icon: Mail
    }
  ];

  return (
    <section id="home" className="hero">
      <ParticleBackground />

      <div className="hero-grid"></div>
      <div className="glow glow-purple"></div>
      <div className="glow glow-blue"></div>

      <div className="hero-container">
        {/* Left Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            {personalInfo.availability}
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-name">{personalInfo.name}</h1>

          <h2 className="typing-text">
            {text}
            <span className="cursor">|</span>
          </h2>

          <p className="hero-description">
            Passionate Computer Science student focused on building innovative
            and practical software solutions. Interested in Full Stack
            Development, Artificial Intelligence, and Data Analytics, with a
            strong desire to create impactful real-world applications and
            continuously improve technical skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View Projects
              <ArrowUpRight size={19} />
            </a>

            <a
              href={personalInfo.resume}
              download
              className="secondary-btn"
            >
              <Download size={19} />
              Download Resume
            </a>
          </div>

          <div className="social-links">
            {socialLinks
              .filter((link) => link.url)
              .map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target={link.name === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    title={link.name}
                  >
                    <Icon size={23} />
                  </a>
                );
              })}
          </div>
        </motion.div>

        {/* Right Profile Section */}
        <motion.div
          className="profile-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="profile-wrapper">

            <div className="profile-image">
              {!photoError ? (
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div className="profile-fallback">
                  {personalInfo.initials}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to about section"
      >
        <span>Scroll Down</span>
        <ChevronDown size={23} />
      </a>
    </section>
  );
}

export default Home;  