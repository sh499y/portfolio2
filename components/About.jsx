'use client'

import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-12 sm:py-16 my-16 sm:my-24 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{t.about.title}</h2>
      <p className="text-base sm:text-lg leading-relaxed">{t.about.text}</p>
    </section>
  );
}
