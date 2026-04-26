import React, { useRef, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function Monitors(props) {
    const { nodes, materials } = useGLTF('/psx_low-poly_televisions.glb')
    const groupRef = useRef()

    useEffect(() => {
        if (!groupRef.current) return

        // obrót o 45° po osi X przy scrollowaniu
        gsap.to(groupRef.current.rotation, {
            x: Math.PI / 4,
            scrollTrigger: {
                trigger: document.body,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
            }
        })
    }, [])

    return (
        <group ref={groupRef} scale={[5,5,5]} {...props} dispose={null}>
            <group rotation={[-Math.PI / 2, 0, -Math.PI / 2]} scale={0.897}>
                <group rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
                    <group
                        position={[-35.161, 88.797, 42.263]}
                        rotation={[-Math.PI / 2, 0, -0.226]}
                        scale={100}>
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVBlack_TVBlack_0.geometry}
                            material={materials.TVBlack}
                        />
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVBlackScreen_CRTTVSCREEN_0.geometry}
                            material={materials.CRTTVSCREEN}
                        />
                    </group>
                    <group
                        position={[-31.242, -0.4, 38.214]}
                        rotation={[-Math.PI / 2, 0, -0.165]}
                        scale={100}>
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVBox_TVBox_0.geometry}
                            material={materials.TVBox}
                        />
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVBoxScreen_CRTTVSCREEN001_0.geometry}
                            material={materials['CRTTVSCREEN.001']}
                        />
                    </group>
                    <group position={[-44.801, -0.4, -57.14]} rotation={[-Math.PI / 2, 0, 0.262]} scale={100}>
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVGrey_TVGray_0.geometry}
                            material={materials.TVGray}
                        />
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVGreyScreen_CRTTVSCREEN4_0.geometry}
                            material={materials.CRTTVSCREEN4}
                        />
                    </group>
                    <group
                        position={[-31.365, 80.6, -62.803]}
                        rotation={[-Math.PI / 2, 0, 0.506]}
                        scale={100}>
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVYellow_TVYellow_0.geometry}
                            material={materials.TVYellow}
                        />
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.TVYellowScreens_CRTTVSCREEN002_0.geometry}
                            material={materials['CRTTVSCREEN.002']}
                        />
                    </group>
                </group>
            </group>
        </group>
    )
}

useGLTF.preload('/psx_low-poly_televisions.glb')
