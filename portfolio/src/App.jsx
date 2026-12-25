import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Showcase from './components/Showcase';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        <Showcase />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
