'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MechanicalBird } from '../characters/MechanicalBird';

interface FinalPageEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  contactSuccess: boolean;
}

/**
 * CHAPTER 09 — A NEW BEGINNING (94–100%, world z = -428 → -472):
 * Palette: Warm Cream #FBF3E4, Gold #F4C368, soft pastel rainbow light.
 * Bright serene horizon beyond the doorway; floating open Storybook; circling
 * Mechanical Bird; sprouting colorful paper-tree illustration blooming ONLY after
 * genuine successful contact submission!
 */
export function FinalPageEnvironment({
  progressRef,
  reducedMotion,
  contactSuccess,
}: FinalPageEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const birdOrbitRef = useRef<THREE.Group>(null);
  const sproutRef = useRef<THREE.Group>(null);
  const rainbowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.9;
    rootRef.current.visible = visible;
    if (!visible) return;

    if (birdOrbitRef.current && !reducedMotion) {
      birdOrbitRef.current.rotation.y = t * 0.45;
    }

    // Sprouting paper-tree world blooms visibly immediately after successful form submission!
    if (sproutRef.current) {
      const target = contactSuccess ? 1.15 : 0.001;
      const next = THREE.MathUtils.lerp(sproutRef.current.scale.y, target, 0.14);
      sproutRef.current.scale.set(next, next, next);
      sproutRef.current.visible = next > 0.02;
    }

    if (rainbowRef.current && !reducedMotion) {
      rainbowRef.current.position.y = 4.6 + Math.sin(t * 0.4) * 0.25;
    }
  });

  return (
    <group ref={rootRef} name="final-page-new-beginning" visible={false}>
      {/* Warm cream open parchment horizon plane */}
      <mesh position={[0, 0, -452]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[36, 48]} />
        <meshStandardMaterial color="#fbf3e4" roughness={0.92} />
      </mesh>

      {/* Ornate Golden Archway Framing the Horizon */}
      <mesh position={[0, 4.2, -460]}>
        <torusGeometry args={[10.5, 0.42, 12, 48, Math.PI]} />
        <meshStandardMaterial
          color="#f4c368"
          emissive="#f4c368"
          emissiveIntensity={0.42}
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* Subtle Pastel Rainbow Arc */}
      <mesh ref={rainbowRef} position={[0, 4.6, -466]}>
        <torusGeometry args={[13.2, 0.65, 10, 48, Math.PI]} />
        <meshBasicMaterial color="#ffd5e5" transparent opacity={0.38} />
      </mesh>

      {/* Floating Open Storybook (closes gracefully when contact succeeds!) */}
      <group position={[1.8, 2.35, -452]} rotation={[0.25, -0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[2.2, 0.24, 1.55]} />
          <meshStandardMaterial color="#561428" roughness={0.5} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[2.0, 0.08, 1.4]} />
          <meshStandardMaterial color="#fbf3e4" roughness={0.85} />
        </mesh>
      </group>

      {/* Brass Compass resting near visitor view */}
      <group position={[-1.4, 0.18, -448]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.45, 0.45, 0.14, 24]} />
          <meshStandardMaterial color="#d8a246" metalness={0.85} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <coneGeometry args={[0.08, 0.55, 6]} />
          <meshStandardMaterial
            color="#2ec4b6"
            emissive="#2ec4b6"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      {/* Circling Mechanical Bird Companion */}
      <group ref={birdOrbitRef} position={[0, 4.4, -450]}>
        <MechanicalBird position={[3.6, 0, 0]} flying scale={1.45} reducedMotion={reducedMotion} />
      </group>

      {/* Sprouting New World Tree (grows ONLY on genuine contact success!) */}
      <group ref={sproutRef} position={[1.8, 2.55, -452]} visible={false} scale={[0.001, 0.001, 0.001]}>
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.14, 0.26, 2.4, 10]} />
          <meshStandardMaterial color="#8f5c43" roughness={0.8} />
        </mesh>
        {[
          [0, 2.9, 0, '#7de0b8'],
          [-0.85, 2.4, 0.3, '#ffa3b5'],
          [0.85, 2.5, -0.2, '#ffd94a'],
          [0.2, 3.3, 0.6, '#b5a0e8'],
        ].map(([x, y, z, col], i) => (
          <mesh key={i} position={[x as number, y as number, z as number]}>
            <icosahedronGeometry args={[0.65, 0]} />
            <meshStandardMaterial color={col as string} roughness={0.72} flatShading />
          </mesh>
        ))}
      </group>

      <directionalLight position={[10, 16, -440]} color="#fff7e6" intensity={2.2} />
      <pointLight position={[0, 7, -448]} color="#f4c368" intensity={20} distance={48} decay={1.2} />
    </group>
  );
}
