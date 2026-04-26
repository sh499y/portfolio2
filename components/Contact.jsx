'use client'

import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-12 sm:py-16 my-16 sm:my-24 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{t.contact.title}</h2>
      <div className="flex flex-col items-center gap-3 text-base sm:text-lg">
        <a href="mailto:pawlaczykblazej@gmail.com" className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 ring-1 ring-inset ring-white/10">
          pawlaczykblazej@gmail.com
        </a>
        <a
          href="https://github.com/sh499y"
          target="_blank"
          rel="noopener noreferrer"
          className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 ring-1 ring-inset ring-white/10"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
