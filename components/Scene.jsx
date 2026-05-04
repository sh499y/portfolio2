import React from 'react';
import {PerspectiveCamera} from "@react-three/drei";

import { Monitors } from './Monitors';

const Scene = () => {
    return (
        <>
            <PerspectiveCamera fov={45} near={.1} far={1000} makeDefault position={[0.4, 4, 20]} />
            {/*KONTROLA OSWIETLENIA*/}
            <directionalLight position={[5, 5, 5]} intensity={1} color="#9a9c9b" />
            <Monitors />
            {/*<axesHelper args={[5]} />*/}
        </>
    )
};

export default Scene;