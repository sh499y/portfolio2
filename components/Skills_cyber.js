'use client'

import { useLanguage } from "@/contexts/LanguageContext";

const skills = [
    "React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap",
    "Python", "Django", "Node.js", "PHP", "SQL", "REST API", "Git", "Docker", "Linux",
    "WordPress", "LangChain",
];

export default function Skills_cyber() {
    const { t } = useLanguage()

    return (
        <section id="skills" className="py-12 sm:py-16 my-16 sm:my-24 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{t.skills.title}</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {skills.map((skill) => (
                    <span key={skill} className="backdrop-blur-sm bg-white/10 border border-white/25 px-4 py-2 text-sm rounded-xl hover:bg-white/20 transition-colors">
            {skill}
          </span>
                ))}
            </div>
        </section>
    );
}
