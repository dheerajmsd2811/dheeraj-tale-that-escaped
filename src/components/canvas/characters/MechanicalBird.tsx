'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MechanicalBirdProps {
  /** Base world/local anchor around which the bird hovers or perches */
  position?: [number, number, number];
  flying?: boolean;
  scale?: number;
  reducedMotion?: boolean;
}

/**
 * Tiny handcrafted copper-and-emerald mechanical songbird with brass gear wings
 * and sapphire eyes — matches Stage 2 Keeper/Artifacts Concept Sheet.
 */
export function MechanicalBird({
  position = [0, 0, 0],
  flying = true,
  scale = 1,
  reducedMotion = false,
}: MechanicalBirdProps) {
  const rootRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current && flying && !reducedMotion) {
      rootRef.current.position.y = position[1] + Math.sin(t * 3.1) * 0.14;
      rootRef.current.rotation.z = Math.sin(t * 1.9) * 0.08;
    }
    if (leftWingRef.current && rightWingRef.current) {
      const flap = flying && !reducedMotion ? Math.sin(t * 14.5) * 0.65 : -0.2;
      leftWingRef.current.rotation.z = 0.25 + flap;
      rightWingRef.current.rotation.z = -0.25 - flap;
    }
  });

  return (
    <group ref={rootRef} position={position} scale={scale} name="mechanical-bird">
      {/* Copper-emerald ovoid body */}
      <mesh castShadow scale={[0.92, 0.88, 1.25]}>
        <sphereGeometry args={[0.13, 18, 16]} />
        <meshStandardMaterial color="#1e8a6e" roughness={0.4} metalness={0.55} />
      </mesh>
      {/* Brass chest plate */}
      <mesh position={[0, -0.02, 0.075]} scale={[0.72, 0.72, 0.7]}>
        <sphereGeometry args={[0.1, 14, 14]} />
        <meshStandardMaterial color="#c87544" roughness={0.34} metalness={0.78} />
      </mesh>
      {/* Head + golden beak */}
      <mesh position={[0, 0.11, 0.11]} castShadow>
        <sphereGeometry args={[0.082, 16, 14]} />
        <meshStandardMaterial color="#c87544" roughness={0.36} metalness={0.72} />
      </mesh>
      <mesh position={[0, 0.1, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.028, 0.085, 6]} />
        <meshStandardMaterial color="#f4c368" roughness={0.28} metalness={0.85} />
      </mesh>
      {/* Sapphire eyes */}
      <mesh position={[0.048, 0.13, 0.165]}>
        <sphereGeometry args={[0.017, 10, 10]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.65}
          roughness={0.18}
        />
      </mesh>
      <mesh position={[-0.048, 0.13, 0.165]}>
        <sphereGeometry args={[0.017, 10, 10]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.65}
          roughness={0.18}
        />
      </mesh>
      {/* Tail feathers */}
      <mesh position={[0, 0.03, -0.2]} rotation={[0.45, 0, 0]}>
        <boxGeometry args={[0.11, 0.018, 0.18]} />
        <meshStandardMaterial color="#1e8a6e" roughness={0.42} metalness={0.6} />
      </mesh>
      {/* Articulated brass gear wings */}
      <group ref={leftWingRef} position={[0.1, 0.06, 0]}>
        <mesh position={[0.13, 0, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.26, 0.018, 0.11]} />
          <meshStandardMaterial color="#d8924f" roughness={0.32} metalness={0.82} />
        </mesh>
        <mesh position={[0.07, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.012, 6, 12]} />
          <meshStandardMaterial color="#f4c368" roughness={0.28} metalness={0.88} />
        </mesh>
      </group>
      <group ref={rightWingRef} position={[-0.1, 0.06, 0]}>
        <mesh position={[-0.13, 0, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.26, 0.018, 0.11]} />
          <meshStandardMaterial color="#d8924f" roughness={0.32} metalness={0.82} />
        </mesh>
        <mesh position={[-0.07, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.012, 6, 12]} />
          <meshStandardMaterial color="#f4c368" roughness={0.28} metalness={0.88} />
        </mesh>
      </group>
    </group>
  );
}
