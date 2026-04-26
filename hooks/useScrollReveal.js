import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(ref) {
    useEffect(() => {
        if (!ref.current) return

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ref.current,
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: 'power2.out',
                    force3D: true,
                    scrollTrigger: {
                        trigger: ref.current,
                        start: 'top 88%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, ref)

        return () => ctx.revert()
    }, [])
}
