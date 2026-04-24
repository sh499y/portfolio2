import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{projects.heading}</h2>
      <div className="flex flex-col gap-4 sm:gap-6">
        {projects.list.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white p-4 sm:p-6 hover:bg-white/5"
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-sm sm:text-base text-gray-400">{project.description}</p>
          </a>
        ))}
      </div>
      <a
        href={projects.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-6 sm:mt-8 text-gray-400 underline"
      >
        Zobacz więcej na GitHub →
      </a>
    </section>
  );
}
