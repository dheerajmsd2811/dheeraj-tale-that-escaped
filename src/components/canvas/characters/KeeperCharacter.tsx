'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createKeeperCoatTexture } from '../shaders/materials';

interface KeeperCharacterProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * THE KEEPER — appears ONLY at story-critical moments per Part 2.4:
 *   1. Ch 01 Library (`0.034–0.062`)
 *   2. Ch 06 Theatre wings (`0.595–0.695`)
 *   3. Ch 08 Climax in Restored Library (`0.835–0.935`)
 */
export function KeeperCharacter({
  progressRef,
  reducedMotion,
}: KeeperCharacterProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bookmarksRef = useRef<THREE.Group>(null);
  const coatTex = useMemo(() => createKeeperCoatTexture(), []);

  useEffect(() => {
    return () => coatTex.dispose();
  }, [coatTex]);

  const scraps = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        angle: (i / 7) * Math.PI * 2,
        radius: 0.65 + (i % 3) * 0.16,
        y: 0.35 + (i % 4) * 0.24,
      })),
    []
  );

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const inCh1 = p >= 0.034 && p < 0.062;
    const inCh6 = p >= 0.595 && p < 0.695;
    const inCh8 = p >= 0.835 && p < 0.935;
    const visible = inCh1 || inCh6 || inCh8;
    rootRef.current.visible = visible;
    if (!visible) return;

    const hoverY = reducedMotion ? 0 : Math.sin(t * 1.1) * 0.045;

    if (inCh1) {
      const enter = THREE.MathUtils.smoothstep(p, 0.034, 0.041);
      const recede = THREE.MathUtils.smoothstep(p, 0.052, 0.062);
      rootRef.current.position.set(
        THREE.MathUtils.lerp(3.8, 1.85, enter) + recede * 2.8,
        hoverY,
        THREE.MathUtils.lerp(-4.2, -1.95, enter) - recede * 1.8
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(-0.92, -0.45, enter);
    } else if (inCh6) {
      rootRef.current.position.set(4.8, 0.72 + hoverY, -276.2);
      rootRef.current.rotation.y = -0.65;
    } else {
      rootRef.current.position.set(2.35, hoverY, -402.0);
      rootRef.current.rotation.y = -0.58;
    }

    if (bookmarksRef.current && !reducedMotion) {
      bookmarksRef.current.rotation.y = t * 0.38;
    }
  });

  return (
    <group ref={rootRef} name="the-keeper" visible={false}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.62, 2.1, 24, 1, false]} />
        <meshStandardMaterial map={coatTex} roughness={0.78} metalness={0.04} />
      </mesh>
      <mesh position={[0, 1.98, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.48, 0.42, 20]} />
        <meshStandardMaterial color="#e8dac0" roughness={0.75} />
      </mesh>
      <mesh position={[0, 1.77, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.47, 0.018, 8, 28]} />
        <meshStandardMaterial color="#e5b858" roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh position={[0, 2.24, -0.04]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.16, 0.24, 16, 1, true, Math.PI * 0.65, Math.PI * 1.7]} />
        <meshStandardMaterial color="#4c2648" roughness={0.72} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 2.42, 0.02]}>
        <mesh castShadow>
          <sphereGeometry args={[0.185, 24, 24]} />
          <meshStandardMaterial color="#2a2232" roughness={0.68} />
        </mesh>
        <mesh position={[0, 0.02, 0.13]} scale={[0.92, 0.72, 0.55]}>
          <sphereGeometry args={[0.175, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#f5ecd8" roughness={0.36} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.13, 0.185]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.042, 0.008, 8, 16, Math.PI * 1.2]} />
          <meshStandardMaterial color="#f4c368" roughness={0.28} metalness={0.85} />
        </mesh>
        <mesh position={[0.055, 0.025, 0.205]}>
          <boxGeometry args={[0.042, 0.012, 0.01]} />
          <meshBasicMaterial color="#181222" />
        </mesh>
        <mesh position={[-0.055, 0.025, 0.205]}>
          <boxGeometry args={[0.042, 0.012, 0.01]} />
          <meshBasicMaterial color="#181222" />
        </mesh>
      </group>
      <group ref={bookmarksRef}>
        {scraps.map((s, i) => (
          <mesh
            key={i}
            position={[Math.cos(s.angle) * s.radius, s.y, Math.sin(s.angle) * s.radius]}
            rotation={[0.25 * (i % 3), s.angle + 0.5, 0.18]}
          >
            <planeGeometry args={[0.13, 0.22]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#f6e8cc' : '#2ec4b6'}
              emissive={i % 2 === 0 ? '#6e4e2a' : '#186a62'}
              emissiveIntensity={0.25}
              roughness={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
      <pointLight position={[0.4, 2.2, 0.8]} color="#2ec4b6" intensity={3.2} distance={5.5} />
    </group>
  );
}
