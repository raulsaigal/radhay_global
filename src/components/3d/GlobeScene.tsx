"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, OrbitControls, Stars, Ring, Text } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

function AnimatedGlobe() {
    const globeRef = useRef<THREE.Group>(null);

    useFrame(({ clock }) => {
        if (globeRef.current) {
            globeRef.current.rotation.y = clock.getElapsedTime() * 0.1;
            globeRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
        }
    });

    return (
        <group ref={globeRef}>
            {/* Main Globe Sphere with Vibrant Color */}
            <Sphere args={[2, 64, 64]}>
                <meshStandardMaterial
                    color="#1e3a8a"
                    emissive="#1e3a8a"
                    emissiveIntensity={0.2}
                    roughness={0.1}
                    metalness={0.8}
                    transparent
                    opacity={0.9}
                />
            </Sphere>
            <Sphere args={[2.01, 64, 64]}>
                <meshStandardMaterial
                    color="#fbbf24"
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </Sphere>

            {/* Orbit Rings */}
            <Ring args={[2.5, 2.55, 64]} rotation={[Math.PI / 2, 0, 0]}>
                <meshBasicMaterial color="#fbbf24" side={THREE.DoubleSide} transparent opacity={0.6} />
            </Ring>
            <Ring args={[3, 3.02, 64]} rotation={[Math.PI / 3, 0.5, 0]}>
                <meshBasicMaterial color="#06b6d4" side={THREE.DoubleSide} transparent opacity={0.6} />
            </Ring>

            {/* Network Nodes (Random Points) */}
            <Points count={80} />
        </group>
    );
}

function Points({ count }: { count: number }) {
    const points = useMemo(() => {
        const p = new Array(count).fill(0).map(() => {
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 2.1 + Math.random() * 0.5;
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            return [x, y, z];
        });
        return new Float32Array(p.flat());
    }, [count]);

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.length / 3}
                    array={points}
                    itemSize={3}
                    args={[points, 3]}
                />
            </bufferGeometry>
            <pointsMaterial size={0.08} color="#fbbf24" transparent opacity={1} sizeAttenuation />
        </points>
    );
}

export function GlobeScene() {
    return (
        <div className="w-full h-full min-h-[400px] absolute inset-0 -z-10 bg-[#020b1c]">
            <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} gl={{ antialias: true }}>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} color="#ffffff" intensity={3} />
                <pointLight position={[-10, -10, -5]} color="#fbbf24" intensity={2} />
                <Stars radius={100} depth={50} count={6000} factor={5} saturation={0.5} fade speed={1.5} />
                <AnimatedGlobe />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
            </Canvas>
        </div>
    );
}
