'use client'

import { useEffect, useRef } from 'react'

import Background from "@/components/Background";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Github from "@/components/Github";
import Contact from "@/components/Contact";
import PixelBackground from "../components/PixelBackground";
import LoadingScreen from "../components/LoadingScreen";
import LanguageSwitcher from "../components/LanguageSwitcher";



const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Błażej Pawlaczyk",
  url: "https://www.blazejpawlaczyk.xyz",
  email: "pawlaczykblazej@gmail.com",
  jobTitle: "Web Developer",
  description:
    "Web Developer z doświadczeniem w React, Next.js, Python i Django. Staże we Włoszech i Hiszpanii.",
  sameAs: ["https://github.com/sh499y"],
  knowsAbout: ["React", "Next.js", "JavaScript", "Python", "Django", "Docker"],
};

export default function Home() {
  return (
      <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <LoadingScreen />
          <LanguageSwitcher />
          <PixelBackground />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="h-screen" />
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
