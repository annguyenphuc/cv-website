import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { about, sectionTitles } from "../data.js";

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="section"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      <div className="container">
        <motion.h2
          id="about-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {sectionTitles.about}
          <motion.span
            className="heading-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.h2>

        <motion.p
          className="about-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {about}
        </motion.p>
      </div>
    </section>
  );
}
