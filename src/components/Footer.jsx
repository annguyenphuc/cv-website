import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { footer, profile, sectionTitles, ui } from "../data.js";

export default function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  return (
    <footer
      id="contact"
      className="footer"
      ref={footerRef}
      aria-labelledby="contact-title"
    >
      <motion.div
        className="container-new footer-inner"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 id="contact-title" className="sr-only">
          {sectionTitles.contact}
        </h2>
        <p className="copyright">{footer.note}</p>
        <motion.ul
          className="footer-links"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.li
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
          >
            <motion.a
              href={`mailto:${profile.email}`}
              className="footer-link"
              whileHover={{ y: -2 }}
            >
              {profile.email}
            </motion.a>
          </motion.li>
          <motion.li
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
          >
            <motion.a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              whileHover={{ y: -2 }}
            >
              {ui.github}
              <span className="sr-only"> (opens in new tab)</span>
            </motion.a>
          </motion.li>
        </motion.ul>
      </motion.div>
    </footer>
  );
}
