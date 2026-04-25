export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16 my-16 sm:my-24 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 px-6 shadow-lg">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Kontakt</h2>
      <div className="flex flex-col gap-3 text-base sm:text-lg">
        <a href="mailto:pawlaczykblazej@gmail.com" className="text-gray-300 underline">
          pawlaczykblazej@gmail.com
        </a>
        <a
          href="https://github.com/sh499y"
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
