
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

function ThemeToggle() {

  const [theme, setTheme] = useState(() => {

    try {
      return localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }

  });

  useEffect(() => {

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    try {
      localStorage.setItem(
        "portfolio-theme",
        theme
      );
    } catch {
      // Theme still works if storage is unavailable.
    }

  }, [theme]);

  const toggleTheme = () => {

    setTheme((previous) =>
      previous === "dark" ? "light" : "dark"
    );

  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        theme === "dark"
          ? "Light Mode"
          : "Dark Mode"
      }
    >

      {theme === "dark" ? (
        <Sun size={22} />
      ) : (
        <Moon size={22} />
      )}

    </button>
  );
}

export default ThemeToggle;
