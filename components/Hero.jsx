import Image from "next/image";
import { hero } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center gap-6 py-16 sm:py-20">
      <Image
        src={hero.image}
        alt={hero.name}
        width={150}
        height={150}
        className="rounded-full w-28 h-28 sm:w-[150px] sm:h-[150px] object-cover"
      />
      <h1 className="text-3xl sm:text-4xl font-bold">{hero.name}</h1>
      <p className="text-lg sm:text-xl text-gray-400">{hero.title}</p>
    </section>
  );
}
