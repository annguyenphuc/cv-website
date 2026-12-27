import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../i18n/translations.js";

export default function Experience() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="section-new"
      ref={sectionRef}
      aria-labelledby="experience-title"
    >
      <div className="container-new">
        <motion.h2
          id="experience-title"
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {t.sections.experience}
        </motion.h2>

        <div className="timeline">
          {t.workExperience.map((item) => (
            <TimelineItem key={item.company} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item }) {
  const { language } = useLanguage();
  const itemRef = useRef(null);
  const lineRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineHeight = useSpring(
    useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
    { stiffness: 100, damping: 30 }
  );

  return (
    <article className="timeline-item" ref={itemRef}>
      <div className="timeline-line-wrapper" ref={lineRef}>
        <motion.div
          className="timeline-line"
          style={{ height: lineHeight }}
          aria-hidden="true"
        />
        <motion.div
          className="timeline-node"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.3,
            type: "spring",
            stiffness: 200,
            damping: 15,
          }}
        >
          <motion.div
            className="timeline-pulse"
            animate={isInView ? { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] } : {}}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>

      <motion.div
        className="timeline-content"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="exp-top">
          <h3>{item.company}</h3>
          <p className="exp-period">{item.period}</p>
        </div>
        <p className="exp-location">{item.location}</p>
        <p className="exp-role">{item.role}</p>

        <motion.ul
          key={`exp-bullets-${language}`}
          className="exp-bullets"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.4,
              },
            },
          }}
        >
          {item.bullets.map((bullet) => (
            <motion.li
              key={bullet}
              variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              {bullet}
            </motion.li>
          ))}
        </motion.ul>

        <motion.ul
          key={`exp-tags-${language}`}
          className="tags"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.05,
                delayChildren: 0.6,
              },
            },
          }}
        >
          {item.tags.map((tag) => (
            <motion.li
              className="tag"
              key={tag}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
            >
              {tag}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </article>
  );
}
