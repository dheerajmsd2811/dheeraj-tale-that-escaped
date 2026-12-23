'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MechanicalBird } from '../characters/MechanicalBird';

interface ClockworkMountainsEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  engineRunning: boolean;
  onSelectRole: (companyKey: string) => void;
}

const GEAR_STATIONS = [
  { key: 'Brandshark', label: '2021–22', x: -6.2, y: 2.2, z: -152, color: '#22489e' },
  { key: 'Buzzzcraft', label: '2022–23', x: -2.2, y: 3.1, z: -162, color: '#1e8a6e' },
  { key: 'Shopamarketing', label: '2023–25', x: 2.4, y: 3.6, z: -166, color: '#e87a35' },
  { key: 'Bova Technologies (KlipIt)', label: '2026–Now', x: 6.4, y: 4.1, z: -156, color: '#c87544' },
];

/**
 * CHAPTER 04 — CLOCKWORK MOUNTAINS (33–47%, world z = -134 → -188):
 * Palette: Copper #C87544, Emerald #1E8A6E, Orange #E87A35, Royal Blue #22489E.
 * Towering artisan fantasy peaks built from interlocking copper gears, royal-blue
 * mechanical waterfalls (frozen until bird restarts engine!), clock towers,
 * 4 connected chronological builder stations, and giant gear-iris cliff doorway!
 */
