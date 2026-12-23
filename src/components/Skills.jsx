import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { sectionTitles, skillGroups } from "../data.js";

function groupId(name) {
  return `skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="section"
      ref={sectionRef}
      aria-labelledby="skills-title"
    >
      <div className="container">
        <motion.h2
          id="skills-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {sectionTitles.skills}
          <motion.span
            className="heading-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.h2>

        <motion.div
          className="skill-groups"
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
          {skillGroups.map((group) => {
            const id = groupId(group.name);
            return (
              <motion.div
                className="skill-group"
                key={group.name}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <h3 id={id}>{group.name}</h3>
                <motion.ul
                  className="chips"
                  aria-labelledby={id}
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.04,
                      },
                    },
                  }}
                >
                  {group.items.map((item) => (
                    <motion.li
                      className="chip"
                      key={item}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                      whileHover={{ y: -2, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
