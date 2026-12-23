import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { hero, profile, ui } from "../data.js";
import AnimatedBackground from "./AnimatedBackground.jsx";
import CursorGlow from "./CursorGlow.jsx";
import ScrollIndicator from "./ScrollIndicator.jsx";

export default function Hero() {
  const [currentKeyword, setCurrentKeyword] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentKeyword((prev) => (prev + 1) % hero.rotatingKeywords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const nameWords = profile.name.split(" ");
  const taglineWords = hero.tagline.split(" ");

  return (
    <section className="hero" aria-labelledby="hero-name">
      <AnimatedBackground />
      <CursorGlow />
      <div className="container hero-content">
        <motion.p
          className="badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {hero.badge}
        </motion.p>

        <h1 id="hero-name">
          {nameWords.map((word, i) => (
            <motion.span
              key={i}
              className="word"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2 + i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="role-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {profile.title}
        </motion.p>

        <div className="rotating-keywords" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentKeyword}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {hero.rotatingKeywords[currentKeyword]}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.p
          className="location"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          {profile.location}
        </motion.p>

        <p className="tagline">
          {taglineWords.map((word, i) => (
            <motion.span
              key={i}
              className="word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.3,
                delay: 0.8 + i * 0.03,
              }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </p>

        <motion.div
          className="actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <MagneticButton href="#projects" primary>
            {ui.viewProjects}
            <motion.span
              className="btn-arrow"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </MagneticButton>
          <AnimatedButton href={profile.github} external>
            {ui.github}
          </AnimatedButton>
          <AnimatedButton href={`mailto:${profile.email}`}>
            {ui.emailMe}
          </AnimatedButton>
          <AnimatedButton href={profile.cv} download>
            {ui.downloadCv}
          </AnimatedButton>
        </motion.div>

        <ScrollIndicator />
      </div>
    </section>
  );
}

function MagneticButton({ href, primary, external, download, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      className={primary ? "btn btn-primary" : "btn"}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </motion.a>
  );
}

function AnimatedButton({ href, external, download, children }) {
  return (
    <motion.a
      className="btn"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {children}
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </motion.a>
  );
}
