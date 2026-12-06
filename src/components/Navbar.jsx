
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

import {
  Menu,
  X,
  Download
} from "lucide-react";

import {
  motion,
  AnimatePresence
} from "framer-motion";

import {
  personalInfo,
  navLinks
} from "../data/portfolioData.js";

import useActiveSection from "../hooks/useActiveSection.js";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeSection = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1350) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <header
      className={`navbar ${
        scrolled || isOpen
          ? "navbar-scrolled"
          : ""
      }`}
    >

      <nav
        className="nav-container"
        aria-label="Main navigation"
      >

        {/* Logo */}
        <a
          href="#home"
          className="logo"
          onClick={() => setIsOpen(false)}
        >
          &lt;{personalInfo.initials} /&gt;
        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav">

          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.slice(1);

            return (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link ${
                  isActive ? "active-nav-link" : ""
                }`}
                aria-current={
                  isActive ? "location" : undefined
                }
              >
                {link.name}
              </a>
            );
          })}

        </div>

        {/* Resume */}
        {personalInfo.resume && (
          <a
            href={personalInfo.resume}
            download
            className="nav-resume"
          >
            <Download size={16} />
            Resume
          </a>
        )}

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={
            isOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>

      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
          >

            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.slice(1);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    isActive
                      ? "active-mobile-link"
                      : ""
                  }
                  aria-current={
                    isActive ? "location" : undefined
                  }
                >
                  {link.name}
                </a>
              );
            })}

            {personalInfo.resume && (
              <a
                href={personalInfo.resume}
                download
                onClick={() => setIsOpen(false)}
              >
                Download Resume
              </a>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}

export default Navbar;
