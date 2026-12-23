'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { InkCharacter } from './characters/InkCharacter';
import { KeeperCharacter } from './characters/KeeperCharacter';
import { Storybook } from './props/Storybook';
import { LibraryEnvironment } from './environments/LibraryEnvironment';
import { UnfinishedKingdomEnvironment } from './environments/UnfinishedKingdomEnvironment';
import { PaintedOceanEnvironment } from './environments/PaintedOceanEnvironment';
import { ClockworkMountainsEnvironment } from './environments/ClockworkMountainsEnvironment';
import { UpsideDownAcademyEnvironment } from './environments/UpsideDownAcademyEnvironment';
import { TheatreEnvironment } from './environments/TheatreEnvironment';
import { ForgottenWordsEnvironment } from './environments/ForgottenWordsEnvironment';
import { LastPageEnvironment } from './environments/LastPageEnvironment';
import { FinalPageEnvironment } from './environments/FinalPageEnvironment';
import type { BridgePieceId, InkState } from '@/state/storyStore';

interface FullStoryStageProps {
  progressRef: React.MutableRefObject<number>;
  inkState: InkState;
  reducedMotion: boolean;
  placedPieces: BridgePieceId[];
  compassCollected: boolean;
  ribbonAttached: boolean;
  birdAttached: boolean;
  openedProjects: string[];
  discoveredCount: number;
  contactSuccess: boolean;
  onPlacePiece: (piece: BridgePieceId) => void;
  onCollectCompass: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectRole: (companyKey: string) => void;
  onSelectPillar: (id: string) => void;
  onSelectTestimonial: (author: string) => void;
  onOpenBlog: () => void;
}

/**
 * Unified 9-Chapter Continuous Animated-Film Universe (00% → 100%).
 * One persistent canvas, zero reloads, exact Part 2.2 per-environment color blending,
 * smooth zero-overshoot camera choreography, and strict per-chapter visibility culling.
 */
