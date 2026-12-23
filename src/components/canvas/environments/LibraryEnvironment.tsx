'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createPageTexture,
  createSkyWindowTexture,
  createWoodTexture,
} from '../shaders/materials';

interface LibraryEnvironmentProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * THE LIBRARY BETWEEN WORLDS (Ch 01 — 00–08%):
 * - Scene 1.1: Single golden spark + 160 dust motes forming the outline of a book
 * - Scene 1.2: Monumental impossible hall (instanced 640 books, spiraling staircases,
 *   suspended wall-less doors, mismatched turquoise/violet arched sky windows,
 *   pleated origami paper chandeliers, amber god-rays)
 * - Scene 1.3: 44 escaped fluttering pages swirling from the open book
 * - Scene 1.4: Reading table physically elongates into a plank bridge straight into the portal;
 *   architecture peels outward & radially behind the camera (ZERO crossfade!).
 */
export function LibraryEnvironment({
  progressRef,
  reducedMotion,
}: LibraryEnvironmentProps) {
  const hallRef = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.InstancedMesh>(null);
  const booksRef = useRef<THREE.InstancedMesh>(null);
  const escapedPagesRef = useRef<THREE.Group>(null);
  const bridgePlanksRef = useRef<THREE.Group>(null);
  const sparkRef = useRef<THREE.Mesh>(null);
  const sparkLightRef = useRef<THREE.PointLight>(null);

  const woodTex = useMemo(() => createWoodTexture(), []);
  const skyTurq = useMemo(() => createSkyWindowTexture('turquoise'), []);
  const skyViolet = useMemo(() => createSkyWindowTexture('violet'), []);
  const pageTex = useMemo(() => createPageTexture('script'), []);

  useEffect(() => {
    return () => {
      woodTex.dispose();
      skyTurq.dispose();
      skyViolet.dispose();
      pageTex.dispose();
    };
  }, [woodTex, skyTurq, skyViolet, pageTex]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Precompute 160 dust motes: target book outline coords -> ambient library float coords
  const dustData = useMemo(() => {
    const items = [];
    for (let i = 0; i < 160; i++) {
      // Book outline rectangle in front of table camera
      let bx = 0;
      let by = 1.6;
      const side = i % 4;
      const f = (i / 160) * 4 - Math.floor((i / 160) * 4);
      if (side === 0) {
        bx = -0.95 + f * 1.9;
        by = 1.05;
      } else if (side === 1) {
        bx = -0.95 + f * 1.9;
        by = 2.45;
      } else if (side === 2) {
        bx = -0.95;
        by = 1.05 + f * 1.4;
      } else {
        bx = 0.95;
        by = 1.05 + f * 1.4;
      }
      items.push({
        bookPos: new THREE.Vector3(bx, by, 1.8 + (Math.random() - 0.5) * 0.12),
        hallPos: new THREE.Vector3(
          (Math.random() - 0.5) * 16,
          1.2 + Math.random() * 9.5,
          -1.5 - Math.random() * 11
        ),
        phase: Math.random() * Math.PI * 2,
        size: 0.011 + Math.random() * 0.014,
      });
    }
    return items;
  }, []);

  // Precompute 640 colorful book spines distributed around 8 curved bookcase bays
  const bookCount = 640;
  useEffect(() => {
    if (!booksRef.current) return;
    const palette = [
      '#5c1d32',
      '#7b2d43',
      '#285c63',
      '#2ec4b6',
      '#c48441',
      '#9e5b34',
      '#3a2a5e',
      '#d8c39b',
      '#8f3f4a',
    ];
    const color = new THREE.Color();
    let idx = 0;
    const bayAngles = [-2.55, -1.95, -1.35, -0.78, 0.78, 1.35, 1.95, 2.55];
    for (let b = 0; b < bayAngles.length; b++) {
      const a = bayAngles[b];
      const radius = 10.6;
      const cx = Math.sin(a) * radius;
      const cz = -Math.cos(a) * radius - 1.5;
      for (let shelf = 0; shelf < 8; shelf++) {
        for (let k = 0; k < 10; k++) {
          if (idx >= bookCount) break;
          const offset = (k - 4.5) * 0.31;
          const tx = Math.cos(a) * offset;
          const tz = Math.sin(a) * offset;
          dummy.position.set(cx + tx, 0.8 + shelf * 1.45, cz + tz);
          dummy.rotation.set(0, -a, (Math.random() - 0.5) * 0.08);
          const h = 0.72 + Math.random() * 0.32;
          dummy.scale.set(0.18 + Math.random() * 0.08, h, 0.38);
          dummy.updateMatrix();
          booksRef.current.setMatrixAt(idx, dummy.matrix);
          color.set(palette[(idx * 7 + shelf) % palette.length]);
          booksRef.current.setColorAt(idx, color);
          idx++;
        }
      }
    }
    booksRef.current.instanceMatrix.needsUpdate = true;
    if (booksRef.current.instanceColor) {
      booksRef.current.instanceColor.needsUpdate = true;
    }
  }, [dummy]);

  // 42 escaped fluttering pages erupting in a spiral vortex
  const escapedPages = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        angle: (i / 42) * Math.PI * 6,
        radius: 0.7 + (i % 7) * 0.75,
        height: 1.4 + (i / 42) * 8.5,
        speed: 0.45 + (i % 5) * 0.14,
        tilt: (Math.random() - 0.5) * 0.7,
      })),
    []
  );

  // 16 bridge plank segments emerging continuously forward from reading table into portal (-Z)!
  const bridgePlanks = useMemo(() => Array.from({ length: 16 }, (_, i) => i), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = progressRef.current;

    // Scene 1.1 single warm golden light spark
    if (sparkRef.current && sparkLightRef.current) {
      const sparkAlpha = 1 - THREE.MathUtils.smoothstep(p, 0.005, 0.011);
      sparkRef.current.visible = sparkAlpha > 0.01;
      sparkRef.current.position.set(0, 1.7 + Math.sin(t * 2.2) * 0.06, 1.85);
      sparkRef.current.scale.setScalar(0.06 + Math.sin(t * 3.5) * 0.015);
      sparkLightRef.current.intensity = sparkAlpha * 3.8 + 0.35;
    }

    // Dust motes morph smoothly from book outline -> full drifting hall dust
    if (dustRef.current) {
      const scatter = THREE.MathUtils.smoothstep(p, 0.005, 0.014);
      const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.062, 0.073);
      for (let i = 0; i < dustData.length; i++) {
        const d = dustData[i];
        const x = THREE.MathUtils.lerp(d.bookPos.x, d.hallPos.x, scatter);
        const y =
          THREE.MathUtils.lerp(d.bookPos.y, d.hallPos.y, scatter) +
          (reducedMotion ? 0 : Math.sin(t * 0.8 + d.phase) * 0.16);
        const z = THREE.MathUtils.lerp(d.bookPos.z, d.hallPos.z, scatter);
        dummy.position.set(x, y, z);
        const s = d.size * (0.4 + 0.6 * fadeOut);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        dustRef.current.setMatrixAt(i, dummy.matrix);
      }
      dustRef.current.instanceMatrix.needsUpdate = true;
      dustRef.current.visible = fadeOut > 0.02;
    }

    // Physical radial peel-back transformation clears cleanly ahead of portal transit!
    if (hallRef.current) {
      const peel = THREE.MathUtils.smoothstep(p, 0.049, 0.061);
      hallRef.current.visible = p < 0.063;
      hallRef.current.scale.setScalar(THREE.MathUtils.lerp(1, 1.5, peel));
      hallRef.current.position.y = peel * -7.5;
      hallRef.current.position.z = peel * 22.0;
      hallRef.current.rotation.z = peel * 0.14;
    }

    // Escaped fluttering pages burst upwards after book opens
    if (escapedPagesRef.current) {
      const burst = THREE.MathUtils.smoothstep(p, 0.024, 0.036);
      const disperse = THREE.MathUtils.smoothstep(p, 0.058, 0.072);
      escapedPagesRef.current.visible = p > 0.023 && p < 0.074;
      escapedPagesRef.current.children.forEach((mesh, i) => {
        const d = escapedPages[i];
        const a = d.angle + (reducedMotion ? 0 : t * d.speed * 0.45);
        const r = d.radius * (0.25 + burst * 1.15 + disperse * 2.2);
        mesh.position.set(
          Math.sin(a) * r,
          1.25 + d.height * burst + Math.sin(t * 1.4 + i) * 0.25,
          Math.cos(a) * r * 0.75 - 0.5 - disperse * 10
        );
        mesh.rotation.set(
          d.tilt + Math.sin(t * 2.1 + i) * 0.4,
          a * 0.8,
          Math.cos(t * 1.8 + i) * 0.35
        );
        mesh.scale.setScalar(THREE.MathUtils.lerp(0.15, 1, burst));
      });
    }

    // Reading table literally extends plank-by-plank into a soaring bridge to the Unfinished Kingdom!
    if (bridgePlanksRef.current) {
      const extend = THREE.MathUtils.smoothstep(p, 0.0485, 0.06);
      const visible = p < 0.2;
      bridgePlanksRef.current.visible = visible;
      bridgePlanksRef.current.children.forEach((plank, i) => {
        const threshold = (i / bridgePlanks.length) * 0.75;
        const local = THREE.MathUtils.clamp((extend - threshold) / 0.25, 0, 1);
        plank.visible = visible && local > 0.02;
        const targetZ = -1.6 - i * 1.56;
        plank.position.set(
          0,
          THREE.MathUtils.lerp(-1.4, 0.97, THREE.MathUtils.smoothstep(local, 0, 1)),
          targetZ
        );
        plank.scale.set(
          THREE.MathUtils.lerp(0.4, 1, local),
          1,
          THREE.MathUtils.lerp(0.2, 1, local)
        );
      });
    }
  });

  const bayAngles = [-2.55, -1.95, -1.35, -0.78, 0.78, 1.35, 1.95, 2.55];
  const chandelierPositions: [number, number, number][] = [
    [0, 6.2, -1.2],
    [-5.6, 5.8, -4.6],
    [5.6, 5.8, -4.6],
  ];

  return (
    <group name="library-between-worlds">
      {/* Scene 1.1 Single Warm Golden Spark */}
      <mesh ref={sparkRef} position={[0, 1.7, 1.85]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#ffe7a8" />
      </mesh>
      <pointLight
        ref={sparkLightRef}
        position={[0, 1.7, 2.0]}
        color="#f4c368"
        intensity={3.5}
        distance={10}
      />

      {/* Dust motes forming book outline -> drifting library dust */}
      <instancedMesh ref={dustRef} args={[undefined, undefined, dustData.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#ffe4a3" transparent opacity={0.78} />
      </instancedMesh>

      {/* Main Monumental Library Hall */}
      <group ref={hallRef}>
        {/* Deep stone circular floor */}
        <mesh position={[0, 0, -1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[14.5, 48]} />
          <meshStandardMaterial color="#1f1129" roughness={0.86} metalness={0.08} />
        </mesh>
        {/* Subtle brass inlay compass rings on floor */}
        {[3.2, 6.4, 9.4].map((r, i) => (
          <mesh key={i} position={[0, 0.015, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r, r + 0.07, 64]} />
            <meshStandardMaterial
              color="#c89a4d"
              roughness={0.42}
              metalness={0.75}
            />
          </mesh>
        ))}

        {/* 8 Towering Curved Bookcase Bays */}
        {bayAngles.map((a, i) => (
          <group
            key={i}
            position={[Math.sin(a) * 11.1, 6.4, -Math.cos(a) * 11.1 - 1.5]}
            rotation={[0, -a, 0]}
          >
            <mesh receiveShadow>
              <boxGeometry args={[3.7, 13.4, 0.72]} />
              <meshStandardMaterial color="#2b162a" roughness={0.82} />
            </mesh>
            {/* Shelf ledges */}
            {Array.from({ length: 8 }, (_, s) => (
              <mesh key={s} position={[0, -5.95 + s * 1.45, 0.25]}>
                <boxGeometry args={[3.55, 0.09, 0.56]} />
                <meshStandardMaterial color="#4a291f" roughness={0.7} />
              </mesh>
            ))}
            {/* Ornate column molding */}
            <mesh position={[-1.92, 0, 0.28]}>
              <boxGeometry args={[0.24, 13.8, 0.42]} />
              <meshStandardMaterial color="#3d1e32" roughness={0.68} />
            </mesh>
            <mesh position={[1.92, 0, 0.28]}>
              <boxGeometry args={[0.24, 13.8, 0.42]} />
              <meshStandardMaterial color="#3d1e32" roughness={0.68} />
            </mesh>
          </group>
        ))}

        {/* Instanced 640 Colorful Book Spines */}
        <instancedMesh ref={booksRef} args={[undefined, undefined, bookCount]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial roughness={0.76} metalness={0.05} />
        </instancedMesh>

        {/* Tall Arched Gothic Windows Opening Into Mismatched Skies! */}
        {[
          { pos: [-8.4, 6.4, -8.8] as [number, number, number], rotY: 0.72, tex: skyTurq },
          { pos: [8.4, 6.4, -8.8] as [number, number, number], rotY: -0.72, tex: skyViolet },
          { pos: [0, 7.6, -12.6] as [number, number, number], rotY: 0, tex: skyTurq },
        ].map((w, i) => (
          <group key={i} position={w.pos} rotation={[0, w.rotY, 0]}>
            <mesh>
              <planeGeometry args={[3.8, 8.2]} />
              <meshBasicMaterial map={w.tex} />
            </mesh>
            {/* Outer gothic frame */}
            <mesh position={[0, 0, 0.08]}>
              <boxGeometry args={[4.2, 8.5, 0.22]} />
              <meshStandardMaterial color="#2a152e" roughness={0.75} transparent opacity={0.1} />
            </mesh>
            {/* Volumetric god-ray beam slanting inward */}
            <mesh position={[0, -1.8, 3.2]} rotation={[Math.PI * 0.38, 0, 0]}>
              <coneGeometry args={[2.8, 8.8, 24, 1, true]} />
              <meshBasicMaterial
                color={i === 1 ? '#b894ff' : '#4ad6c8'}
                transparent
                opacity={0.045}
                depthWrite={false}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        ))}

        {/* 3 Impossible Spiraling Floating Staircases */}
        {[
          { center: [-6.6, 1.5, -5.8] as [number, number, number], dir: 1 },
          { center: [6.8, 2.2, -5.2] as [number, number, number], dir: -1 },
          { center: [-2.4, 5.4, -9.8] as [number, number, number], dir: 1 },
        ].map((sc, sIdx) => (
          <group key={sIdx} position={sc.center}>
            {Array.from({ length: 16 }, (_, tIdx) => {
              const a = tIdx * 0.34 * sc.dir;
              const r = 1.9;
              return (
                <mesh
                  key={tIdx}
                  position={[Math.cos(a) * r, tIdx * 0.38, Math.sin(a) * r]}
                  rotation={[0, -a, 0]}
                  castShadow
                >
                  <boxGeometry args={[1.15, 0.11, 0.44]} />
                  <meshStandardMaterial color="#5c3626" roughness={0.72} />
                </mesh>
              );
            })}
          </group>
        ))}

        {/* 4 Suspended Wall-Less Doors Hanging Wide of Portal Axis */}
        {[
          { pos: [-6.4, 5.2, -4.8] as [number, number, number], rot: [0.06, 0.55, -0.05] as [number, number, number] },
          { pos: [6.5, 4.9, -4.4] as [number, number, number], rot: [-0.04, -0.58, 0.06] as [number, number, number] },
          { pos: [5.6, 7.6, -8.8] as [number, number, number], rot: [0.08, -0.35, -0.04] as [number, number, number] },
          { pos: [-5.8, 7.8, -8.4] as [number, number, number], rot: [-0.05, 0.35, 0.05] as [number, number, number] },
        ].map((d, i) => (
          <group key={i} position={d.pos} rotation={d.rot}>
            <mesh castShadow>
              <boxGeometry args={[1.15, 2.25, 0.12]} />
              <meshStandardMaterial color="#52291f" roughness={0.68} />
            </mesh>
            {/* Gold door handle */}
            <mesh position={[0.38, -0.05, 0.1]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial color="#f4c368" roughness={0.28} metalness={0.85} />
            </mesh>
            {/* Glowing keyhole hint */}
            <mesh position={[-0.0, 0.0, -0.07]}>
              <planeGeometry args={[0.92, 2.0]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#2ec4b6' : '#f2a65a'} />
            </mesh>
          </group>
        ))}

        {/* 3 Giant Pleated Origami Paper Chandeliers */}
        {chandelierPositions.map((pos, i) => (
          <group key={i} position={pos}>
            <mesh position={[0, 3.2, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 6.4, 8]} />
              <meshStandardMaterial color="#d4a351" metalness={0.75} roughness={0.35} />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[i === 0 ? 1.15 : 0.78, 0]} />
              <meshStandardMaterial
                color="#fff1d6"
                emissive="#f2a65a"
                emissiveIntensity={i === 0 ? 1.15 : 0.85}
                roughness={0.75}
                flatShading
              />
            </mesh>
            <pointLight
              color="#f6b267"
              intensity={i === 0 ? 18 : 9}
              distance={20}
              decay={1.6}
            />
          </group>
        ))}

        {/* High Vaulted Dome Ceiling Silhouette */}
        <mesh position={[0, 14.5, -1.5]}>
          <sphereGeometry args={[15.2, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#180a22" side={THREE.BackSide} roughness={0.95} />
        </mesh>
      </group>

      {/* Grand Carved Wooden Reading Table (Stays grounded while bridge segments stretch from it!) */}
      <group name="reading-table">
        <mesh position={[0, 0.96, 0.15]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.16, 2.35]} />
          <meshStandardMaterial map={woodTex} roughness={0.58} metalness={0.08} />
        </mesh>
        {/* Gold edge trim rail */}
        <mesh position={[0, 0.96, 0.15]}>
          <boxGeometry args={[3.56, 0.05, 2.41]} />
          <meshStandardMaterial color="#c89a4d" roughness={0.38} metalness={0.7} />
        </mesh>
        {/* 4 Carved legs */}
        {[
          [-1.45, 0.45, -0.78],
          [1.45, 0.45, -0.78],
          [-1.45, 0.45, 1.08],
          [1.45, 0.45, 1.08],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.11, 0.085, 0.92, 14]} />
            <meshStandardMaterial color="#3b1f16" roughness={0.72} />
          </mesh>
        ))}
      </group>

      {/* 16 Physical Bridge Planks Extending From Reading Table → Unfinished Kingdom! */}
      <group ref={bridgePlanksRef} name="transforming-table-bridge">
        {bridgePlanks.map((i) => (
          <group key={i} visible={false}>
            <mesh receiveShadow castShadow>
              <boxGeometry args={[2.35, 0.14, 1.38]} />
              <meshStandardMaterial
                map={woodTex}
                color={i > 9 ? '#d8b498' : '#ffffff'}
                roughness={0.62}
              />
            </mesh>
            {/* Glowing gilded guide rail dots */}
            <mesh position={[-1.08, 0.12, 0]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#ffe4a1" />
            </mesh>
            <mesh position={[1.08, 0.12, 0]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#ffe4a1" />
            </mesh>
          </group>
        ))}
      </group>

      {/* 42 Escaped Fluttering Illustrated Pages */}
      <group ref={escapedPagesRef} visible={false}>
        {escapedPages.map((_, i) => (
          <mesh key={i}>
            <planeGeometry args={[0.38, 0.5]} />
            <meshStandardMaterial
              map={pageTex}
              emissive="#f4c368"
              emissiveIntensity={0.22}
              roughness={0.75}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
