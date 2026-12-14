"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, useGLTF } from "@react-three/drei";

type DudyModelProps = {
    onReady: () => void;
};

function DudyModel({ onReady }: DudyModelProps) {
    const { scene } = useGLTF("/assets/3D/dudy.glb");

    useEffect(() => {
        onReady();
    }, [onReady]);

    return (
        <Center>
            <group rotation={[0, 0.18, 0]}>
                <primitive object={scene} />
            </group>
        </Center>
    );
}

export default function DudyCanvas({ onReady }: DudyModelProps) {
    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 35 }}
            dpr={1}
            frameloop="demand"
            gl={{ antialias: false, powerPreference: "low-power" }}
        >
            <ambientLight intensity={1.5} />
            <directionalLight position={[4, 5, 5]} intensity={2} />
            <Suspense fallback={null}>
                <Bounds fit clip margin={1.2}>
                    <DudyModel onReady={onReady} />
                </Bounds>
            </Suspense>
        </Canvas>
    );
}

function NotFoundAsset() {
    const { scene } = useGLTF("/assets/3D/404-page.glb");

    return (
        <Center>
            <primitive object={scene} />
        </Center>
    );
}

export function NotFoundCanvas() {
    return (
        <Canvas
            camera={{ position: [-30, 5, 5], fov: 35 }}
            dpr={1}
            frameloop="demand"
            gl={{ antialias: false, powerPreference: "low-power" }}
        >
            <ambientLight intensity={1.5} />
            <directionalLight position={[4, 5, 5]} intensity={2} />
            <Suspense fallback={null}>
                <Bounds fit clip margin={0.9}>
                    <NotFoundAsset />
                </Bounds>
            </Suspense>
        </Canvas>
    );
}