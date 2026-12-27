import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { activityPhotos } from "../data.js";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../i18n/translations.js";
import PhotoGallery from "./PhotoGallery.jsx";

export default function Activities() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="activities"
      className="section-new section-quiet"
      ref={sectionRef}
      aria-labelledby="activities-title"
    >
      <div className="container-new">
        <motion.h2
          id="activities-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {t.sections.activities}
        </motion.h2>

        <motion.ul
          key={`activities-${language}`}
          className="activity-list"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
              },
            },
          }}
        >
          {t.activities.map((item) => (
            <motion.li
              key={item}
              variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              {item}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="activity-gallery-section"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="gallery-title">{t.activityGallery.title}</h3>
          <PhotoGallery photos={activityPhotos} />
        </motion.div>
      </div>
    </section>
  );
}
