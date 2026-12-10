/**
 * SceneLighting — cinematic golden-hour lighting rig
 *
 * Improvements:
 *   - Sun DIRECTION FIXED: was [80,60,-40] (lit back of house).
 *     Now [-50, 55, -90] — sun to camera-left and in front,
 *     illuminating front face + right side of house clearly.
 *   - DirectionalLight intensity raised to 3.5, warm gold tone
 *   - HemisphereLight intensity raised to 0.80 (stronger sky bounce)
 *   - Ambient slightly raised to 0.28 — prevents pure-black shadows
 *   - Cool secondary fill from camera-right compensates sky bounce
 *   - Shadow camera enlarged to cover full construction + road zone
 *
 * Lighting breakdown:
 *   Key (sun):      [-50, 55, -90]  warm #FFE4B0  3.5 intensity — left-front golden hour
 *   Sky bounce:     hemisphere       #92B8D2 / #2C1C0C  0.80
 *   Ambient fill:   cool grey        #C8D2DA  0.28
 *   Secondary fill: right bounce     [50, 22, 65]  #AABEC8  0.55
 */
import { useRef } from 'react';
import * as THREE from 'three';

export function SceneLighting() {
  const sunRef = useRef<THREE.DirectionalLight>(null!);

  return (
    <>
      {/* ── Primary sun — golden hour from camera-left + front ── */}
      <directionalLight
        ref={sunRef}
        position={[-50, 55, -90]}
        intensity={3.5}
        color="#FFE4B0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={320}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={60}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0008}
        shadow-normalBias={0.04}
      />

      {/* ── Sky bounce — hemisphere ─────────────────────────── */}
      {/* Sky: warm blue (golden afternoon sky), Ground: dark earth */}
      <hemisphereLight args={['#92B8D2', '#2C1C0C', 0.80]} />

      {/* ── Soft ambient fill — prevents pure black shadows ─── */}
      <ambientLight intensity={0.28} color="#C8D2DA" />

      {/* ── Secondary cool fill from right — sky bounce balance ─ */}
      <directionalLight
        position={[50, 22, 65]}
        intensity={0.55}
        color="#AABEC8"
        castShadow={false}
      />
    </>
  );
}
