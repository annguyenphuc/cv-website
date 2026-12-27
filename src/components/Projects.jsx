import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../i18n/translations.js";

export default function Projects() {
  const { language } = useLanguage();
  const t = translations[language];
  const projects = t.projects;
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="section-new"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <div className="container-new">
        <motion.h2
          id="projects-title"
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {t.sections.projects}
        </motion.h2>

        <motion.ul
          key={`projects-${language}`}
          className="project-list"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
              },
            },
          }}
        >
          {projects.map((project) => (
            <motion.li
              key={project.url}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const { language } = useLanguage();
  const t = translations[language];
  
  return (
    <article className="project-card">
      <div className="project-top">
        <h3>{project.title}</h3>
        <p className="project-period">{project.period}</p>
      </div>
      <p className="project-role">{t.projectRole}</p>
      <p className="project-summary">{project.summary}</p>

      <motion.ul
        key={`bullets-${language}`}
        className="project-points"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
      >
        {project.bullets.map((bullet) => (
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
        key={`tags-${language}`}
        className="tags"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.05,
            },
          },
        }}
      >
        {project.tags.map((tag) => (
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

      <motion.a
        className="text-link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ x: 4 }}
      >
        {t.ui.viewOnGitHub}
        <span className="link-arrow">→</span>
        <span className="sr-only"> ({project.title}, opens in new tab)</span>
      </motion.a>
    </article>
  );
}
