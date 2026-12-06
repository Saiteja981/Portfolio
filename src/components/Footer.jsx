
import {
  Mail,
  ArrowUp,
  ArrowUpRight
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

import { personalInfo } from "../data/portfolioData.js";

function Footer() {

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: personalInfo.github
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: personalInfo.linkedin
    },
    {
      name: "Email",
      icon: Mail,
      href: personalInfo.email
        ? `mailto:${personalInfo.email}`
        : ""
    }
  ];

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-grid">

          {/* About Portfolio */}
          <div className="footer-about">

            <a
              href="#home"
              className="footer-logo gradient-text"
            >
              {personalInfo.name}.
            </a>

            <p>
              Computer Science Engineering student
              passionate about software development,
              artificial intelligence and building
              meaningful technology solutions.
            </p>

            <div className="footer-socials">

              {socialLinks
                .filter((item) => item.href)
                .map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target={
                        item.name === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}

            </div>

          </div>

          {/* Quick Links */}
          <div className="footer-links">

            <h3>Quick Links</h3>

            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Professional Interests */}
          <div className="footer-interests">

            <h3>My Interests</h3>

            <span>Software Development</span>
            <span>Full Stack Development</span>
            <span>Artificial Intelligence</span>
            <span>Machine Learning</span>
            <span>Data Analytics</span>

          </div>

          {/* Contact */}
          <div className="footer-contact">

            <h3>Let's Connect</h3>

            <p>
              Open to internships and
              collaboration opportunities.
            </p>

            <a
              href="#contact"
              className="footer-contact-link"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {currentYear} {personalInfo.name}.
            All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={20} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
