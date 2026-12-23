import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education, sectionTitles } from "../data.js";

export default function Education() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      className="section-new"
      ref={sectionRef}
      aria-labelledby="education-title"
    >
      <div className="container-new">
        <motion.h2
          id="education-title"
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {sectionTitles.education}
        </motion.h2>

        <motion.article
          className="education-block"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3>{education.school}</h3>
          <p className="edu-program">{education.program}</p>
          <p className="edu-meta">
            {education.period}
            <span aria-hidden="true"> · </span>
            {education.detail}
          </p>
          <p className="achievement">{education.achievement}</p>
        </motion.article>
      </div>
    </section>
  );
}
