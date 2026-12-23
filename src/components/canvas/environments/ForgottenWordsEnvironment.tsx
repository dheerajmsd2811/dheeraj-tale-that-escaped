'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ForgottenWordsEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onOpenBlog: () => void;
}

/**
 * CHAPTER 07 — CITY OF FORGOTTEN WORDS (70–83%, world z = -302 → -362):
 * Palette: Electric Blue #1F6BFF, Coral #FF6E6C, Lime #9CE64A, Pink #FF6EC7, Violet #6D3DF5.
 * Sculptural glyph arches like mountains, paragraph-ribbon bridges, cobalt ink rivers,
 * book-trees, bouncing punctuation creatures, storyteller's writing desk, and ascending
 * folded paper bird leading straight up into the sky aperture toward the Library!
 */
export function ForgottenWordsEnvironment({
  progressRef,
  reducedMotion,
  onOpenBlog,
}: ForgottenWordsEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const punctRef = useRef<THREE.Group>(null);
  const birdRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.65 && p <= 0.875;
    rootRef.current.visible = visible;
    if (!visible) return;

    if (punctRef.current && !reducedMotion) {
      punctRef.current.children.forEach((dot, i) => {
        dot.position.y = 1.65 + Math.abs(Math.sin(t * 2.8 + i * 1.4)) * 0.72;
      });
    }
    if (birdRef.current) {
      const soar = THREE.MathUtils.smoothstep(p, 0.78, 0.84);
      birdRef.current.position.set(
        Math.sin(t * 2.2) * 0.6,
        3.2 + soar * 14.0,
        -336 - soar * 14.0
      );
      birdRef.current.rotation.y = t * 1.2;
    }
  });

  return (
    <group ref={rootRef} name="city-of-forgotten-words" visible={false}>
      {/* Cobalt River of Ink flowing down the valley */}
      <mesh position={[0, -0.35, -334]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[96, 68]} />
        <meshPhysicalMaterial
          color="#1642b8"
          emissive="#1f6bff"
          emissiveIntensity={0.28}
          roughness={0.2}
          clearcoat={0.85}
        />
      </mesh>

      {/* Paragraph Ribbon Bridge */}
      <mesh position={[0, 0.75, -334]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.24, 52]} />
        <meshStandardMaterial color="#fbf3e4" roughness={0.78} />
      </mesh>

      {/* Sculptural Abstract Glyph Mountains flanking the river */}
      {[
        { pos: [-11, 5.5, -324] as [number, number, number], col: '#6d3df5', r: 4.5 },
        { pos: [12, 6.2, -328] as [number, number, number], col: '#ff6e6c', r: 5.0 },
        { pos: [-10, 7.2, -342] as [number, number, number], col: '#9ce64a', r: 4.2 },
        { pos: [11, 6.5, -346] as [number, number, number], col: '#ff6ec7', r: 4.6 },
      ].map((m, i) => (
        <group key={i} position={m.pos} rotation={[0, i * 0.7, 0.12]}>
          <mesh castShadow>
            <torusGeometry args={[m.r, 0.95, 10, 24, Math.PI * 1.4]} />
            <meshStandardMaterial color={m.col} roughness={0.48} />
          </mesh>
        </group>
      ))}

      {/* Storyteller's Giant Carved Writing Desk (click opens real /blog archive!) */}
      <group
        position={[0, 0.85, -336]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenBlog();
        }}
      >
        <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 0.35, 3.0]} />
          <meshStandardMaterial color="#422238" roughness={0.62} />
        </mesh>
        {/* Glowing open manuscript */}
        <mesh position={[0, 1.28, 0]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[2.1, 0.16, 1.45]} />
          <meshStandardMaterial
            color="#fff2d6"
            emissive="#f4c368"
            emissiveIntensity={0.42}
            roughness={0.7}
          />
        </mesh>
        <pointLight position={[0, 2.4, 0.5]} color="#f4c368" intensity={10} distance={10} />
      </group>

      {/* Bouncing Punctuation Creatures */}
      <group ref={punctRef}>
        {[
          [-3.2, 1.6, -326, '#9ce64a'],
          [3.1, 1.6, -330, '#ff6ec7'],
          [-2.8, 1.6, -340, '#ff6e6c'],
          [3.4, 1.6, -343, '#1f6bff'],
        ].map(([x, y, z, col], i) => (
          <mesh key={i} position={[x as number, y as number, z as number]} castShadow>
            <sphereGeometry args={[0.38, 16, 16]} />
            <meshStandardMaterial
              color={col as string}
              emissive={col as string}
              emissiveIntensity={0.28}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Paper Bird folding upward into luminous sky aperture leading back to Library! */}
      <group ref={birdRef} position={[0, 3.2, -336]}>
        <mesh rotation={[0.2, 0, 0.35]}>
          <coneGeometry args={[0.42, 0.95, 3]} />
          <meshStandardMaterial
            color="#fff7e6"
            emissive="#f4c368"
            emissiveIntensity={1.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Luminous Circular Sky Aperture Home */}
      <mesh position={[0, 15.5, -356]} rotation={[Math.PI * 0.22, 0, 0]}>
        <torusGeometry args={[6.2, 0.45, 12, 36]} />
        <meshBasicMaterial color="#f4c368" />
      </mesh>
      <pointLight position={[0, 10, -334]} color="#6da6ff" intensity={24} distance={62} decay={1.2} />
    </group>
  );
}
