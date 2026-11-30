'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Dodecahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import SceneContainer from '@/components/3d/SceneContainer';
import { usePerformance } from '@/context/PerformanceContext';

function Crystal({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2} rotationIntensity={reducedMotion ? 0 : 0.6} floatIntensity={reducedMotion ? 0 : 1.2}>
      <Dodecahedron ref={meshRef} args={[1.2, 0]}>
        <MeshDistortMaterial
          color="#38bdf8"
          distort={reducedMotion ? 0 : 0.3}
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
  const { reducedMotion } = usePerformance();

  const crystalFallback = (
    <div className="w-full h-full flex items-center justify-center bg-black/60 relative overflow-hidden select-none">
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-cyan-900/20 via-sky-600/10 to-transparent blur-3xl pointer-events-none" />
      <div className="relative w-36 h-36 border border-cyan-500/30 rounded-2xl flex items-center justify-center bg-cyan-950/20 backdrop-blur-md">
        <div className="w-16 h-16 border border-cyan-400/50 rotate-45 flex items-center justify-center">
          <div className="w-8 h-8 bg-cyan-500/20 rounded-sm" />
        </div>
      </div>
    </div>
  );

  return (
    <SceneContainer
      sceneId="crystal"
      camera={{ position: [0, 0, 3.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      fallbackGraphic={crystalFallback}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#38bdf8" />
      <pointLight position={[-3, -3, -3]} intensity={1.5} color="#818cf8" />
      <Crystal reducedMotion={reducedMotion} />
    </SceneContainer>
  );
}
