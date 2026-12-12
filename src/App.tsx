import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import About from "./components/About";
import Highlights from "./components/Highlights";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Contact />
      <BackToTop />
    </div>
  );
}
