'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface UpsideDownAcademyEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onSelectPillar: (id: string) => void;
}

/**
 * CHAPTER 05 — UPSIDE-DOWN ACADEMY (47–59%, world z = -194 → -246):
 * Palette: Violet #4A2A7A, Lilac #C5A8F0, Sunshine Yellow #FFD94A, Mint #7DE0B8.
 * Gravity-flipped surreal academy with giant pencil spires, upside-down floating
 * pavilions, downward mint trees, upward streams, and 3 clickable learning halls.
 */
export function UpsideDownAcademyEnvironment({
  progressRef,
  reducedMotion,
  onSelectPillar,
}: UpsideDownAcademyEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const orbitBooksRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.42 && p <= 0.64;
    rootRef.current.visible = visible;
    if (!visible) return;

    if (orbitBooksRef.current && !reducedMotion) {
      orbitBooksRef.current.rotation.y = t * 0.22;
    }
  });

  const halls = [
    { id: 'bsc-ux-dev', pos: [-7.4, 2.2, -214] as [number, number, number], color: '#ffd94a' },
    { id: 'design-lab', pos: [0, 3.8, -224] as [number, number, number], color: '#c5a8f0' },
    { id: 'dev-chamber', pos: [7.6, 2.4, -216] as [number, number, number], color: '#7de0b8' },
  ];

  return (
    <group ref={rootRef} name="upside-down-academy" visible={false}>
      {/* Giant Painted Wooden Pencil Spires! */}
      {[
        { pos: [-11.5, 4, -210] as [number, number, number], col: '#ffd94a', rotZ: 0.08 },
        { pos: [11.8, 5, -218] as [number, number, number], col: '#7de0b8', rotZ: -0.06 },
        { pos: [-6.8, 9, -234] as [number, number, number], col: '#c5a8f0', rotZ: 3.06 }, // Upside down!
        { pos: [7.2, 8.5, -232] as [number, number, number], col: '#ffd94a', rotZ: 3.18 },
      ].map((sp, i) => (
        <group key={i} position={sp.pos} rotation={[0, 0, sp.rotZ]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.72, 0.72, 11.5, 6]} />
            <meshStandardMaterial color={sp.col} roughness={0.62} />
          </mesh>
          <mesh position={[0, 6.8, 0]}>
            <coneGeometry args={[0.72, 2.2, 6]} />
            <meshStandardMaterial color="#f2d2a9" roughness={0.75} />
          </mesh>
          <mesh position={[0, 7.65, 0]}>
            <coneGeometry args={[0.25, 0.75, 6]} />
            <meshStandardMaterial color="#2a1f3d" roughness={0.45} />
          </mesh>
          <mesh position={[0, -6.2, 0]}>
            <cylinderGeometry args={[0.76, 0.76, 0.9, 12]} />
            <meshStandardMaterial color="#e5b858" metalness={0.72} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Suspended Upside-Down Classical Pavilions & Downward Mint Trees */}
      {[
        [-8.5, 9.8, -220],
        [8.2, 10.4, -222],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh castShadow>
            <boxGeometry args={[6.4, 1.4, 5.2]} />
            <meshStandardMaterial color="#6742a3" roughness={0.78} />
          </mesh>
          {/* Columns hanging downward */}
          {[-2.2, 2.2].map((dx) => (
            <mesh key={dx} position={[dx, -2.1, 0]}>
              <cylinderGeometry args={[0.28, 0.34, 3.2, 12]} />
              <meshStandardMaterial color="#e8dff8" roughness={0.65} />
            </mesh>
          ))}
          {/* Upside-down mint tree growing out of ceiling! */}
          <mesh position={[0, -1.8, 1.4]}>
            <cylinderGeometry args={[0.18, 0.28, 1.8, 8]} />
            <meshStandardMaterial color="#5c3d6e" roughness={0.85} />
          </mesh>
          <mesh position={[0, -3.1, 1.4]}>
            <icosahedronGeometry args={[1.35, 0]} />
            <meshStandardMaterial color="#7de0b8" roughness={0.72} flatShading />
          </mesh>
        </group>
      ))}

      {/* 3 Interactive Learning Halls */}
      {halls.map((h) => (
        <group
          key={h.id}
          position={h.pos}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPillar(h.id);
          }}
        >
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[2.5, 1.9, 1.2, 16]} />
            <meshStandardMaterial color="#c5a8f0" roughness={0.72} />
          </mesh>
          <mesh position={[0, 1.8, 0]} castShadow>
            <octahedronGeometry args={[1.05, 0]} />
            <meshStandardMaterial
              color={h.color}
              emissive={h.color}
              emissiveIntensity={0.42}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Orbiting Floating Knowledge Books */}
      <group ref={orbitBooksRef} position={[0, 4.4, -220]}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 6.5, (i % 3) * 1.1, Math.sin(a) * 5.2]}
              rotation={[0.3, a, 0.4]}
            >
              <boxGeometry args={[0.68, 0.14, 0.92]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? '#ffd94a' : i % 3 === 1 ? '#7de0b8' : '#f5e6cf'}
                roughness={0.68}
              />
            </mesh>
          );
        })}
      </group>

      {/* Upward-streaming crystalline aqua ribbon */}
      <mesh position={[-3.2, 4.5, -226]} rotation={[0, 0, -0.15]}>
        <cylinderGeometry args={[0.45, 0.72, 14, 16, 1, true]} />
        <meshStandardMaterial
          color="#7de0b8"
          emissive="#7de0b8"
          emissiveIntensity={0.35}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>

      <pointLight position={[0, 8, -218]} color="#ffd94a" intensity={24} distance={60} decay={1.2} />
      <directionalLight position={[12, 16, -212]} color="#e8dcff" intensity={1.55} />
    </group>
  );
}
