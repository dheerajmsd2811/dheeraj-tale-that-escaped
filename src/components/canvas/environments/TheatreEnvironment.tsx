'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TESTIMONIALS } from '@/data/portfolio';

interface TheatreEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onSelectTestimonial: (author: string) => void;
}

/**
 * CHAPTER 06 — THEATRE OF MANY VOICES (59–70%, world z = -248 → -300):
 * Palette: Crimson #8F1D32, Indigo #1B1E4B, Gold #E5B84B, Rose #E07A90.
 * Grand surreal storybook theatre with velvet curtains, curved rose-gold balconies,
 * giant proscenium clock, silhouette audience, cursor-reactive golden spotlight,
 * and 3 clickable stage performances for genuine testimonials!
 */
export function TheatreEnvironment({
  progressRef,
  reducedMotion,
  onSelectTestimonial,
}: TheatreEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const spotConeRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame(() => {
    const p = progressRef.current;
    if (!rootRef.current) return;

    const visible = p >= 0.54 && p <= 0.745;
    rootRef.current.visible = visible;
    if (!visible) return;

    // Cursor-reactive golden stage spotlight!
    if (spotConeRef.current && !reducedMotion) {
      spotConeRef.current.position.x = THREE.MathUtils.lerp(
        spotConeRef.current.position.x,
        pointer.x * 4.2,
        0.1
      );
      spotConeRef.current.rotation.z = THREE.MathUtils.lerp(
        spotConeRef.current.rotation.z,
        pointer.x * -0.18,
        0.1
      );
    }
  });

  const stageSeats = [-4.6, 0, 4.6];

  return (
    <group ref={rootRef} name="theatre-of-many-voices" visible={false}>
      {/* Grand Circular Wooden Stage */}
      <mesh position={[0, 0.25, -274]} receiveShadow castShadow>
        <cylinderGeometry args={[8.5, 9.2, 0.85, 40]} />
        <meshStandardMaterial color="#421828" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.69, -274]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.9, 8.45, 48]} />
        <meshStandardMaterial color="#e5b84b" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Towering Crimson Velvet Proscenium Curtains */}
      {[-8.8, 8.8].map((x, i) => (
        <mesh key={i} position={[x, 6.2, -280]} castShadow>
          <boxGeometry args={[4.4, 14, 1.4]} />
          <meshStandardMaterial color="#8f1d32" roughness={0.88} />
        </mesh>
      ))}
      <mesh position={[0, 12.2, -280]}>
        <boxGeometry args={[22, 2.4, 1.6]} />
        <meshStandardMaterial color="#701325" roughness={0.85} />
      </mesh>
      {/* Ornate Proscenium Entrance Clock */}
      <group position={[0, 11.4, -278.9]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.65, 1.65, 0.35, 32]} />
          <meshStandardMaterial color="#e5b84b" metalness={0.84} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <circleGeometry args={[1.45, 28]} />
          <meshStandardMaterial color="#fbf3e4" roughness={0.65} />
        </mesh>
      </group>

      {/* Ornate Curved Rose-Gold Balconies flanking left/right */}
      {[-12.5, 12.5].map((x, i) => (
        <group key={i} position={[x, 4.2, -272]}>
          <mesh>
            <boxGeometry args={[2.8, 1.2, 16]} />
            <meshStandardMaterial color="#e07a90" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <boxGeometry args={[2.9, 0.18, 16]} />
            <meshStandardMaterial color="#e5b84b" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Backlit anonymous silhouettes watching peacefully */}
          {[-4.5, -1.5, 1.5, 4.5].map((z, k) => (
            <group key={k} position={[i === 0 ? 0.6 : -0.6, 1.45, z]}>
              <mesh>
                <capsuleGeometry args={[0.28, 0.55, 6, 10]} />
                <meshStandardMaterial color="#12122e" roughness={0.9} />
              </mesh>
              <mesh position={[0, 0.65, 0]}>
                <sphereGeometry args={[0.22, 10, 10]} />
                <meshStandardMaterial color="#12122e" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* 3 Genuine Testimonial Stage Pedestals */}
      {TESTIMONIALS.map((item, idx) => (
        <group
          key={item.author}
          position={[stageSeats[idx], 0.72, -274.5]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectTestimonial(item.author);
          }}
        >
          <mesh position={[0, 0.65, 0]} castShadow>
            <cylinderGeometry args={[0.68, 0.85, 1.3, 18]} />
            <meshStandardMaterial color="#1b1e4b" roughness={0.55} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <sphereGeometry args={[0.42, 18, 18]} />
            <meshStandardMaterial
              color="#f4c368"
              emissive="#e5b84b"
              emissiveIntensity={0.85}
              roughness={0.28}
              metalness={0.62}
            />
          </mesh>
          <pointLight position={[0, 3.2, 0.4]} color="#f4c368" intensity={5.5} distance={7} />
        </group>
      ))}

      {/* Interactive Golden Cursor Spotlight Cone */}
      <mesh
        ref={spotConeRef}
        position={[0, 5.5, -273.5]}
        rotation={[0.08, 0, 0]}
      >
        <coneGeometry args={[3.4, 11.2, 24, 1, true]} />
        <meshBasicMaterial
          color="#f7d683"
          transparent
          opacity={0.09}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight position={[0, 11, -270]} color="#e5b84b" intensity={26} distance={50} decay={1.3} />
      <ambientLight intensity={0.25} color="#c99bb8" />
    </group>
  );
}
