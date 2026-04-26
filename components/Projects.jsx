'use client'

import { useLanguage } from "@/contexts/LanguageContext";

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-12 sm:py-16 my-16 sm:my-24 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{t.projects.title}</h2>
      <div className="flex flex-col gap-4 sm:gap-6">
        {t.projects.items.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="backdrop-blur-sm bg-white/5 border border-white/15 rounded-2xl p-4 sm:p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-300"
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-sm sm:text-base">{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
