import React, {useRef, useEffectz} from 'react';
import {useFrame} from "@react-three/fiber";
import {Environment, PerspectiveCamera} from "@react-three/drei";
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { Monitors } from './Monitors';

const Scene = () => {
    return (
        <>
            <PerspectiveCamera fov={45} near={.1} far={1000} makeDefault position={[0.4, 4, 20]} />
            {/*KONTROLA OSWIETLENIA*/}
            <directionalLight position={[5, 5, 5]} intensity={1} color="#616964" />
            <Monitors />
            {/*<axesHelper args={[5]} />*/}
        </>
    )
};

export default Scene;