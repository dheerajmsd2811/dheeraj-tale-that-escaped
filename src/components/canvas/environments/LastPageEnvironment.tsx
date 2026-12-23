'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LastPageEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  discoveredCount: number;
}

/**
 * CHAPTER 08 — THE LAST PAGE (83–94%, world z = -376 → -424):
 * The restored Between-Worlds Library enriched with physical echoes from EVERY
 * prior chapter (coral bridge arch, paint ribbons, copper clockwork gears, floating
 * lilac-mint Academy books, crimson theatre lights, electric-blue glyphs).
 * Discovered artifacts orbit into the open Storybook whose blank final page opens
 * into a luminous golden doorway!
 */
export function LastPageEnvironment({
  progressRef,
  reducedMotion,
  discoveredCount,
}: LastPageEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const doorwayRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.785 && p <= 0.965;
    rootRef.current.visible = visible;
    if (!visible) return;

    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.y = t * 0.55;
      const pullIn = THREE.MathUtils.smoothstep(p, 0.85, 0.91);
      orbitRef.current.scale.setScalar(THREE.MathUtils.lerp(1.4, 0.25, pullIn));
    }

    if (doorwayRef.current) {
      const open = THREE.MathUtils.smoothstep(p, 0.895, 0.945);
      doorwayRef.current.scale.set(
        THREE.MathUtils.lerp(0.2, 2.2, open),
        THREE.MathUtils.lerp(0.2, 2.4, open),
        1
      );
    }
  });

  const artifactColors = [
    '#f4c368',
    '#2ec4b6',
    '#3b82f6',
    '#eab308',
    '#1e8a6e',
    '#a78bfa',
    '#e07a90',
    '#60a5fa',
  ];

  return (
    <group ref={rootRef} name="last-page-library" visible={false}>
      {/* Restored grand stone circular hall floor with golden compass inlay */}
      <mesh position={[0, 0, -400]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[18, 48]} />
        <meshStandardMaterial color="#251333" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.02, -400]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.2, 64]} />
        <meshStandardMaterial color="#f4c368" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Echoes of EVERY prior chapter harmonized around the Library! */}
      {/* Ch 02 Coral Bridge Arch */}
      <mesh position={[-8.5, 2.8, -404]} rotation={[0, 0.55, 0]}>
        <torusGeometry args={[3.4, 0.45, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#ff7b6b" roughness={0.62} />
      </mesh>
      {/* Ch 03 Swirling Turquoise & Pink Paint Ribbons */}
      <mesh position={[8.5, 3.8, -404]} rotation={[0.4, -0.5, 0.25]}>
        <torusGeometry args={[3.2, 0.34, 10, 32]} />
        <meshStandardMaterial color="#2ec4b6" emissive="#1bb3b8" emissiveIntensity={0.35} />
      </mesh>
      {/* Ch 04 Copper Gear */}
      <mesh position={[9.2, 6.5, -408]} rotation={[0, -0.45, 0.3]}>
        <torusGeometry args={[2.2, 0.28, 8, 20]} />
        <meshStandardMaterial color="#c87544" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Ch 05 Floating Mint/Lilac Academy Books */}
      <mesh position={[-7.6, 6.8, -406]} rotation={[0.3, 0.4, 0.2]}>
        <boxGeometry args={[1.4, 0.28, 1.9]} />
        <meshStandardMaterial color="#7de0b8" roughness={0.6} />
      </mesh>
      {/* Ch 06 Crimson Theatre Curtains framing the rear doorway */}
      {[-5.4, 5.4].map((x) => (
        <mesh key={x} position={[x, 5.2, -412]}>
          <boxGeometry args={[2.2, 11, 0.9]} />
          <meshStandardMaterial color="#8f1d32" roughness={0.85} />
        </mesh>
      ))}
      {/* Ch 07 Electric-Blue Glyph Ring */}
      <mesh position={[-3.8, 8.2, -408]} rotation={[0.2, 0.6, 0]}>
        <torusGeometry args={[1.2, 0.2, 8, 18, Math.PI * 1.3]} />
        <meshStandardMaterial color="#1f6bff" emissive="#1f6bff" emissiveIntensity={0.4} />
      </mesh>

      {/* Grand Reading Table */}
      <mesh position={[0, 0.96, -400]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.2, 2.5]} />
        <meshStandardMaterial color="#4a291d" roughness={0.55} />
      </mesh>

      {/* Reunited Artifacts Orbiting Above the Open Storybook */}
      <group ref={orbitRef} position={[0, 2.35, -400]}>
        {artifactColors.map((col, i) => {
          const a = (i / artifactColors.length) * Math.PI * 2;
          const active = i < Math.max(discoveredCount, 2);
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.95, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.95]}
            >
              <octahedronGeometry args={[active ? 0.24 : 0.14, 0]} />
              <meshStandardMaterial
                color={col}
                emissive={col}
                emissiveIntensity={active ? 1.5 : 0.35}
                roughness={0.2}
                metalness={0.7}
              />
            </mesh>
          );
        })}
      </group>

      {/* Luminous Blank Final Page Swinging Open Into Golden Doorway! */}
      <mesh ref={doorwayRef} position={[0, 3.1, -409]}>
        <planeGeometry args={[2.8, 3.6]} />
        <meshBasicMaterial color="#fff8e8" />
      </mesh>
      <pointLight position={[0, 3.6, -404]} color="#f4c368" intensity={34} distance={48} decay={1.2} />
    </group>
  );
}
