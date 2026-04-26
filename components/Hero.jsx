'use client'

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="hero" className="flex flex-col items-center gap-6 py-16 sm:py-20 my-16 sm:my-24 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
      <Image
        src="/profile.png"
        alt="Błażej Pawlaczyk"
        width={150}
        height={150}
        className="rounded-full w-28 h-28 sm:w-[150px] sm:h-[150px] object-cover"
      />
      <h1 className="text-3xl sm:text-4xl font-bold">Błażej Pawlaczyk</h1>
      <p className="text-lg sm:text-xl">{t.hero.subtitle}</p>
    </section>
  );
}
