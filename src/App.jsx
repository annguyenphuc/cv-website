import Activities from "./components/Activities.jsx";
import AmbientBackground from "./components/AmbientBackground.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import HeaderNew from "./components/HeaderNew.jsx";
import HeroNew from "./components/HeroNew.jsx";
import Projects from "./components/Projects.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import SkillsNew from "./components/SkillsNew.jsx";
import { navigation } from "./data.js";
import { useActiveSection } from "./hooks/useActiveSection.js";

export default function App() {
  const activeId = useActiveSection(navigation);

  return (
    <>
      <AmbientBackground />
      <ScrollProgress />
      <a className="skip-link" href="#experience">
        Skip to content
      </a>
      <HeaderNew activeId={activeId} />
      <main>
        <HeroNew />
        <Experience />
        <Projects />
        <SkillsNew />
        <Education />
        <Activities />
      </main>
      <Footer />
    </>
  );
}