export function FullStoryStage(props: FullStoryStageProps) {
  const { progressRef, reducedMotion } = props;
  const { camera, scene, pointer } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const camPos = useMemo(() => new THREE.Vector3(), []);
  const colTemp = useMemo(() => new THREE.Color(), []);
  const colA = useMemo(() => new THREE.Color(), []);
  const colB = useMemo(() => new THREE.Color(), []);

  // Exact camera path spanning Ch 01 → Ch 09 along unified -Z adventure spine!
  const camKeys = useMemo(
    () => [
      // Ch 01: Library Between Worlds (0.00–0.08)
      { p: 0.0, pos: [0, 1.72, 3.65], look: [0, 1.65, 0.2], bg: '#07030b', fog: 0.14, amb: 0.08 },
      { p: 0.014, pos: [-3.9, 4.8, 8.9], look: [0.1, 3.2, -3.0], bg: '#21102e', fog: 0.022, amb: 0.48 },
      { p: 0.031, pos: [1.55, 2.65, 5.15], look: [0.18, 1.35, 0.15], bg: '#21102e', fog: 0.022, amb: 0.5 },
      { p: 0.048, pos: [-0.42, 2.22, 4.85], look: [0.22, 1.48, -0.05], bg: '#21102e', fog: 0.02, amb: 0.52 },
      { p: 0.064, pos: [0, 2.85, -11.5], look: [0, 2.3, -29.0], bg: '#a47eb8', fog: 0.013, amb: 0.7 },
      // Ch 02: Unfinished Kingdom (0.08–0.19)
      { p: 0.095, pos: [0.95, 3.85, -20.4], look: [-0.25, 2.15, -34.5], bg: '#f7bda4', fog: 0.011, amb: 0.85 },
      { p: 0.145, pos: [0.2, 5.4, -34.5], look: [0, 2.6, -47.5], bg: '#f7c8a2', fog: 0.011, amb: 0.88 },
      { p: 0.19, pos: [0, 4.2, -49.5], look: [0, 1.5, -72.0], bg: '#73cbd9', fog: 0.012, amb: 0.84 },
      // Ch 03: Painted Ocean (0.19–0.33)
      { p: 0.25, pos: [3.2, 5.8, -73.0], look: [0, 1.2, -96.0], bg: '#2c93c4', fog: 0.011, amb: 0.88 },
      { p: 0.325, pos: [-2.4, 5.4, -116.0], look: [0, 2.2, -142.0], bg: '#5a6ca3', fog: 0.011, amb: 0.8 },
      // Ch 04: Clockwork Mountains (0.33–0.47)
      { p: 0.39, pos: [2.8, 7.6, -138.0], look: [0, 4.5, -164.0], bg: '#382c54', fog: 0.011, amb: 0.68 },
      { p: 0.465, pos: [0, 6.2, -166.0], look: [0, 5.0, -184.0], bg: '#513c85', fog: 0.012, amb: 0.72 },
      // Ch 05: Upside-Down Academy (0.47–0.59)
      { p: 0.53, pos: [2.5, 5.8, -200.0], look: [0, 4.0, -222.0], bg: '#4e2f82', fog: 0.012, amb: 0.78 },
      { p: 0.59, pos: [0, 5.2, -242.0], look: [0, 4.2, -274.0], bg: '#301438', fog: 0.012, amb: 0.6 },
      // Ch 06: Theatre of Many Voices (0.59–0.70)
      { p: 0.645, pos: [0, 4.8, -258.0], look: [0, 2.6, -275.5], bg: '#1e1330', fog: 0.014, amb: 0.52 },
      { p: 0.7, pos: [0, 5.0, -288.0], look: [0, 3.2, -328.0], bg: '#1d368a', fog: 0.012, amb: 0.68 },
      // Ch 07: City of Forgotten Words (0.70–0.83)
      { p: 0.765, pos: [3.2, 6.5, -318.0], look: [0, 2.5, -338.0], bg: '#21349c', fog: 0.011, amb: 0.78 },
      { p: 0.83, pos: [0, 8.8, -345.0], look: [0, 9.5, -380.0], bg: '#2d1c4a', fog: 0.014, amb: 0.6 },
      // Ch 08: The Last Page — Return to Restored Library (0.83–0.94)
      { p: 0.885, pos: [-2.2, 4.2, -390.5], look: [0.3, 2.2, -402.0], bg: '#2a153a', fog: 0.015, amb: 0.64 },
      { p: 0.94, pos: [0, 3.6, -405.5], look: [0, 3.0, -450.0], bg: '#f7e6c9', fog: 0.01, amb: 0.95 },
      // Ch 09: A New Beginning (0.94–1.00)
      { p: 1.0, pos: [-0.8, 3.4, -441.5], look: [0.5, 2.3, -454.0], bg: '#fbf1df', fog: 0.008, amb: 1.0 },
    ],
    []
  );

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const t = state.clock.elapsedTime;

    let i = 0;
    while (i < camKeys.length - 2 && p > camKeys[i + 1].p) i++;
    const a = camKeys[i];
    const b = camKeys[i + 1];
    const u = THREE.MathUtils.smoothstep(
      THREE.MathUtils.clamp((p - a.p) / (b.p - a.p), 0, 1),
      0,
      1
    );

    camPos.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], u),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], u),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], u)
    );
    lookTarget.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], u),
      THREE.MathUtils.lerp(a.look[1], b.look[1], u),
      THREE.MathUtils.lerp(a.look[2], b.look[2], u)
    );

    if (!reducedMotion) {
      camPos.x += pointer.x * 0.22 + Math.sin(t * 0.5) * 0.04;
      camPos.y += pointer.y * 0.12 + Math.cos(t * 0.45) * 0.03;
    }

    camera.position.lerp(camPos, 0.14);
    camera.lookAt(lookTarget);

    colA.set(a.bg);
    colB.set(b.bg);
    colTemp.copy(colA).lerp(colB, u);
    scene.background = colTemp;

    if (fogRef.current) {
      fogRef.current.color.copy(colTemp);
      fogRef.current.density = THREE.MathUtils.lerp(a.fog, b.fog, u);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(a.amb, b.amb, u);
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={['#07030b', 0.14]} />
      <ambientLight ref={ambientRef} intensity={0.12} color="#f8ebd5" />
      <directionalLight
        position={[4, 9, 6]}
        color="#ffe8bd"
        intensity={1.45}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <LibraryEnvironment progressRef={progressRef} reducedMotion={reducedMotion} />
      <UnfinishedKingdomEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        placedPieces={props.placedPieces}
        onPlacePiece={props.onPlacePiece}
        compassCollected={props.compassCollected}
        onCollectCompass={props.onCollectCompass}
      />
      <PaintedOceanEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onSelectProject={props.onSelectProject}
        openedProjects={props.openedProjects}
      />
      <ClockworkMountainsEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        engineRunning={props.birdAttached}
        onSelectRole={props.onSelectRole}
      />
      <UpsideDownAcademyEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onSelectPillar={props.onSelectPillar}
      />
      <TheatreEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onSelectTestimonial={props.onSelectTestimonial}
      />
      <ForgottenWordsEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onOpenBlog={props.onOpenBlog}
      />
      <LastPageEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        discoveredCount={props.discoveredCount}
      />
      <FinalPageEnvironment
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        contactSuccess={props.contactSuccess}
      />

      <Storybook
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        ribbonAttached={props.ribbonAttached}
      />
      <InkCharacter
        progressRef={progressRef}
        inkState={props.inkState}
        reducedMotion={reducedMotion}
        birdAttached={props.birdAttached}
      />
      <KeeperCharacter progressRef={progressRef} reducedMotion={reducedMotion} />
    </>
  );
}
