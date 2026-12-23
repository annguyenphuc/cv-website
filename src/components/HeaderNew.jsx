import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navigation } from "../data.js";
import { useTheme } from "../hooks/useTheme.js";

export default function HeaderNew({ activeId }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`header-new ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container-new header-bar-new">
          <div className="header-logo">PHUC_AN // QC</div>

          <nav className="header-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "nav-link active" : "nav-link"}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="theme-switch"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <motion.div
              className="switch-track"
              animate={{ backgroundColor: theme === "dark" ? "#2a2a2a" : "#e5e5e5" }}
            >
              <motion.div
                className="switch-thumb"
                animate={{ x: theme === "dark" ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                {theme === "dark" ? "🌙" : "☀️"}
              </motion.div>
            </motion.div>
          </button>
        </div>
      </motion.header>

      <div className="breadcrumb">
        <div className="container-new">
          <span className="breadcrumb-text">~/ &gt; home</span>
        </div>
      </div>
    </>
  );
}
