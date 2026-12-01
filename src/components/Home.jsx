import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import Footer from "./Footer";
import { useScrollToHash } from "../hooks/useScrollToHash";

// Página principal: todas las secciones en una sola pantalla larga.
export default function Home() {
  useScrollToHash();

  return (
    <>
      <Header />
      <main className="pt-6">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
