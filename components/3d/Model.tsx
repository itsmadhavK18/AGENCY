"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

export default function Model() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1;
            meshRef.current.rotation.y += delta * 0.15;
        }
    });

    // TODO: Replace with useGLTF hook to load 'model.glb'
    // const { scene } = useGLTF('/model.glb');
    // return <primitive object={scene} ... />

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <TorusKnot ref={meshRef} args={[1, 0.3, 128, 16]} position={[2, 0, 0]}>
                <meshStandardMaterial
                    color="#222"
                    roughness={0.1}
                    metalness={0.8}
                    emissive="#00d4ff"
                    emissiveIntensity={0.2}
                    wireframe={false}
                />
            </TorusKnot>
        </Float>
    );
}
