'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBookCoverTexture, createPageTexture } from '../shaders/materials';

interface StorybookProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  ribbonAttached: boolean;
}

/**
 * Central Hero Storybook — mapped to master 0.00–1.00 timeline:
 *   Ch 01 (`0.00–0.072`): table -> vibrates -> opens -> fans pages -> expands portal arch
 *   Ch 02 (`0.072–0.13`): tilted beside INK displaying hand-inked broken-bridge sketch
 *   Ch 08 (`0.83–0.94`): returns wide open on restored Library table!
 */
export function Storybook({
  progressRef,
  reducedMotion,
  ribbonAttached,
}: StorybookProps) {
  const rootRef = useRef<THREE.Group>(null);
  const frontCoverRef = useRef<THREE.Group>(null);
  const fanPagesRef = useRef<THREE.Group>(null);
  const portalRef = useRef<THREE.Group>(null);
  const spineGlowRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftPageMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const coverTex = useMemo(() => createBookCoverTexture(), []);
  const scriptTex = useMemo(() => createPageTexture('script'), []);
  const sketchTex = useMemo(() => createPageTexture('bridge-sketch'), []);
  const portalTex = useMemo(() => createPageTexture('portal-art'), []);

  useEffect(() => {
    return () => {
      coverTex.dispose();
      scriptTex.dispose();
      sketchTex.dispose();
      portalTex.dispose();
    };
  }, [coverTex, scriptTex, sketchTex, portalTex]);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!rootRef.current || !frontCoverRef.current || !fanPagesRef.current || !portalRef.current) {
      return;
    }

    const vibrate =
      p > 0.017 && p < 0.023 && !reducedMotion
        ? Math.sin(t * 48) * 0.018 * THREE.MathUtils.smoothstep(p, 0.017, 0.022)
        : 0;

    if (p < 0.071) {
      const portalLift = THREE.MathUtils.smoothstep(p, 0.049, 0.058);
      const shrinkAfter = THREE.MathUtils.smoothstep(p, 0.066, 0.071);
      rootRef.current.visible = p < 0.07;
      rootRef.current.position.set(
        vibrate,
        1.14 + portalLift * 0.24,
        THREE.MathUtils.lerp(-0.15, -3.2, portalLift)
      );
      rootRef.current.rotation.set(THREE.MathUtils.lerp(-0.04, 0, portalLift), 0, vibrate * 0.8);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(1, 1.35, portalLift) * THREE.MathUtils.lerp(1, 0.55, shrinkAfter)
      );
    } else if (p < 0.145) {
      const landU = THREE.MathUtils.clamp((p - 0.071) / 0.008, 0, 1);
      rootRef.current.visible = true;
      rootRef.current.position.set(
        THREE.MathUtils.lerp(0.6, 0.72, landU),
        THREE.MathUtils.lerp(3.0, 1.38, landU * landU),
        -27.8
      );
      rootRef.current.rotation.set(0.58, -0.18, THREE.MathUtils.lerp(0.65, 0.02, landU));
      rootRef.current.scale.setScalar(0.84);
    } else if (p >= 0.82 && p < 0.945) {
      rootRef.current.visible = true;
      rootRef.current.position.set(0, 1.24, -400.0);
      rootRef.current.rotation.set(0.16, 0, 0);
      rootRef.current.scale.setScalar(1.2);
    } else {
      rootRef.current.visible = false;
    }

    const openU = THREE.MathUtils.smoothstep(p, 0.021, 0.029);
    frontCoverRef.current.rotation.z =
      p >= 0.82 ? Math.PI - 0.12 : THREE.MathUtils.lerp(0.02, Math.PI - 0.14, openU);

    const windPeak =
      p < 0.06 ? Math.sin(THREE.MathUtils.clamp((p - 0.024) / 0.014, 0, 1) * Math.PI) : 0;
    fanPagesRef.current.children.forEach((child, idx) => {
      const base = (idx / 13) * Math.PI * 0.94;
      const flutter = reducedMotion ? 0 : Math.sin(t * 7.5 + idx * 0.65) * 0.18 * windPeak;
      child.rotation.z =
        p < 0.022
          ? 0.01
          : p < 0.071
            ? THREE.MathUtils.lerp(0.08, Math.PI * 0.94, openU) - base * 0.88 + flutter
            : base < Math.PI * 0.5
              ? 0.12
              : Math.PI - 0.16;
    });

    if (leftPageMatRef.current) {
      const wantsSketch = p >= 0.07 && p < 0.16;
      if (leftPageMatRef.current.map !== (wantsSketch ? sketchTex : scriptTex)) {
        leftPageMatRef.current.map = wantsSketch ? sketchTex : scriptTex;
        leftPageMatRef.current.needsUpdate = true;
      }
    }

    const portalGrow = THREE.MathUtils.smoothstep(p, 0.0485, 0.0585);
    const portalFadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.064, 0.07);
    portalRef.current.visible = p > 0.048 && p < 0.07;
    if (portalRef.current.visible) {
      const s = THREE.MathUtils.lerp(0.12, 4.4, portalGrow);
      portalRef.current.scale.set(s * 1.15, s, 1);
      portalRef.current.position.set(0, 0.35 + portalGrow * 1.9, -0.35 - portalGrow * 2.1);
      portalRef.current.rotation.x = THREE.MathUtils.lerp(-0.9, 0, portalGrow);
      const planeMat = (portalRef.current.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial;
      planeMat.opacity = portalGrow * portalFadeOut;
      const ringMat = (portalRef.current.children[1] as THREE.Mesh).material as THREE.MeshBasicMaterial;
      ringMat.opacity = 0.78 * portalGrow * portalFadeOut;
    }

    if (spineGlowRef.current) {
      spineGlowRef.current.emissiveIntensity = 1.2 + openU * 1.6 + Math.sin(t * 2.8) * 0.3;
    }
  });

  return (
    <group ref={rootRef} name="central-storybook">
      <mesh position={[0.46, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.05, 1.24]} />
        <meshStandardMaterial map={coverTex} roughness={0.56} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.09, 0]} castShadow>
        <boxGeometry args={[0.1, 0.2, 1.26]} />
        <meshStandardMaterial color="#420e1f" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.09, 0.635]}>
        <octahedronGeometry args={[0.048, 0]} />
        <meshStandardMaterial
          ref={spineGlowRef}
          color="#ffe6a8"
          emissive="#f4c368"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.7}
        />
      </mesh>
      {/* Blue Ribbon attached after Painter's gift in Ch 03! */}
      {ribbonAttached && (
        <mesh position={[0.12, 0.14, 0.65]} rotation={[0.18, 0, 0.08]}>
          <boxGeometry args={[0.09, 0.03, 0.55]} />
          <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.35} />
        </mesh>
      )}
      <mesh position={[0.44, 0.085, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.84, 0.12, 1.16]} />
        <meshStandardMaterial color="#efe0c2" roughness={0.85} />
      </mesh>
      <mesh position={[0.44, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.82, 1.14]} />
        <meshStandardMaterial
          ref={leftPageMatRef}
          map={scriptTex}
          color="#ead7b5"
          roughness={0.92}
        />
      </mesh>
      <mesh position={[0.06, 0.16, 0]} rotation={[-Math.PI / 2, 0, -0.04]}>
        <planeGeometry args={[0.11, 1.12]} />
        <meshStandardMaterial color="#fff1d4" roughness={0.92} side={THREE.DoubleSide} />
      </mesh>
      <group ref={frontCoverRef} position={[0, 0.16, 0]}>
        <mesh position={[0.46, 0.025, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.048, 1.24]} />
          <meshStandardMaterial map={coverTex} roughness={0.52} metalness={0.28} />
        </mesh>
      </group>
      <group ref={fanPagesRef} position={[0, 0.155, 0]}>
        {Array.from({ length: 14 }, (_, i) => (
          <group key={i}>
            <mesh position={[0.41, 0.002 * i, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
              <planeGeometry args={[0.8, 1.12]} />
              <meshStandardMaterial
                map={i % 3 === 0 ? scriptTex : undefined}
                color={i % 2 === 0 ? '#faf0da' : '#f1e1c2'}
                roughness={0.82}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        ))}
      </group>
      <pointLight position={[0, 0.65, 0.1]} color="#f4c368" intensity={3.6} distance={7} />
      <group ref={portalRef} visible={false}>
        <mesh>
          <planeGeometry args={[1.6, 1.85]} />
          <meshBasicMaterial map={portalTex} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[0.92, 1.02, 48]} />
          <meshBasicMaterial color="#ffe59c" transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
