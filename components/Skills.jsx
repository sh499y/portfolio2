import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{skills.heading}</h2>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {skills.list.map((skill) => (
          <span
            key={skill}
            className="border border-white px-4 py-2 text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
