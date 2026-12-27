import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Bug,
  CheckCircle,
  Database,
  ListChecks,
  Plug,
  Terminal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { profile } from "../data.js";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../i18n/translations.js";

const orbitIcons = [
  { Icon: Bug, startAngle: 0, radius: 160, speed: 20 },
  { Icon: CheckCircle, startAngle: 60, radius: 160, speed: 20 },
  { Icon: Terminal, startAngle: 120, radius: 160, speed: 20 },
  { Icon: Plug, startAngle: 180, radius: 160, speed: 20 },
  { Icon: Database, startAngle: 240, radius: 160, speed: 20 },
  { Icon: ListChecks, startAngle: 300, radius: 160, speed: 20 },
];

export default function HeroNew() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const nameWords = profile.name.split(" ");
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const touchQuery = window.matchMedia("(hover: none)");

    setIsMobile(mobileQuery.matches);
    setIsTouch(touchQuery.matches);

    const onMobileChange = () => setIsMobile(mobileQuery.matches);
    const onTouchChange = () => setIsTouch(touchQuery.matches);

    mobileQuery.addEventListener("change", onMobileChange);
    touchQuery.addEventListener("change", onTouchChange);

    return () => {
      mobileQuery.removeEventListener("change", onMobileChange);
      touchQuery.removeEventListener("change", onTouchChange);
    };
  }, []);

  return (
    <section className="hero-new">
      <div className="container-new">
        <div className="hero-grid">
          {/* Left Column */}
          <div className="hero-left">
            <PortraitWithTilt isTouch={isTouch} isMobile={isMobile} />
            <motion.p
              className="portrait-tagline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              {t.hero.tagline}
            </motion.p>
          </div>

          {/* Right Column */}
          <div className="hero-right">
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {t.hero.eyebrow}
            </motion.p>

            <h1 className="hero-name">
              {nameWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + i * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  {word}{" "}
                </motion.span>
              ))}
            </h1>

            <motion.div
              className="hero-role-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <p className="hero-role">{profile.title}</p>
              <motion.div
                className="role-underline"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              />
            </motion.div>

            <motion.div
              className="hero-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              {t.hero.intro.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <div className="social-icons">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="GitHub profile"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="social-btn"
                  aria-label="Email contact"
                >
                  <HiOutlineMail size={22} />
                </a>
              </div>

              <div className="cta-buttons">
                <MagneticButton href="#projects" primary>
                  {t.ui.viewProjects}
                </MagneticButton>
                <MagneticButton href={profile.cv} download>
                  {t.ui.downloadCv}
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div
              className="availability-badge"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.5 }}
            >
              <span className="availability-dot" />
              {t.hero.availability}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortraitWithTilt({ isTouch, isMobile }) {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 150,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 150,
    damping: 30,
  });

  const handleMouseMove = (e) => {
    if (!ref.current || isTouch || isMobile) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="portrait-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        className="portrait-wrapper"
        style={
          isTouch || isMobile
            ? {}
            : {
                rotateX,
                rotateY,
              }
        }
      >
        <div className="orbit-ring" />
        <div className="orbit-ring-dash" />

        <img
          src={profile.avatar}
          alt={`Portrait of ${profile.name}`}
          className="portrait-image"
          loading="eager"
        />

        {orbitIcons.map(({ Icon, startAngle, radius, speed }, i) => (
          <motion.div
            key={i}
            className="orbit-icon"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
            style={{
              "--orbit-radius": `${radius}px`,
              "--orbit-speed": `${speed}s`,
              "--start-angle": `${startAngle}deg`,
            }}
          >
            <div className="orbit-icon-inner">
              <Icon size={16} strokeWidth={2} />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function MagneticButton({ href, primary, download, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      className={primary ? "cta-btn cta-btn-primary" : "cta-btn cta-btn-outline"}
      href={href}
      download={download}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {children}
    </motion.a>
  );
}
