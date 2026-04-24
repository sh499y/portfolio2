import { contact } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{contact.heading}</h2>
      <div className="flex flex-col gap-3 text-base sm:text-lg">
        <a href={`mailto:${contact.email}`} className="text-gray-300 underline">
          {contact.email}
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 underline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
