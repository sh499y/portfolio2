import Image from "next/image";

export default function Github() {
    return (
        <section id="github" className="flex flex-col items-center gap-6 py-16 sm:py-20 my-16 sm:my-24 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 px-6 shadow-lg">
            <Image
                src="/github.png"
                alt="Profile Github"
                width={150}
                height={150}
                className="rounded-full w-28 h-28 sm:w-[150px] sm:h-[150px] object-cover"
            />
            <h1 className="text-3xl sm:text-4xl font-bold">sh499y</h1>
            <a
                href="https://github.com/sh499y"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 sm:mt-8 text-gray-400 underline"
            >
                Zobacz więcej na GitHub →
            </a>
        </section>
    );
}