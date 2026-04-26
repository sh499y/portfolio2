import Background from "@/components/Background";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Github from "@/components/Github";
import Contact from "@/components/Contact";
import PixelBackground from "../components/PixelBackground";
import LoadingScreen from "../components/LoadingScreen";


export default function Home() {
  return (
      <>
          <LoadingScreen />
          <PixelBackground />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Github />
            <Contact />
            <Background />

        </main>
      </>
  );
}
