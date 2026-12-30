import ThemeToggle from '../components/ui/ThemeToggle';
import Footer from '../components/layout/Footer';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Research from '../components/sections/Research';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <main>
        <About />
        <Projects />
        <Education />
        <Skills />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
