'use client'

import { useProgress } from '@react-three/drei'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
    const { progress, active } = useProgress()
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        if (!active && progress === 100) {
            const t = setTimeout(() => setVisible(false), 600)
            return () => clearTimeout(t)
        }
    }, [active, progress])

    if (!visible) return null

    const done = !active && progress === 100

    return (
        <div
            style={{ transition: 'opacity 0.6s ease' }}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl ${done ? 'opacity-0' : 'opacity-100'}`}
        >
            <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-br from-white/15 via-white/8 to-transparent border border-white/20 px-12 py-10 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10">
                <p className="text-white/60 text-sm tracking-widest uppercase">Loading</p>
                <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                        className="h-full bg-[#86f7a2] rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-[#86f7a2] text-2xl font-bold">{Math.round(progress)}%</p>
            </div>
        </div>
    )
}
