'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Torus, TorusKnot, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RotatingChromeCore() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.35;
      ref.current.rotation.y = clock.getElapsedTime() * 0.45;
    }
  });

  return (
    <Float speed={2} floatIntensity={1.2}>
      <TorusKnot ref={ref} args={[0.75, 0.24, 128, 32]}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1.0}
          roughness={0.08}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
        />
      </TorusKnot>
    </Float>
  );
}

function MetallicRing({ radius, speed, tilt = 0 }: { radius: number; speed: number; tilt?: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
      ref.current.rotation.x = tilt + Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <Torus ref={ref} args={[radius, 0.02, 16, 100]}>
      <meshStandardMaterial
        color="#cbd5e1"
        metalness={0.95}
        roughness={0.1}
      />
    </Torus>
  );
}

export default function AboutScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -3, -2]} intensity={1.2} color="#94a3b8" />
      <pointLight position={[0, -2, 2]} intensity={1.5} color="#e2e8f0" />

      <Environment preset="city" />

      <RotatingChromeCore />
      <MetallicRing radius={1.4} speed={0.4} tilt={0.4} />
      <MetallicRing radius={1.85} speed={-0.3} tilt={-0.3} />
      <MetallicRing radius={2.3} speed={0.2} tilt={0.6} />
    </Canvas>
  );
}
