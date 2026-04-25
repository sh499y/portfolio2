import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center gap-6 py-16 sm:py-20 my-16 sm:my-24 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 px-6 shadow-lg">
      <Image
        src="/profile.png"
        alt="Błażej Pawlaczyk"
        width={150}
        height={150}
        className="rounded-full w-28 h-28 sm:w-[150px] sm:h-[150px] object-cover"
      />
      <h1 className="text-3xl sm:text-4xl font-bold">Błażej Pawlaczyk</h1>
      <p className="text-lg sm:text-xl text-gray-400">Student Informatyki | Web Developer</p>
    </section>
  );
}
