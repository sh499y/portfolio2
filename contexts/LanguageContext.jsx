'use client'

import { createContext, useContext, useState } from 'react'
import { translations } from '@/lib/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('lang')
            if (saved === 'pl' || saved === 'en') return saved
        }
        return 'pl'
    })
    const t = translations[lang]
    const toggle = () => setLang((l) => {
        const next = l === 'pl' ? 'en' : 'pl'
        localStorage.setItem('lang', next)
        return next
    })

    return (
        <LanguageContext.Provider value={{ lang, toggle, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    return useContext(LanguageContext)
}
