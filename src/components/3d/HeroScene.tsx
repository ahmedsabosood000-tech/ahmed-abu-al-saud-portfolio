'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Central Chrome Sculpture
function ChromeSculpture({ scrollY }: { scrollY: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      // Smooth interactive rotation based on mouse and scroll
      const targetRotY = pointer.x * 0.8 + t * 0.15 + scrollY * 0.001;
      const targetRotX = -pointer.y * 0.5 + Math.sin(t * 0.2) * 0.1;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.25;
      coreRef.current.rotation.z = t * 0.2;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.35;
      ring1Ref.current.rotation.y = t * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.3;
      ring2Ref.current.rotation.z = t * 0.25;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -t * 0.2;
      ring3Ref.current.rotation.z = -t * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Interlocking Chrome Knot */}
      <mesh ref={coreRef}>
        <torusKnotGeometry args={[1.3, 0.42, 160, 32, 2, 3]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1.0}
          roughness={0.06}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={1.0}
        />
      </mesh>

      {/* Orbital Outer Chrome Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.5, 0.04, 32, 120]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          metalness={1.0}
          roughness={0.04}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.035, 32, 120]} />
        <meshPhysicalMaterial
          color="#f1f5f9"
          metalness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[3.1, 0.03, 32, 120]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          metalness={1.0}
          roughness={0.08}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>
    </group>
  );
}

// Subtle Metallic Shards in 3D Space
function MetallicShards() {
  const shards = useMemo(() => {
    return [
      { pos: [-3.2, 1.8, -1.5] as [number, number, number], scale: 0.35, speed: 1.2 },
      { pos: [3.5, -1.6, -2] as [number, number, number], scale: 0.4, speed: 1.5 },
      { pos: [-2.6, -2.2, -1] as [number, number, number], scale: 0.28, speed: 1.1 },
      { pos: [2.8, 2.3, -2.5] as [number, number, number], scale: 0.32, speed: 1.4 },
      { pos: [0, -3.2, -1.8] as [number, number, number], scale: 0.25, speed: 1.0 },
    ];
  }, []);

  return (
    <>
      {shards.map((item, idx) => (
        <Float key={idx} speed={item.speed} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh position={item.pos} scale={item.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color="#e2e8f0"
              metalness={0.98}
              roughness={0.08}
              clearcoat={1.0}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

// Subtle Chrome Dust Particles
function ChromeParticles() {
  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.015;
      pointsRef.current.rotation.x = clock.getElapsedTime() * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// Responsive Camera Controller with Lerp Physics
function CameraRig({ scrollY }: { scrollY: number }) {
  const { camera } = useThree();

  useFrame(({ pointer }) => {
    const targetX = pointer.x * 0.4;
    const targetY = pointer.y * 0.25;
    const targetZ = 6.8 + scrollY * 0.002;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.4} />

      {/* Cinematic Studio Lights on Chrome */}
      <directionalLight position={[5, 8, 5]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-5, -4, -4]} intensity={1.5} color="#94a3b8" />
      <pointLight position={[0, -5, 3]} intensity={1.2} color="#e2e8f0" />
      <pointLight position={[-6, 4, 2]} intensity={1.8} color="#f8fafc" />

      {/* Realistic Environment Reflections */}
      <Environment preset="city" />

      <CameraRig scrollY={scrollY} />
      <ChromeSculpture scrollY={scrollY} />
      <MetallicShards />
      <ChromeParticles />
    </Canvas>
  );
}
