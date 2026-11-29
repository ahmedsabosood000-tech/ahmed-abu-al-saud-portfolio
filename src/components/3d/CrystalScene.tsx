'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Dodecahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Crystal() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <Dodecahedron ref={meshRef} args={[1.2, 0]}>
        <MeshDistortMaterial
          color="#38bdf8"
          distort={0.3}
          speed={2}
          roughness={0.05}
          metalness={0.95}
          wireframe={false}
          emissive="#0284c7"
          emissiveIntensity={0.25}
        />
      </Dodecahedron>
      {/* Wireframe shell */}
      <Dodecahedron args={[1.25, 0]}>
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.3} />
      </Dodecahedron>
    </Float>
  );
}

export default function CrystalScene() {
  return (
    <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#38bdf8" />
      <pointLight position={[-3, -3, -3]} intensity={1.5} color="#818cf8" />
      <Crystal />
    </Canvas>
  );
}
