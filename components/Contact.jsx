export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16 my-16 sm:my-24 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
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
