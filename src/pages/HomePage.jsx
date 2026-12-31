import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Toolkit from "../components/Toolkit";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";

function HomePage() {
  return (
    <>
      <main aria-label="Home page content">
        <Hero />
        <About />
      </main>

      <Experience />
      <Projects />
      <Toolkit />
      <Certifications />
      <Contact />
    </>
  );
}

export default HomePage;
