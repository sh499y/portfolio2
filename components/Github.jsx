'use client'

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Github() {
    const { t } = useLanguage()

    return (
        <section id="github" className="flex flex-col items-center gap-6 py-16 sm:py-20 my-16 sm:my-24 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
            <Image
                src="/github.png"
                alt="Profile Github"
                width={150}
                height={150}
                className="rounded-full w-28 h-28 sm:w-[150px] sm:h-[150px] object-cover"
            />
            <h2 className="text-3xl sm:text-4xl font-bold">sh499y</h2>
            <a
                href="https://github.com/sh499y"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 sm:mt-8 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 ring-1 ring-inset ring-white/10"
            >
                {t.github.cta}
            </a>
        </section>
    );
}
