const skills = [
  "React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap",
  "Python", "Django", "Node.js", "PHP", "SQL", "REST API", "Git", "Docker", "Linux",
  "WordPress", "LangChain",
];

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 my-16 sm:my-24 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 px-6 shadow-lg">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Skille</h2>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {skills.map((skill) => (
          <span key={skill} className="border border-white px-4 py-2 text-sm">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
