import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "../hooks/useLanguage.js";
import { useTheme } from "../hooks/useTheme.js";
import { getTranslation, translations } from "../i18n/translations.js";

export default function HeaderNew({ activeId }) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  const t = translations[language];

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
            {Object.keys(t.nav).map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className={activeId === key ? "nav-link active" : "nav-link"}
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            {/* Language Toggle */}
            <button
              type="button"
              className="language-switch"
              onClick={toggleLanguage}
              aria-label={language === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}
            >
              <motion.span
                key={language}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="language-label"
              >
                {language === "en" ? "EN" : "VI"}
              </motion.span>
            </button>

            {/* Theme Toggle */}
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
        </div>
      </motion.header>

      <div className="breadcrumb">
        <div className="container-new">
          <span className="breadcrumb-text">{t.breadcrumb}</span>
        </div>
      </div>
    </>
  );
}
