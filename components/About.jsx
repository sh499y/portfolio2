import { about } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{about.heading}</h2>
      <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{about.text}</p>
    </section>
  );
}
