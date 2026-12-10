/**
 * HeroScene — main R3F Canvas for the hero section
 *
 * Camera improvements:
 *   position: [8, 7, 22]  — higher, slightly right
 *   target:   [-1, 1.5, -5] — house front-left, creates cinematic framing
 *   FOV:      50° (narrower = more cinematic compression)
 *
 * Atmosphere improvements:
 *   - Sky sunPosition matches directional light: [-50, 55, -90]
 *   - turbidity: 7, rayleigh: 1.0 for golden-hour warmth
 *   - fogExp2 exponential falloff: density 0.006, warm haze colour
 *   - toneMappingExposure: 1.45 (was 1.1) — significantly brighter
 *
 * Architecture notes:
 *   - Single Canvas, full-screen, code-split (lazy-loaded by HeroSection)
 *   - CameraController handles idle float + future scroll interpolation
 *   - scrollProgress prop (0–1) reserved for Milestone 2 ScrollTrigger
 */
import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';

import { Terrain, ConstructionPad, DirtStrip } from '../objects/Terrain';
import { PartialHouse } from '../objects/PartialHouse';
import { Road } from '../objects/Road';
import { SceneLighting } from '../objects/Lighting';
import { HERO_CAMERA, HERO_IDLE } from '../config/cameraPath';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/* ── Camera Controller ───────────────────────────────────── */

interface CameraControllerProps {
  scrollProgress?: number;
}

function CameraController({ scrollProgress: _scrollProgress = 0 }: CameraControllerProps) {
  const { camera } = useThree();
  const reducedMotion = useReducedMotion();
  const targetVec = useRef(new THREE.Vector3(...HERO_CAMERA.target));

  useEffect(() => {
    camera.position.set(...HERO_CAMERA.position);
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov  = 50;
    cam.near = 0.1;
    cam.far  = 900;
    cam.updateProjectionMatrix();
    camera.lookAt(targetVec.current);
  }, [camera]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    // Subtle breathing idle — very gentle, imperceptible unless looking for it
    camera.position.y = HERO_CAMERA.position[1] + Math.sin(t * HERO_IDLE.yFrequency) * HERO_IDLE.yAmplitude;
    camera.position.x = HERO_CAMERA.position[0] + Math.sin(t * HERO_IDLE.xFrequency) * HERO_IDLE.xAmplitude;
    camera.lookAt(targetVec.current);
  });

  return null;
}

/* ── Scene contents ──────────────────────────────────────── */
function SceneContents() {
  return (
    <>
      {/* ── Golden-hour sky ────────────────────── */}
      {/* sunPosition matches directional light for consistent shadows */}
      <Sky
        distance={450}
        sunPosition={[-50, 55, -90]}
        rayleigh={1.0}
        turbidity={7}
        mieCoefficient={0.004}
        mieDirectionalG={0.75}
      />

      {/* ── Atmospheric exponential fog ─────────── */}
      {/* Warm haze — clear foreground, hazy background hills */}
      <fogExp2 attach="fog" args={['#A8C0C4', 0.0055]} />

      {/* ── Lighting ─────────────────────────── */}
      <SceneLighting />

      {/* ── Ground ───────────────────────────── */}
      <Terrain />
      <ConstructionPad />
      <DirtStrip />

      {/* ── Construction site ────────────────── */}
      {/* Slightly elevated on construction pad */}
      <PartialHouse position={[0, 0.18, 0]} />

      {/* ── Road ─────────────────────────────── */}
      <Road />
    </>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export interface HeroSceneProps {
  className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
  return (
    <Canvas
      className={className}
      dpr={[1, Math.min(window.devicePixelRatio, 2)]}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{
        antialias:          true,
        toneMapping:        THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.45,
        outputColorSpace:   THREE.SRGBColorSpace,
      }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <CameraController />
      <SceneContents />
    </Canvas>
  );
}
