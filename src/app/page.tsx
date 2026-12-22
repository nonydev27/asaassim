import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Highlights from "@/components/sections/Highlights";
import Contact from "@/components/sections/Contact";
import SkillMarquee from "@/components/hero/SkillMarquee";
import Spotlight from "@/components/ui/Spotlight";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SkillMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Highlights />
        <Contact />
      </main>
      <Footer />
      <Spotlight />
    </>
  );
}
