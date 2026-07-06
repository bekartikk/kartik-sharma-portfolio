"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function NeuralParticles({ count = 150 }) {
  const points = useRef<THREE.Points>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const [particlesPosition] = useState(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return positions;
  });

  const time = useRef(0);
  useFrame((state, delta) => {
    if (prefersReducedMotion || !points.current) return;
    time.current += delta;
    points.current.rotation.y = time.current * 0.03;
    points.current.rotation.x = time.current * 0.015;
  });

  return (
    <Points ref={points} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00C3FF"
        size={0.04}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
}

function AIOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  const time = useRef(0);
  useFrame((state, delta) => {
    if (prefersReducedMotion || !meshRef.current) return;
    time.current += delta;
    meshRef.current.rotation.x = time.current * 0.1;
    meshRef.current.rotation.y = time.current * 0.15;
  });

  return (
    <Float 
      speed={prefersReducedMotion ? 0 : 2} 
      rotationIntensity={prefersReducedMotion ? 0 : 1} 
      floatIntensity={prefersReducedMotion ? 0 : 1.5}
    >
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.2}>
        <MeshDistortMaterial
          color="#7B61FF"
          emissive="#00C3FF"
          emissiveIntensity={0.4}
          distort={0.4}
          speed={prefersReducedMotion ? 0 : 2.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </Sphere>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 -z-10 bg-transparent h-full w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} />
        <AIOrb />
        <NeuralParticles />
      </Canvas>
    </div>
  );
}
