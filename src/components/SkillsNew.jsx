import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  Bot,
  Bug,
  ClipboardList,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
  MonitorCheck,
  Plug,
  Send,
  Square,
} from "lucide-react";
import { useRef, useState } from "react";
import { techStack, toolbox } from "../data.js";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../i18n/translations.js";

const iconMap = {
  "clipboard-list": ClipboardList,
  "monitor-check": MonitorCheck,
  plug: Plug,
  bug: Bug,
  database: Database,
  bot: Bot,
};

const brandIconMap = {
  Postman: Send,
  Database: Database,
  Java: Layers,
  Git: GitBranch,
  GitHub: GitBranch,
  Excel: FileSpreadsheet,
  Word: FileText,
  Trello: Square,
};

export default function SkillsNew() {
  const [activeTab, setActiveTab] = useState("capabilities");
  const { language } = useLanguage();
  const t = translations[language];
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-new" ref={sectionRef}>
      <div className="container-new">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">{t.sections.skills}</h2>
          <p className="section-subtitle">{t.sections.skillsSubtitle}</p>
        </motion.div>

        <motion.div
          className="workspace-window"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="window-titlebar">
            <div className="window-controls">
              <span className="window-dot window-dot-red" />
              <span className="window-dot window-dot-yellow" />
              <span className="window-dot window-dot-green" />
            </div>
            <div className="window-path">~/portfolio/skills.workspace</div>
          </div>

          <div className="workspace-content">
            {/* Left Sidebar */}
            <div className="workspace-sidebar">
              <button
                className={`sidebar-tab ${activeTab === "capabilities" ? "active" : ""}`}
                onClick={() => setActiveTab("capabilities")}
              >
                <span className="tab-label">{t.skills.capabilitiesTab}</span>
                <span className="tab-sublabel">{t.skills.capabilitiesSubtab}</span>
                {activeTab === "capabilities" && (
                  <motion.div
                    className="tab-indicator"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
              <button
                className={`sidebar-tab ${activeTab === "toolbox" ? "active" : ""}`}
                onClick={() => setActiveTab("toolbox")}
              >
                <span className="tab-label">{t.skills.toolboxTab}</span>
                <span className="tab-sublabel">{t.skills.toolboxSubtab}</span>
                {activeTab === "toolbox" && (
                  <motion.div
                    className="tab-indicator"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            </div>

            {/* Center Content */}
            <div className="workspace-main">
              <AnimatePresence mode="wait">
                {activeTab === "capabilities" ? (
                  <CapabilitiesTab key="capabilities" language={language} t={t} />
                ) : (
                  <ToolboxTab key="toolbox" language={language} t={t} />
                )}
              </AnimatePresence>
            </div>

            {/* Right Sidebar */}
            <div className="workspace-tech-stack">
              <div className="tech-stack-header">
                <span className="tech-stack-title">{t.skills.techStackTitle}</span>
                <span className="tech-stack-label">{t.skills.techStackLabel}</span>
              </div>
              <motion.div
                className="tech-grid"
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
                {techStack.map((tech) => {
                  const IconComponent = brandIconMap[tech.icon];
                  return (
                    <motion.div
                      key={tech.name}
                      className="tech-tile"
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                      whileHover={{ y: -4, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {IconComponent && <IconComponent size={24} />}
                      <span className="tech-name">{tech.name}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CapabilitiesTab({ language, t }) {
  const capabilities = t.capabilities;
  
  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="tab-content-header">
        <h3 className="content-title">
          <span className="content-number">01</span> {t.skills.capabilitiesTitle}
        </h3>
        <p className="content-description">
          {t.skills.capabilitiesDesc}
        </p>
      </div>

      <motion.div
        className="capability-cards"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {capabilities.map((capability) => {
          const IconComponent = iconMap[capability.icon];
          return (
            <motion.div
              key={capability.id}
              className="capability-card"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="capability-header">
                <div className="capability-icon">
                  {IconComponent && <IconComponent size={18} strokeWidth={2} />}
                </div>
                <div className="capability-title-wrapper">
                  <h4 className="capability-title">{capability.title}</h4>
                  <span className={`capability-badge badge-${capability.badge.toLowerCase()}`}>
                    {capability.badge}
                  </span>
                </div>
              </div>
              <p className="capability-description">{capability.description}</p>
              <div className="capability-chips">
                {capability.chips.map((chip) => (
                  <span key={chip} className="capability-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

function ToolboxTab({ language, t }) {
  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="tab-content-header">
        <h3 className="content-title">
          <span className="content-number">02</span> {t.skills.toolboxTitle}
        </h3>
        <p className="content-description">{t.skills.toolboxDesc}</p>
      </div>

      <motion.div
        className="toolbox-groups"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {Object.entries(toolbox).map(([category, tools]) => (
          <motion.div
            key={category}
            className="toolbox-group"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h4 className="toolbox-category">{category}</h4>
            <div className="toolbox-items">
              {tools.map((tool) => (
                <span key={tool} className="toolbox-item">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