export function ClockworkMountainsEnvironment({
  progressRef,
  reducedMotion,
  engineRunning,
  onSelectRole,
}: ClockworkMountainsEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const gearsRef = useRef<THREE.Group>(null);
  const waterfallsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.285 && p <= 0.52;
    rootRef.current.visible = visible;
    if (!visible) return;

    const spinSpeed = engineRunning && !reducedMotion ? 0.65 : 0.0;
    if (gearsRef.current) {
      gearsRef.current.children.forEach((g, i) => {
        g.rotation.z = t * spinSpeed * (i % 2 === 0 ? 1 : -1) * (0.65 + (i % 3) * 0.2);
      });
    }
    if (waterfallsRef.current) {
      waterfallsRef.current.children.forEach((wf, i) => {
        const mat = (wf as THREE.Mesh).material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = engineRunning ? 0.68 + Math.sin(t * 5 + i) * 0.14 : 0.14;
      });
    }
  });

  return (
    <group ref={rootRef} name="clockwork-mountains" visible={false}>
      {/* Copper-and-timber harbour pier receiving the illustrated ship */}
      <mesh position={[0, 0.35, -138]} receiveShadow castShadow>
        <boxGeometry args={[14, 1.1, 10]} />
        <meshStandardMaterial color="#6e4229" roughness={0.76} />
      </mesh>
      <mesh position={[0, -0.45, -158]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 56]} />
        <meshStandardMaterial color="#184369" roughness={0.45} metalness={0.25} />
      </mesh>

      {/* Towering Copper & Verdigris Terraced Mountain Peaks */}
      {[
        { pos: [-14, 6, -166] as [number, number, number], r: 10, h: 22 },
        { pos: [14, 7, -168] as [number, number, number], r: 11, h: 24 },
        { pos: [0, 9, -182] as [number, number, number], r: 16, h: 28 },
      ].map((m, i) => (
        <group key={i} position={m.pos}>
          <mesh castShadow receiveShadow>
            <coneGeometry args={[m.r, m.h, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#8c4c30' : '#1e6e58'}
              roughness={0.78}
              metalness={0.32}
              flatShading
            />
          </mesh>
        </group>
      ))}

      {/* Interlocking Colossal Rotating Copper Gears */}
      <group ref={gearsRef}>
        {[
          { pos: [-9, 7.5, -160] as [number, number, number], r: 4.2 },
          { pos: [9.5, 8.8, -162] as [number, number, number], r: 4.8 },
          { pos: [-3.5, 11.2, -172] as [number, number, number], r: 5.2 },
          { pos: [4.2, 10.2, -174] as [number, number, number], r: 3.9 },
          { pos: [0, 5.2, -158] as [number, number, number], r: 2.8 },
        ].map((g, i) => (
          <group key={i} position={g.pos}>
            <mesh>
              <torusGeometry args={[g.r, g.r * 0.14, 8, 24]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#c87544' : '#e87a35'}
                metalness={0.78}
                roughness={0.34}
              />
            </mesh>
            {[0, 1, 2, 3].map((k) => (
              <mesh key={k} rotation={[0, 0, (k / 4) * Math.PI]}>
                <boxGeometry args={[g.r * 2.05, g.r * 0.18, 0.25]} />
                <meshStandardMaterial color="#b26337" metalness={0.75} roughness={0.38} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Mechanical Royal-Blue Waterfalls (dim when frozen, luminous when bird starts engine!) */}
      <group ref={waterfallsRef}>
        {[
          [-6.5, 4.2, -162],
          [6.8, 4.8, -164],
          [0, 3.8, -171],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[1.6, 8.2, 0.35]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#22489e"
              emissiveIntensity={0.2}
              roughness={0.22}
              transparent
              opacity={0.82}
            />
          </mesh>
        ))}
      </group>

      {/* 4 Connected Chronological Builder Stations (Verified Experience Roles!) */}
      {GEAR_STATIONS.map((st, idx) => (
        <group
          key={st.key}
          position={[st.x, 0.4, st.z]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRole(st.key);
          }}
        >
          <mesh position={[0, st.y * 0.5, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.4, 1.8, st.y, 12]} />
            <meshStandardMaterial color={st.color} roughness={0.48} metalness={0.5} />
          </mesh>
          <mesh position={[0, st.y + 0.35, 0]}>
            <octahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color="#f4c368"
              emissive={engineRunning ? '#f4c368' : '#7a5422'}
              emissiveIntensity={engineRunning ? 1.4 : 0.4}
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>
          {/* Connecting copper bridge pipe to next stage */}
          {idx < GEAR_STATIONS.length - 1 && (
            <mesh
              position={[
                (GEAR_STATIONS[idx + 1].x - st.x) * 0.5,
                st.y * 0.72,
                (GEAR_STATIONS[idx + 1].z - st.z) * 0.5,
              ]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.16, 0.16, 5.2, 8]} />
              <meshStandardMaterial color="#d8924f" metalness={0.78} roughness={0.32} />
            </mesh>
          )}
        </group>
      ))}

      {/* Side Clock Tower housing Golden Key & Mechanical Bird */}
      <group position={[-8.8, 0.4, -148]}>
        <mesh position={[0, 4.5, 0]} castShadow>
          <boxGeometry args={[2.8, 9, 2.8]} />
          <meshStandardMaterial color="#a65c34" roughness={0.62} metalness={0.45} />
        </mesh>
        <mesh position={[0, 10.2, 0]} castShadow>
          <coneGeometry args={[2.3, 2.8, 4]} />
          <meshStandardMaterial color="#1e8a6e" roughness={0.55} />
        </mesh>
        <MechanicalBird
          position={[0, 6.2, 2.1]}
          flying={engineRunning}
          scale={1.85}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Giant Cliff Gear-Iris Doorway leading to Upside-Down Academy */}
      <group position={[0, 5.2, -176]}>
        <mesh>
          <torusGeometry args={[4.6, 0.65, 12, 32]} />
          <meshStandardMaterial color="#c87544" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh>
          <circleGeometry args={[4.1, 32]} />
          <meshBasicMaterial color="#9674d6" transparent opacity={engineRunning ? 0.62 : 0.25} />
        </mesh>
      </group>

      <pointLight position={[0, 12, -158]} color="#ffaf6b" intensity={28} distance={65} decay={1.2} />
      <directionalLight position={[-14, 18, -148]} color="#ffe1b5" intensity={1.7} />
    </group>
  );
}
