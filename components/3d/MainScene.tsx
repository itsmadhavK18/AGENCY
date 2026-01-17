"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { Suspense } from "react";
import Model from "./Model";
import CameraRig from "./CameraRig";

export default function MainScene() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-black">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={1} />

                    <Model />
                    <CameraRig />

                    <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4.5} />
                </Suspense>
            </Canvas>

            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-transparent to-black/80 pointer-events-none" />
        </div>
    );
}
