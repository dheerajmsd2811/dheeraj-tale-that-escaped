'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createInkBodyTexture } from '../shaders/materials';
import { MechanicalBird } from './MechanicalBird';
import type { InkState } from '@/state/storyStore';

interface InkCharacterProps {
  progressRef: React.MutableRefObject<number>;
  inkState: InkState;
  reducedMotion: boolean;
  birdAttached: boolean;
}

/**
 * Canonical Turnaround-Sheet INK — persists identically from Chapter 01 through Chapter 09!
 * Only state-driven companions/props attach (First Page Fragment in Ch 01,
 * Mechanical Bird perched on shoulder from Ch 04 onward).
 */
export function InkCharacter({
  progressRef,
  inkState,
  reducedMotion,
  birdAttached,
}: InkCharacterProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const crestRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  const leftLidRef = useRef<THREE.Mesh>(null);
  const rightLidRef = useRef<THREE.Mesh>(null);
  const leftPupilRef = useRef<THREE.Group>(null);
  const rightPupilRef = useRef<THREE.Group>(null);
  const nibMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const fragmentRef = useRef<THREE.Group>(null);

  const { pointer } = useThree();
  const bodyTex = useMemo(() => createInkBodyTexture(), []);

  const bodyGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.001, 0.0),
      new THREE.Vector2(0.18, 0.01),
      new THREE.Vector2(0.24, 0.08),
      new THREE.Vector2(0.23, 0.2),
      new THREE.Vector2(0.18, 0.31),
      new THREE.Vector2(0.13, 0.36),
      new THREE.Vector2(0.001, 0.38),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  const tailGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.14, -0.19),
      new THREE.Vector3(0, 0.12, -0.3),
      new THREE.Vector3(0.03, 0.22, -0.35),
      new THREE.Vector3(-0.01, 0.29, -0.3),
    ]);
    return new THREE.TubeGeometry(curve, 18, 0.022, 8, false);
  }, []);

  const nibGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.075);
    s.lineTo(0.042, 0.006);
    s.lineTo(0, -0.07);
    s.lineTo(-0.042, 0.006);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
  }, []);

  useEffect(() => {
    return () => {
      bodyTex.dispose();
      bodyGeo.dispose();
      tailGeo.dispose();
      nibGeo.dispose();
    };
  }, [bodyTex, bodyGeo, tailGeo, nibGeo]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = progressRef.current;
    if (!rootRef.current || !bodyRef.current || !headRef.current) return;

    rootRef.current.visible = p > 0.026;
    if (p <= 0.026) return;

    let px = 0;
    let py = 1.04;
    let pz = 0;
    let rotY = 0;
    let rotZ = 0;
    let squashY = 1;
    let squashXZ = 1;
    let headTiltZ = 0;
    let headYaw = 0;
    let headPitch = 0;
    let showFragment = false;
    let nibGlow = 1.6;
    let running = false;

    if (p < 0.036) {
      // Ch 01: Clean leap out in front of opening pages
      const u = THREE.MathUtils.smoothstep(p, 0.026, 0.036);
      px = THREE.MathUtils.lerp(0.68, 0.56, u);
      py = 1.04 + Math.sin(u * Math.PI) * 0.62;
      pz = THREE.MathUtils.lerp(0.42, 0.88, u);
      rotY = THREE.MathUtils.lerp(-0.4, 0.08, u);
      nibGlow = 1.9;
    } else if (p < 0.049) {
      // Ch 01: Listens to Keeper, offers glowing First Page Fragment
      const offerU = THREE.MathUtils.smoothstep(p, 0.041, 0.047);
      px = THREE.MathUtils.lerp(0.56, -0.18, offerU);
      py = 1.04;
      pz = THREE.MathUtils.lerp(0.88, 1.02, offerU);
      const lookKeeper =
        p > 0.036 && p < 0.0425
          ? Math.sin(((p - 0.036) / 0.0065) * Math.PI)
          : 0;
      rotY = THREE.MathUtils.lerp(0.08, 0.72, lookKeeper * 0.85);
      showFragment = p >= 0.043 && p <= 0.0495;
      nibGlow = showFragment ? 2.6 + Math.sin(t * 4.5) * 0.45 : 1.5;
    } else if (p < 0.054) {
      // Ch 01: Excited jump when visitor accepts to help!
      const u = THREE.MathUtils.clamp((p - 0.049) / 0.005, 0, 1);
      px = THREE.MathUtils.lerp(-0.18, 0, u);
      py = 1.04 + Math.sin(u * Math.PI) * 0.88;
      pz = THREE.MathUtils.lerp(1.02, -0.2, u);
      rotY = THREE.MathUtils.lerp(0, Math.PI, u);
      nibGlow = 3.5;
    } else if (p < 0.074) {
      // Ch 01 -> 02: Dash across stretching bridge portal into Unfinished Kingdom!
      const u = THREE.MathUtils.clamp((p - 0.054) / 0.02, 0, 1);
      px = Math.sin(u * Math.PI * 2) * 0.12;
      py = 1.04 + (reducedMotion ? 0 : Math.abs(Math.sin(u * 28)) * 0.14);
      pz = THREE.MathUtils.lerp(-0.2, -26.8, u);
      rotY = Math.PI;
      running = true;
      nibGlow = 2.8;
    } else if (p < 0.19) {
      // Ch 02: Unfinished Kingdom meadow -> repaired bridge -> 5-Door Skill Hub -> dock
      const u = THREE.MathUtils.clamp((p - 0.074) / 0.116, 0, 1);
      px = u < 0.35 ? -0.65 : THREE.MathUtils.lerp(-0.65, 0, (u - 0.35) / 0.25);
      py = u < 0.65 ? 1.04 : THREE.MathUtils.lerp(1.04, 1.55, (u - 0.65) / 0.35);
      pz = THREE.MathUtils.lerp(-27.6, -54.5, u);
      rotY = u < 0.2 ? Math.PI * 0.68 : Math.PI;
      running = u > 0.25 && u < 0.9;
      nibGlow = 2.0;
    } else if (p < 0.33) {
      // Ch 03: Sailing aboard the Illustrated Ship across Painted Ocean!
      const u = THREE.MathUtils.clamp((p - 0.19) / 0.14, 0, 1);
      px = Math.sin(u * Math.PI * 2) * 1.25;
      py = 0.88 + (reducedMotion ? 0 : Math.sin(t * 2.1) * 0.12);
      pz = THREE.MathUtils.lerp(-58, -130, u);
      rotY = Math.PI;
    } else if (p < 0.47) {
      // Ch 04: Exploring Clockwork Mountains & restarting Grand Engine
      const u = THREE.MathUtils.clamp((p - 0.33) / 0.14, 0, 1);
      px = Math.sin(u * Math.PI * 2) * 2.2;
      py = 1.05 + u * 0.45;
      pz = THREE.MathUtils.lerp(-136, -172, u);
      rotY = Math.PI;
      running = true;
    } else if (p < 0.59) {
      // Ch 05: Joyful zero-g upward tumble in Upside-Down Academy!
      const u = THREE.MathUtils.clamp((p - 0.47) / 0.12, 0, 1);
      px = Math.sin(u * Math.PI * 2) * 1.8;
      py = 2.8 + (reducedMotion ? 0 : Math.sin(t * 1.8) * 0.55);
      pz = THREE.MathUtils.lerp(-198, -242, u);
      rotY = Math.PI;
      rotZ = reducedMotion ? 0 : Math.sin(t * 1.2) * 0.32;
    } else if (p < 0.7) {
      // Ch 06: Standing beneath golden spotlight on Theatre stage
      const u = THREE.MathUtils.clamp((p - 0.59) / 0.11, 0, 1);
      px = 0;
      py = 0.72;
      pz = THREE.MathUtils.lerp(-264, -275, u);
      rotY = 0;
      nibGlow = 2.4;
    } else if (p < 0.83) {
      // Ch 07: Walking paragraph bridge toward storyteller's desk in Forgotten Words
      const u = THREE.MathUtils.clamp((p - 0.7) / 0.13, 0, 1);
      px = Math.sin(u * Math.PI) * -0.9;
      py = 0.88;
      pz = THREE.MathUtils.lerp(-310, -339, u);
      rotY = Math.PI;
      running = u < 0.85;
    } else if (p < 0.94) {
      // Ch 08: Restored Library — placing tiny hand toward glowing blank final page
      const u = THREE.MathUtils.clamp((p - 0.83) / 0.11, 0, 1);
      px = THREE.MathUtils.lerp(-0.9, -0.55, u);
      py = 1.08;
      pz = THREE.MathUtils.lerp(-394, -400.2, u);
      rotY = THREE.MathUtils.lerp(Math.PI, 0.35, u);
      nibGlow = 2.9 + Math.sin(t * 3.5) * 0.4;
    } else {
      // Ch 09: Framed cleanly above the finale card beside the floating Storybook & sprouting tree!
      px = -1.75;
      py = inkState === 'celebrating' && !reducedMotion
        ? 2.15 + Math.abs(Math.sin(t * 6.0)) * 0.38
        : 2.05 + (reducedMotion ? 0 : Math.sin(t * 1.5) * 0.08);
      pz = -451.5;
      rotY = 0.34;
      nibGlow = inkState === 'celebrating' ? 3.8 : 2.3;
    }

    if (p > 0.034 && p < 0.05) {
      headYaw += THREE.MathUtils.clamp(pointer.x * 0.32, -0.32, 0.32);
      headPitch += THREE.MathUtils.clamp(-pointer.y * 0.2, -0.2, 0.2);
    }

    const scalePop = p < 0.034
      ? THREE.MathUtils.lerp(0.18, 1.08, THREE.MathUtils.smoothstep(p, 0.026, 0.034))
      : 1.08;

    rootRef.current.position.set(px, py, pz);
    rootRef.current.rotation.set(0, rotY, rotZ);
    rootRef.current.scale.setScalar(scalePop);

    const breath = reducedMotion ? 0 : Math.sin(t * 2.3) * 0.025;
    squashY = running && !reducedMotion ? 0.94 + Math.abs(Math.sin(t * 14)) * 0.14 : 1 + breath;
    squashXZ = 1 / Math.sqrt(squashY);
    bodyRef.current.scale.set(squashXZ, squashY, squashXZ);
    headRef.current.rotation.set(headPitch, headYaw, headTiltZ);

    const swing = running && !reducedMotion ? Math.sin(t * 14) * 0.72 : 0;
    const offerLift = showFragment ? -1.15 : 0;
    const cheer = inkState === 'celebrating' || (p >= 0.049 && p < 0.054) ? -2.25 : 0;
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = offerLift || cheer || swing * 0.9;
      rightArmRef.current.rotation.x = offerLift || cheer || -swing * 0.9;
      leftArmRef.current.rotation.z = showFragment ? -0.22 : 0.28;
      rightArmRef.current.rotation.z = showFragment ? 0.22 : -0.28;
    }
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = -swing * 0.9;
      rightLegRef.current.rotation.x = swing * 0.9;
    }
    if (crestRef.current) {
      const droop = inkState === 'worried' ? 0.26 : 0;
      crestRef.current.rotation.z = -0.26 - droop + Math.sin(t * 2.6) * 0.04;
    }
    if (tailRef.current && !reducedMotion) {
      tailRef.current.rotation.y = Math.sin(t * 3.1) * 0.18;
    }
    const blinking = t % 4.6 > 4.42;
    const lidScale = inkState === 'worried' ? 0.34 : blinking ? 1 : 0.01;
    if (leftLidRef.current && rightLidRef.current) {
      leftLidRef.current.scale.y = THREE.MathUtils.lerp(leftLidRef.current.scale.y, lidScale, 0.35);
      rightLidRef.current.scale.y = THREE.MathUtils.lerp(rightLidRef.current.scale.y, lidScale, 0.35);
    }
    if (leftPupilRef.current && rightPupilRef.current) {
      const lx = p < 0.055 ? pointer.x * 0.018 : 0;
      const ly = p < 0.055 ? pointer.y * 0.015 : 0;
      leftPupilRef.current.position.set(lx, ly, 0.008);
      rightPupilRef.current.position.set(lx, ly, 0.008);
    }
    if (nibMatRef.current) nibMatRef.current.emissiveIntensity = nibGlow;
    if (fragmentRef.current) {
      fragmentRef.current.visible = showFragment;
      if (showFragment) fragmentRef.current.position.y = 0.27 + Math.sin(t * 3.4) * 0.018;
    }
  });

  return (
    <group ref={rootRef} name="ink-character">
      <group ref={bodyRef}>
        <mesh geometry={bodyGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={bodyTex}
            roughness={0.58}
            metalness={0.08}
            clearcoat={0.28}
            clearcoatRoughness={0.42}
            sheen={0.5}
            sheenRoughness={0.65}
            sheenColor="#3a2f59"
          />
        </mesh>
        <mesh geometry={nibGeo} position={[0, 0.21, 0.205]} rotation={[-0.14, 0, 0]}>
          <meshStandardMaterial
            ref={nibMatRef}
            color="#f9d88b"
            emissive="#f4b952"
            emissiveIntensity={1.6}
            roughness={0.24}
            metalness={0.75}
          />
        </mesh>
        <mesh position={[0, 0.215, 0.228]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <meshBasicMaterial color="#181224" />
        </mesh>
        <mesh ref={tailRef} geometry={tailGeo} castShadow>
          <meshPhysicalMaterial color="#1a1728" roughness={0.32} clearcoat={0.7} metalness={0.12} />
        </mesh>
        <group ref={leftArmRef} position={[0.21, 0.26, 0.01]}>
          <mesh position={[0.03, -0.09, 0]} castShadow>
            <capsuleGeometry args={[0.048, 0.12, 10, 16]} />
            <meshPhysicalMaterial map={bodyTex} roughness={0.48} clearcoat={0.35} />
          </mesh>
        </group>
        <group ref={rightArmRef} position={[-0.21, 0.26, 0.01]}>
          <mesh position={[-0.03, -0.09, 0]} castShadow>
            <capsuleGeometry args={[0.048, 0.12, 10, 16]} />
            <meshPhysicalMaterial map={bodyTex} roughness={0.48} clearcoat={0.35} />
          </mesh>
        </group>
        <group ref={leftLegRef} position={[0.095, 0.06, 0]}>
          <mesh position={[0, -0.04, 0.01]} castShadow>
            <capsuleGeometry args={[0.056, 0.05, 8, 12]} />
            <meshStandardMaterial color="#181526" roughness={0.55} />
          </mesh>
        </group>
        <group ref={rightLegRef} position={[-0.095, 0.06, 0]}>
          <mesh position={[0, -0.04, 0.01]} castShadow>
            <capsuleGeometry args={[0.056, 0.05, 8, 12]} />
            <meshStandardMaterial color="#181526" roughness={0.55} />
          </mesh>
        </group>

        {/* Clean velvet head */}
        <group ref={headRef} position={[0, 0.49, 0.01]}>
          <mesh castShadow receiveShadow scale={[1.06, 0.96, 0.98]}>
            <sphereGeometry args={[0.215, 36, 32]} />
            <meshPhysicalMaterial
              color="#1b1829"
              roughness={0.55}
              metalness={0.06}
              clearcoat={0.3}
              clearcoatRoughness={0.48}
              sheen={0.55}
              sheenColor="#473b66"
            />
          </mesh>
          {[0.088, -0.088].map((ex, i) => (
            <group
              key={ex}
              position={[ex, 0.018, 0.175]}
              rotation={[0, i === 0 ? 0.34 : -0.34, 0]}
            >
              <mesh scale={[0.92, 1.02, 0.45]}>
                <sphereGeometry args={[0.062, 20, 20]} />
                <meshStandardMaterial color="#f6ecd9" roughness={0.28} />
              </mesh>
              <group ref={i === 0 ? leftPupilRef : rightPupilRef}>
                <mesh position={[0, 0, 0.02]}>
                  <circleGeometry args={[0.042, 24]} />
                  <meshStandardMaterial color="#d99b38" emissive="#8a5812" emissiveIntensity={0.35} roughness={0.18} />
                </mesh>
                <mesh position={[0, 0, 0.023]}>
                  <circleGeometry args={[0.024, 20]} />
                  <meshBasicMaterial color="#120c18" />
                </mesh>
                <mesh position={[0.014, 0.016, 0.027]}>
                  <circleGeometry args={[0.01, 12]} />
                  <meshBasicMaterial color="#fff9ed" />
                </mesh>
              </group>
              <mesh
                ref={i === 0 ? leftLidRef : rightLidRef}
                position={[0, 0.032, 0.029]}
                scale={[1, 0.01, 1]}
              >
                <planeGeometry args={[0.13, 0.075]} />
                <meshStandardMaterial color="#1b1829" roughness={0.6} />
              </mesh>
            </group>
          ))}
          <group ref={crestRef} position={[-0.095, 0.19, 0.015]} rotation={[0.12, 0.2, -0.26]}>
            <mesh position={[0, 0.045, 0]} rotation={[0, 0, 0.35]} castShadow>
              <coneGeometry args={[0.055, 0.125, 3]} />
              <meshStandardMaterial color="#f5ebd4" roughness={0.68} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[-0.045, 0.028, -0.01]} rotation={[0.15, 0.5, 0.95]} castShadow>
              <coneGeometry args={[0.04, 0.095, 3]} />
              <meshStandardMaterial color="#ebdcb9" roughness={0.72} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0.035, 0.02, 0.01]} rotation={[-0.2, 0.4, -0.65]} castShadow>
              <coneGeometry args={[0.032, 0.085, 3]} />
              <meshStandardMaterial color="#f4c368" roughness={0.38} metalness={0.45} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>

        {/* First Page Fragment held in Ch 01 */}
        <group ref={fragmentRef} visible={false} position={[0, 0.27, 0.33]}>
          <mesh rotation={[-0.35, 0, 0.1]}>
            <planeGeometry args={[0.19, 0.24]} />
            <meshStandardMaterial
              color="#fff4da"
              emissive="#f4c368"
              emissiveIntensity={1.55}
              roughness={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight color="#f4c368" intensity={1.8} distance={2.4} />
        </group>

        {/* Mechanical Bird perched / hovering beside INK's shoulder from Ch 04 onward! */}
        {birdAttached && (
          <MechanicalBird
            position={[0.34, 0.52, -0.06]}
            flying
            scale={0.72}
            reducedMotion={reducedMotion}
          />
        )}
      </group>
    </group>
  );
}
