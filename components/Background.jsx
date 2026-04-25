'use client'

import {Canvas} from '@react-three/fiber'
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Scene from './Scene'

export default function Background() {
    return (
        <Canvas>
            <Scene />
        </Canvas>
    )
}