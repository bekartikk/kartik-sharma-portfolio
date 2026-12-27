"use client";

import React, { Component, ReactNode, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

export function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      data-testid="hero-canvas-fallback"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-transparent"
    >
      <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] md:h-[520px] md:w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,195,255,0.18),rgba(123,97,255,0.14)_45%,rgba(3,7,18,0)_72%)] blur-2xl" />
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class HeroCanvasErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Render static fallback cleanly without crashing the portfolio.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <HeroCanvasFallback />;
    }
    return this.props.children;
  }
}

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
  useFrame((_, delta) => {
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
  useFrame((_, delta) => {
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
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupContextRef = useRef<(() => void) | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  if (contextLost) {
    return <HeroCanvasFallback />;
  }

  const frameloop = prefersReducedMotion || !isInView ? "demand" : "always";

  return (
    <HeroCanvasErrorBoundary fallback={<HeroCanvasFallback />}>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-transparent h-full w-full opacity-50 md:opacity-60"
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          frameloop={frameloop}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener("webglcontextlost", handleLost);
            canvas.addEventListener("webglcontextrestored", handleRestored);
            cleanupContextRef.current = () => {
              canvas.removeEventListener("webglcontextlost", handleLost);
              canvas.removeEventListener("webglcontextrestored", handleRestored);
            };
          }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} />
          <AIOrb />
          <NeuralParticles />
        </Canvas>
      </div>
    </HeroCanvasErrorBoundary>
  );
}
