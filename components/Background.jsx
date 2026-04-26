'use client'

import {Canvas} from '@react-three/fiber'
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Scene from './Scene'

export default function Background() {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
            <Canvas gl={{ alpha: true }} style={{height: '100vh', width: '100vw'}}>
                <Scene />
            </Canvas>
        </div>

    )
}