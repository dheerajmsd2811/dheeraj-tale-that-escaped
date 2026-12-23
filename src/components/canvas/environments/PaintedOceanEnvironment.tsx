'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS } from '@/data/portfolio';

interface PaintedOceanEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onSelectProject: (projectId: string) => void;
  openedProjects: string[];
}

/**
 * CHAPTER 03 — THE PAINTED OCEAN (19–33%, world z = -56 → -134):
 * Palette: Turquoise #1BB3B8, Cobalt #1E4B9E, Coral #FF7B6B, Pink #FFA3B5, Aqua #7CE8E0.
 * Features swirling liquid-paint waves, giant sky paintbrushes, painted cloud strokes,
 * illustrated paper-and-wood sailing ship with Brass Compass bow lantern, The Painter
 * silhouette, and 12 distinct interactive floating project island monuments!
 */
export function PaintedOceanEnvironment({
  progressRef,
  reducedMotion,
  onSelectProject,
  openedProjects,
}: PaintedOceanEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const shipRef = useRef<THREE.Group>(null);
  const oceanRef = useRef<THREE.Mesh>(null);
  const brushesRef = useRef<THREE.Group>(null);

  const islandPositions = useMemo(() => {
    return PROJECTS.map((proj, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const laneZ = -68 - Math.floor(i / 2) * 9.5;
      const laneX = side * (6.2 + (i % 3) * 1.4);
      return { proj, pos: [laneX, 0.35, laneZ] as [number, number, number] };
    });
  }, []);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    const visible = p >= 0.145 && p <= 0.385;
    rootRef.current.visible = visible;
    if (!visible) return;

    // Gentle liquid-paint wave bob on ocean surface
    if (oceanRef.current && !reducedMotion) {
      oceanRef.current.position.y = -0.35 + Math.sin(t * 0.9) * 0.14;
    }

    // Ship glides seamlessly from Ch 02 wooden dock (z = -58) to Clockwork harbour (z = -132)!
    if (shipRef.current) {
      const u = THREE.MathUtils.clamp((p - 0.19) / 0.14, 0, 1);
      shipRef.current.position.set(
        Math.sin(u * Math.PI * 2) * 1.25,
        0.18 + (reducedMotion ? 0 : Math.sin(t * 2.1) * 0.12),
        THREE.MathUtils.lerp(-58, -130, u)
      );
      shipRef.current.rotation.z = reducedMotion ? 0 : Math.sin(t * 1.6) * 0.04;
      shipRef.current.rotation.y = Math.cos(u * Math.PI * 2) * 0.09;
    }

    // Giant wooden paintbrushes drifting smoothly across sky
    if (brushesRef.current && !reducedMotion) {
      brushesRef.current.children.forEach((b, i) => {
        b.position.y = 11.5 + Math.sin(t * 0.5 + i * 2) * 0.8;
        b.rotation.z = -0.45 + Math.sin(t * 0.4 + i) * 0.08;
      });
    }
  });

  return (
    <group ref={rootRef} name="painted-ocean" visible={false}>
      {/* Transition Wooden Dock extending from Ch 02 Castle edge */}
      <group position={[0, 0.72, -59]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[2.8, 0.24, 9.0]} />
          <meshStandardMaterial color="#704029" roughness={0.74} />
        </mesh>
        {[-1.1, 1.1].map((x) =>
          [-3.2, 0, 3.2].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.9, z]}>
              <cylinderGeometry args={[0.14, 0.16, 2.2, 10]} />
              <meshStandardMaterial color="#4a291a" roughness={0.85} />
            </mesh>
          ))
        )}
      </group>

      {/* Enormous Liquid-Paint Ocean Plane blending turquoise/cobalt/coral/pink ribbons */}
      <mesh
        ref={oceanRef}
        position={[0, -0.35, -96]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[120, 92, 24, 24]} />
        <meshPhysicalMaterial
          color="#1bb3b8"
          emissive="#124e8a"
          emissiveIntensity={0.28}
          roughness={0.24}
          metalness={0.18}
          clearcoat={0.65}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Swirling Coral, Pink & Cobalt Paint Current Bands */}
      {[
        { z: -68, x: -3.5, color: '#ffa3b5', w: 28 },
        { z: -82, x: 4.0, color: '#1e4b9e', w: 34 },
        { z: -98, x: -2.5, color: '#ff7b6b', w: 30 },
        { z: -112, x: 3.0, color: '#7ce8e0', w: 36 },
        { z: -127, x: 0.0, color: '#c87544', w: 22 }, // Copper river blending into Ch 04!
      ].map((band, i) => (
        <mesh
          key={i}
          position={[band.x, -0.22, band.z]}
          rotation={[-Math.PI / 2, 0, (i % 2 === 0 ? 1 : -1) * 0.18]}
        >
          <planeGeometry args={[band.w, 6.2]} />
          <meshStandardMaterial
            color={band.color}
            roughness={0.3}
            transparent
            opacity={0.72}
          />
        </mesh>
      ))}

      {/* Illustrated Paper-and-Wood Sailing Ship carrying bow compass lantern */}
      <group ref={shipRef} position={[0, 0.2, -62]} name="illustrated-ship">
        {/* Dark timber hull */}
        <mesh castShadow receiveShadow position={[0, 0.28, 0]}>
          <boxGeometry args={[1.55, 0.56, 3.1]} />
          <meshStandardMaterial color="#4e2a1b" roughness={0.7} />
        </mesh>
        {/* Tapered bow prow */}
        <mesh position={[0, 0.34, -1.78]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
          <cylinderGeometry args={[0.08, 0.95, 0.85, 4]} />
          <meshStandardMaterial color="#5c3423" roughness={0.68} />
        </mesh>
        {/* Mast & cream folded-paper sails */}
        <mesh position={[0, 1.85, -0.15]}>
          <cylinderGeometry args={[0.06, 0.09, 3.1, 10]} />
          <meshStandardMaterial color="#6e422b" roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.05, -0.35]} rotation={[0.08, 0, 0]} castShadow>
          <planeGeometry args={[2.1, 1.5]} />
          <meshStandardMaterial color="#fbf1dc" roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 1.15, -0.4]} rotation={[0.06, 0, 0]} castShadow>
          <planeGeometry args={[2.55, 0.95]} />
          <meshStandardMaterial color="#ffa3b5" roughness={0.75} side={THREE.DoubleSide} />
        </mesh>
        {/* Brass Compass bow lantern */}
        <mesh position={[0, 0.88, -2.05]}>
          <sphereGeometry args={[0.14, 14, 14]} />
          <meshStandardMaterial
            color="#ffe59c"
            emissive="#2ec4b6"
            emissiveIntensity={2.2}
          />
        </mesh>
        <pointLight position={[0, 1.1, -2.1]} color="#7ce8e0" intensity={4.5} distance={9} />
      </group>

      {/* The Painter waiting on central mid-ocean island */}
      <group position={[3.2, 0.4, -84]}>
        <mesh position={[0, 0, 0]} receiveShadow>
          <cylinderGeometry args={[2.2, 1.6, 1.4, 16]} />
          <meshStandardMaterial color="#ffa3b5" roughness={0.8} />
        </mesh>
        {/* Painter silhouette with tall hat & brush */}
        <mesh position={[0, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.44, 1.85, 14]} />
          <meshStandardMaterial color="#1e4b9e" roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.7, 0]}>
          <sphereGeometry args={[0.2, 14, 14]} />
          <meshStandardMaterial color="#fce6ce" roughness={0.6} />
        </mesh>
        <mesh position={[0, 2.95, 0]} rotation={[0.12, 0, 0.25]}>
          <cylinderGeometry args={[0.38, 0.22, 0.14, 14]} />
          <meshStandardMaterial color="#ff7b6b" roughness={0.7} />
        </mesh>
      </group>

      {/* 12 Distinct Floating Project Islands (click directly in 3D or via showcase bar!) */}
      {islandPositions.map(({ proj, pos }) => {
        const visited = openedProjects.includes(proj.id);
        return (
          <group
            key={proj.id}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(proj.id);
            }}
          >
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[2.35, 1.6, 1.15, 16]} />
              <meshStandardMaterial color="#f5e6cf" roughness={0.82} />
            </mesh>
            {/* Architectural project monument colored by verified project accent */}
            <mesh position={[0, 1.55, 0]} castShadow>
              <boxGeometry args={[1.65, 2.0, 0.35]} />
              <meshStandardMaterial
                color={proj.accent}
                emissive={visited ? proj.accent : '#000000'}
                emissiveIntensity={visited ? 0.35 : 0}
                roughness={0.42}
                metalness={0.2}
              />
            </mesh>
            <mesh position={[0, 1.65, 0.2]}>
              <planeGeometry args={[1.28, 1.45]} />
              <meshStandardMaterial color="#fbf3e4" roughness={0.68} />
            </mesh>
            {/* Floating halo beacon if explored */}
            {visited && (
              <mesh position={[0, 3.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.55, 0.05, 8, 24]} />
                <meshBasicMaterial color="#ffe373" />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Giant Wooden Paintbrushes Gliding Overhead */}
      <group ref={brushesRef}>
        {[
          [-10, 12, -78, '#ff7b6b'],
          [11, 13, -96, '#7ce8e0'],
          [-8, 11, -114, '#ffa3b5'],
        ].map(([x, y, z, bristle], i) => (
          <group
            key={i}
            position={[x as number, y as number, z as number]}
            rotation={[0.1, 0.3, -0.45]}
          >
            <mesh>
              <cylinderGeometry args={[0.32, 0.45, 9.5, 12]} />
              <meshStandardMaterial color="#8f5534" roughness={0.7} />
            </mesh>
            <mesh position={[0, 5.2, 0]}>
              <cylinderGeometry args={[0.58, 0.46, 1.4, 12]} />
              <meshStandardMaterial color="#c9a24b" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh position={[0, 6.8, 0]}>
              <coneGeometry args={[0.72, 2.2, 12]} />
              <meshStandardMaterial color={bristle as string} roughness={0.8} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Sunlit ocean lighting */}
      <pointLight position={[0, 12, -92]} color="#7ce8e0" intensity={26} distance={70} decay={1.2} />
      <directionalLight position={[18, 22, -75]} color="#fff1dc" intensity={1.8} />
    </group>
  );
}
