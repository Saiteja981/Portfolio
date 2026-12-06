
import { useState, useEffect } from "react";

function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    let frameId = null;

    const updateActiveSection = () => {
      const sections =
        document.querySelectorAll("main section[id]");

      const scrollPosition = window.scrollY + 150;

      let currentSection = "home";

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          currentSection = section.id;
        }
      });

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (reachedBottom && sections.length > 0) {
        currentSection =
          sections[sections.length - 1].id;
      }

      setActiveSection(currentSection);
      frameId = null;
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(
          updateActiveSection
        );
      }
    };

    updateActiveSection();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return activeSection;
}

export default useActiveSection;
