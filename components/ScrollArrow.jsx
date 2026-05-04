'use client'

import Image from 'next/image'

export default function ScrollArrow() {
    const handleClick = () => {
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div className="h-screen flex items-center justify-center">
            <button onClick={handleClick} className="animate-bounce cursor-pointer" aria-label="Przewiń do treści">
                <Image src="/arrow-down.svg" alt="" width={48} height={48} />
            </button>
        </div>
    )
}
