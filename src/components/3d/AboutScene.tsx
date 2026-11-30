'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Torus, TorusKnot, Environment } from '@react-three/drei';
import * as THREE from 'three';
import SceneContainer from '@/components/3d/SceneContainer';
import { usePerformance } from '@/context/PerformanceContext';

function RotatingChromeCore({
  detailFactor,
  reducedMotion,
}: {
  detailFactor: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const radialSegments = Math.max(32, Math.round(128 * detailFactor));
  const tubularSegments = Math.max(12, Math.round(32 * detailFactor));

  useFrame(({ clock }) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.35;
      ref.current.rotation.y = clock.getElapsedTime() * 0.45;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2} floatIntensity={reducedMotion ? 0 : 1.2}>
      <TorusKnot ref={ref} args={[0.75, 0.24, radialSegments, tubularSegments]}>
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

function MetallicRing({
  radius,
  speed,
  tilt = 0,
  reducedMotion,
}: {
  radius: number;
  speed: number;
  tilt?: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current && !reducedMotion) {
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
  const { settings, reducedMotion } = usePerformance();

  const aboutFallback = (
    <div className="w-full h-full flex items-center justify-center bg-black/60 relative overflow-hidden select-none">
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-zinc-800/20 via-zinc-600/10 to-transparent blur-3xl pointer-events-none" />
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-zinc-700/50 animate-pulse" />
        <div className="absolute inset-4 rounded-full border border-zinc-600/30" />
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 via-zinc-400/5 to-transparent border border-white/20 backdrop-blur-sm" />
      </div>
    </div>
  );

  return (
    <SceneContainer
      sceneId="about"
      camera={{ position: [0, 0, 4.2], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      fallbackGraphic={aboutFallback}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -3, -2]} intensity={1.2} color="#94a3b8" />
      <pointLight position={[0, -2, 2]} intensity={1.5} color="#e2e8f0" />

      {settings.enableEnvironmentMap && <Environment preset="city" />}

      <RotatingChromeCore
        detailFactor={settings.geometryDetailFactor}
        reducedMotion={reducedMotion}
      />
      <MetallicRing radius={1.4} speed={0.4} tilt={0.4} reducedMotion={reducedMotion} />
      <MetallicRing radius={1.85} speed={-0.3} tilt={-0.3} reducedMotion={reducedMotion} />
      <MetallicRing radius={2.3} speed={0.2} tilt={0.6} reducedMotion={reducedMotion} />
    </SceneContainer>
  );
}
