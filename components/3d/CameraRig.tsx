"use client";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraRig() {
    const vec = new THREE.Vector3();

    useFrame((state) => {
        // Floor Shift logic
        const scrollY = window.scrollY;
        // Map scrollY to Camera Y position
        // Reduced speed to keep objects in view longer
        const targetY = -scrollY * 0.002;

        state.camera.position.lerp(
            vec.set(
                state.pointer.x * 0.2, // Reduced parallax for stability
                targetY + (state.pointer.y * 0.2),
                5
            ),
            0.05
        );
        state.camera.lookAt(0, targetY, 0); // Look at the target floor level

    });

    return null;
}
