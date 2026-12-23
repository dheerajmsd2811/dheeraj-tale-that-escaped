'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createUnfinishedClockTexture } from '../shaders/materials';
import type { BridgePieceId } from '@/state/storyStore';

interface UnfinishedKingdomEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  placedPieces: BridgePieceId[];
  onPlacePiece: (piece: BridgePieceId) => void;
  compassCollected: boolean;
  onCollectCompass: () => void;
}

/**
 * CHAPTER 02 — KINGDOM OF UNFINISHED THINGS (08–19% master timeline):
 * Interactive 3-piece bridge repair puzzle right inside 3D space (Structural,
 * Connection, Surface) + castle healing reaction + Brass Compass pickup!
 */
export function UnfinishedKingdomEnvironment({
  progressRef,
  reducedMotion,
  placedPieces,
  onPlacePiece,
  compassCollected,
  onCollectCompass,
}: UnfinishedKingdomEnvironmentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const fallingPlankRef = useRef<THREE.Mesh>(null);
  const clockRef = useRef<THREE.Group>(null);
  const floatingArchesRef = useRef<THREE.Group>(null);
  const compassRef = useRef<THREE.Group>(null);

  const clockTex = useMemo(() => createUnfinishedClockTexture(), []);
  const riverGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, -4.5, -36),
      new THREE.Vector3(-2.6, 0.4, -39),
      new THREE.Vector3(-5.8, 5.2, -43),
      new THREE.Vector3(-3.0, 10.6, -46),
      new THREE.Vector3(-6.2, 16.4, -49),
    ]);
    return new THREE.TubeGeometry(curve, 44, 0.85, 12, false);
  }, []);

  useEffect(() => {
    return () => {
      clockTex.dispose();
      riverGeo.dispose();
    };
  }, [clockTex, riverGeo]);

  const hasStruct = placedPieces.includes('structural');
  const hasConn = placedPieces.includes('connection');
  const hasSurf = placedPieces.includes('surface');
  const repairRatio = placedPieces.length / 3;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = progressRef.current;
    if (!rootRef.current) return;

    const visible = p >= 0.048 && p <= 0.245;
    rootRef.current.visible = visible;
    if (!visible) return;

    const emerge = THREE.MathUtils.smoothstep(p, 0.049, 0.072);
    rootRef.current.position.y = THREE.MathUtils.lerp(-14, 0, emerge);
    rootRef.current.scale.setScalar(THREE.MathUtils.lerp(0.55, 1, emerge));

    if (fallingPlankRef.current) {
      const drop = hasStruct ? 0 : THREE.MathUtils.clamp((p - 0.074) / 0.015, 0, 1);
      fallingPlankRef.current.position.y = hasStruct ? 0 : -drop * drop * 9.5;
      fallingPlankRef.current.rotation.x = hasStruct ? 0 : drop * 1.45;
      fallingPlankRef.current.rotation.z = hasStruct ? 0 : drop * 0.65;
    }

    if (clockRef.current && !reducedMotion) {
      clockRef.current.position.y = 7.45 + Math.sin(t * 0.7) * 0.25;
      clockRef.current.rotation.z = Math.sin(t * 0.35) * 0.06;
    }

    if (floatingArchesRef.current && !reducedMotion) {
      floatingArchesRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(t * 0.9 + i * 1.4) * 0.002;
        child.rotation.y += 0.003 * (i % 2 === 0 ? 1 : -1);
      });
    }

    if (compassRef.current && !reducedMotion) {
      compassRef.current.rotation.y = t * 1.1;
      compassRef.current.position.y = 2.6 + Math.sin(t * 2.4) * 0.16;
    }
  });

  return (
    <group ref={rootRef} name="unfinished-kingdom" visible={false}>
      {/* Arrival Island */}
      <group position={[0, -0.35, -28.0]}>
        <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[4.8, 3.1, 2.0, 24]} />
          <meshStandardMaterial color="#ff9f6e" roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.29, 0]} receiveShadow>
          <cylinderGeometry args={[4.85, 4.78, 0.2, 24]} />
          <meshStandardMaterial color="#ffe373" roughness={0.78} />
        </mesh>
      </group>

      {/* Broken Bridge & Interactive 3-Piece Snap Slots */}
      <group position={[0, 0.96, -32.6]}>
        <mesh position={[0, 0, 0.9]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.22, 2.1]} />
          <meshStandardMaterial color="#d8c3eb" roughness={0.78} />
        </mesh>

        {/* Slot 1: Structural piece */}
        <mesh ref={fallingPlankRef} position={[0, 0, -0.8]} castShadow>
          <boxGeometry args={[2.15, 0.22, 1.2]} />
          <meshStandardMaterial
            color={hasStruct ? '#ff9f4a' : '#ff7b6b'}
            emissive={hasStruct ? '#ffae4a' : '#000000'}
            emissiveIntensity={hasStruct ? 0.28 : 0}
            roughness={0.62}
          />
        </mesh>

        {/* Slot 2: Connection piece */}
        <mesh position={[0, 0, -2.5]} castShadow={hasConn}>
          <boxGeometry args={[2.15, 0.22, 1.35]} />
          <meshStandardMaterial
            color={hasConn ? '#b5a0e8' : '#ffe373'}
            emissive={hasConn ? '#9f7ee8' : '#ffae4a'}
            emissiveIntensity={hasConn ? 0.3 : 0.4}
            transparent={!hasConn}
            opacity={hasConn ? 1 : 0.3}
          />
        </mesh>

        {/* Slot 3: Surface piece */}
        <mesh position={[0, 0, -4.25]} castShadow={hasSurf}>
          <boxGeometry args={[2.15, 0.22, 1.4]} />
          <meshStandardMaterial
            color={hasSurf ? '#ffe373' : '#ffe373'}
            emissive={hasSurf ? '#f4c368' : '#ffae4a'}
            emissiveIntensity={hasSurf ? 0.25 : 0.38}
            transparent={!hasSurf}
            opacity={hasSurf ? 1 : 0.28}
          />
        </mesh>
      </group>

      {/* Unplaced clickable floating puzzle shards! */}
      {!hasStruct && (
        <mesh
          position={[-3.3, 2.2, -33.2]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onPlacePiece('structural');
          }}
        >
          <boxGeometry args={[0.95, 0.4, 0.95]} />
          <meshStandardMaterial color="#ff7b6b" emissive="#ff7b6b" emissiveIntensity={0.45} />
        </mesh>
      )}
      {!hasConn && (
        <mesh
          position={[3.4, 2.4, -34.0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onPlacePiece('connection');
          }}
        >
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial color="#b5a0e8" emissive="#b5a0e8" emissiveIntensity={0.45} />
        </mesh>
      )}
      {!hasSurf && (
        <mesh
          position={[2.7, 2.0, -31.8]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onPlacePiece('surface');
          }}
        >
          <boxGeometry args={[1.15, 0.22, 0.68]} />
          <meshStandardMaterial color="#ffe373" emissive="#f4c368" emissiveIntensity={0.42} />
        </mesh>
      )}

      {/* Far Sculpted Hills & Half-Built Castle (visibly heals as repairRatio rises!) */}
      <group position={[0, -0.4, -47]}>
        <mesh position={[0, -1.6, 0]} receiveShadow>
          <cylinderGeometry args={[9.5, 6.2, 6.5, 16]} />
          <meshStandardMaterial color="#b5a0e8" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.65, 0]} receiveShadow>
          <cylinderGeometry args={[9.6, 9.4, 0.4, 16]} />
          <meshStandardMaterial color="#ff9f4a" roughness={0.8} />
        </mesh>

        <group position={[1.4, 1.9, 0.5]}>
          <mesh position={[0, 3.6, -2.0]} castShadow receiveShadow>
            <boxGeometry args={[6.4, 7.2, 0.7]} />
            <meshStandardMaterial color="#ff7b6b" roughness={0.75} />
          </mesh>
          <mesh position={[-2.9, 3.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 7.2, 4.4]} />
            <meshStandardMaterial color="#f5a57a" roughness={0.75} />
          </mesh>
          {/* Right side heals visibly as puzzle pieces are snapped in! */}
          {repairRatio > 0.3 && (
            <mesh position={[2.8, 2.2 * repairRatio, 0]} castShadow>
              <boxGeometry args={[0.68, 4.4 * repairRatio, 4.2]} />
              <meshStandardMaterial color="#ff9f6e" roughness={0.72} />
            </mesh>
          )}
          <mesh position={[-0.6, 1.8, -1.25]}>
            <boxGeometry args={[4.4, 3.2, 0.9]} />
            <meshStandardMaterial color="#ffe5a3" emissive="#ffae57" emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[-1.4, 1.2, -0.78]}>
            <boxGeometry args={[1.1, 1.8, 0.12]} />
            <meshStandardMaterial color="#59356e" />
          </mesh>
          <mesh position={[0.4, 1.65, -0.78]}>
            <boxGeometry args={[1.05, 1.1, 0.12]} />
            <meshStandardMaterial color="#fff0c4" emissive="#ffd175" emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[-0.5, 3.45, -0.4]} castShadow>
            <boxGeometry args={[4.9, 0.28, 3.0]} />
            <meshStandardMaterial color="#ff9f4a" />
          </mesh>
          <mesh position={[-0.6, 5.1, -1.25]}>
            <boxGeometry args={[4.2, 2.6, 0.9]} />
            <meshStandardMaterial color="#d8c3ff" emissive="#9a7fd9" emissiveIntensity={0.38} />
          </mesh>
          <mesh position={[-0.6, 5.15, -0.76]}>
            <circleGeometry args={[0.62, 18]} />
            <meshStandardMaterial color="#fff3cf" emissive="#ffe085" emissiveIntensity={0.85} />
          </mesh>
          <mesh position={[-1.4, 8.8, -0.5]} castShadow>
            <coneGeometry args={[2.6, 3.6, 4, 1, false, 0, Math.PI * (1.35 + repairRatio * 0.65)]} />
            <meshStandardMaterial color="#7d5cb8" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[3.6, 5.2, -0.6]} castShadow>
            <cylinderGeometry args={[1.45, 1.6, 5.2, 12]} />
            <meshStandardMaterial color="#ff9f4a" />
          </mesh>
          <mesh position={[3.6, 9.6, -0.6]} castShadow>
            <coneGeometry args={[1.85, 3.2, 12]} />
            <meshStandardMaterial color="#ffe373" />
          </mesh>
        </group>

        {/* Circular 5-Door Skill Hub Pillars in rear plaza */}
        {[0, 1, 2, 3, 4].map((d) => {
          const a = ((d - 2) / 5) * Math.PI * 0.85;
          const colors = ['#ff7b6b', '#ff9f4a', '#b5a0e8', '#ffe373', '#2ec4b6'];
          return (
            <mesh key={d} position={[Math.sin(a) * 6.2, 3.1, -4.5 + Math.cos(a) * -1.4]} castShadow>
              <boxGeometry args={[1.15, 2.8, 0.35]} />
              <meshStandardMaterial color={colors[d]} roughness={0.55} />
            </mesh>
          );
        })}

        <group ref={floatingArchesRef}>
          {[
            [-5.2, 6.2, 2.2],
            [5.8, 4.8, 3.1],
            [-2.2, 9.5, -2.4],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]}>
              <torusGeometry args={[1.15, 0.24, 10, 18, Math.PI * 0.9]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#ffe373' : '#ff7b6b'} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Glowing Brass Compass pickup right before the Ocean dock! */}
      {!compassCollected && (
        <group
          ref={compassRef}
          position={[0, 2.6, -44]}
          onClick={(e) => {
            e.stopPropagation();
            onCollectCompass();
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 0.16, 24]} />
            <meshStandardMaterial color="#d8a246" metalness={0.86} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <coneGeometry args={[0.1, 0.65, 6]} />
            <meshStandardMaterial color="#2ec4b6" emissive="#2ec4b6" emissiveIntensity={1.6} />
          </mesh>
          <pointLight color="#2ec4b6" intensity={5} distance={6} />
        </group>
      )}

      {/* Upward-flowing river */}
      <mesh geometry={riverGeo}>
        <meshStandardMaterial
          color="#a798f2"
          emissive="#64d2d9"
          emissiveIntensity={0.42}
          roughness={0.22}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Upside-down trees */}
      {[
        { pos: [-8.2, 5.4, -33.2] as [number, number, number], s: 0.88 },
        { pos: [7.6, 6.2, -34.8] as [number, number, number], s: 0.86 },
      ].map((isl, i) => (
        <group key={i} position={isl.pos} scale={isl.s}>
          <mesh castShadow>
            <dodecahedronGeometry args={[2.1, 0]} />
            <meshStandardMaterial color="#b5a0e8" roughness={0.85} flatShading />
          </mesh>
          <mesh position={[0, -2.3, 0]}>
            <cylinderGeometry args={[0.24, 0.36, 1.9, 8]} />
            <meshStandardMaterial color="#8f5348" />
          </mesh>
          <mesh position={[0, -3.5, 0]} castShadow>
            <icosahedronGeometry args={[1.25, 0]} />
            <meshStandardMaterial color={i === 0 ? '#ff7b6b' : '#ffe373'} flatShading />
          </mesh>
        </group>
      ))}

      {/* Giant Clock Missing Numerals */}
      <group ref={clockRef} position={[-5.1, 7.45, -42.5]} rotation={[0.04, 0.28, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[2.8, 2.8, 0.36, 36]} />
          <meshStandardMaterial color="#ff9f4a" metalness={0.35} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <circleGeometry args={[2.68, 36]} />
          <meshStandardMaterial map={clockTex} roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.58, 0.25]}>
          <boxGeometry args={[0.14, 1.3, 0.08]} />
          <meshStandardMaterial color="#4c2648" />
        </mesh>
        <mesh position={[0.48, 0, 0.25]} rotation={[0, 0, -Math.PI / 2]}>
          <boxGeometry args={[0.1, 1.05, 0.08]} />
          <meshStandardMaterial color="#ff7b6b" />
        </mesh>
      </group>

      <directionalLight position={[14, 18, -18]} color="#ffe8bf" intensity={2.2} />
      <pointLight position={[0, 6, -34]} color="#ffb18a" intensity={18} distance={38} decay={1.4} />
    </group>
  );
}
