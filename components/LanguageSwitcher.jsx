'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageSwitcher() {
    const { lang, toggle } = useLanguage()

    return (
        <button
            onClick={toggle}
            className="fixed top-4 right-4 z-40 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl px-4 py-2 text-bg text-[#86f7a2] hover:bg-white/20 hover:border-white/40 transition-all duration-300 ring-1 ring-inset ring-white/10"
        >
            {lang === 'pl' ? 'EN' : 'PL'}
        </button>
    )
}
