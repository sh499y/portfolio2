'use client'

import PixelBlast from './PixelBlast';


export default function PixelBackground() {
    return (
        <>
            <div style={{top: 0, left: 0,margin: 0, padding: 0, width: '100vw', height: '100vh', position: 'fixed', zIndex: -2 }}>
                <PixelBlast
                    variant="square"
                    pixelSize={4}
                    color="#747977"
                    patternScale={5}
                    patternDensity={1}
                    pixelSizeJitter={0}
                    enableRipples
                    rippleSpeed={0.4}
                    rippleThickness={0.12}
                    rippleIntensityScale={1.5}
                    liquid={false}
                    liquidStrength={0.12}
                    liquidRadius={1.2}
                    liquidWobbleSpeed={5}
                    speed={0.5}
                    edgeFade={0}
                    transparent
                />
            </div>
        </>
    )
}