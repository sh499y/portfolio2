'use client'

import { createContext, useContext, useState } from 'react'
import { translations } from '@/lib/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState('pl')
    const t = translations[lang]
    const toggle = () => setLang((l) => (l === 'pl' ? 'en' : 'pl'))

    return (
        <LanguageContext.Provider value={{ lang, toggle, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    return useContext(LanguageContext)
}
