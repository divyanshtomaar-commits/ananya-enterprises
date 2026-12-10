/**
 * Road — asphalt road extending into the background
 *
 * Improvements over Milestone 1:
 *   - Group repositioned so road spans from near camera (z≈+60) to background (z≈-100)
 *   - Wider road surface (7m) + defined gravel shoulders (2.5m each)
 *   - True asphalt colour (#252525) — dark enough to read, enough specular to feel wet
 *   - Subtle road surface micro-variation (slight geometry noise)
 *   - Centre dashes cover the visible section (camera forward view)
 *   - White edge lines (painted road)
 *   - Shoulder integrates with DirtStrip from Terrain.tsx
 *
 * Road extends from world z ≈ +65 to z ≈ -95 at x = 13.5.
 * Camera at (8, 7, 22) sees the road from z≈20 forward as a diagonal leading line.
 */
import { useMemo } from 'react';
import * as THREE from 'three';

/* ── Road surface geometry (with micro camber) ───────────── */
function buildRoadGeometry(width: number, length: number, segs: number): THREE.BufferGeometry {
  // PlaneGeometry in XY → rotate to XZ plane
  const geo = new THREE.PlaneGeometry(width, length, 3, segs);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const arr  = pos.array as Float32Array;

  for (let i = 0; i < arr.length; i += 3) {
    const nx = arr[i] / (width * 0.5); // -1 to +1 across width
    // Crown camber — centre is 4cm higher than edge (realistic asphalt)
    arr[i + 2] += (1.0 - nx * nx) * 0.04;
    // Micro surface roughness
    arr[i + 2] += (Math.random() - 0.5) * 0.010;
  }

  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  pos.needsUpdate = true;
  return geo;
}

const asphaltMat = new THREE.MeshStandardMaterial({
  color:     '#252525',
  roughness: 0.88,
  metalness: 0.04,
});

/* ── Gravel shoulder ─────────────────────────────────────── */
function Shoulder({ side }: { side: 1 | -1 }) {
  return (
    <mesh position={[side * (3.5 + 1.25), 0.006, 0]} receiveShadow>
      <boxGeometry args={[2.5, 0.04, 160]} />
      <meshStandardMaterial color="#3E3020" roughness={0.98} metalness={0} />
    </mesh>
  );
}

/* ── Painted centre dash markings ────────────────────────── */
function CentreMarkings() {
  // Span from local z=+55 (near camera) to z=-75 (background)
  // Dash every 6m, 3m long, 10cm wide
  const dashCount = 22;
  const dashes = Array.from({ length: dashCount }, (_, i) => i);

  return (
    <group>
      {dashes.map((i) => (
        <mesh key={i} position={[0, 0.030, 55 - i * 6]} receiveShadow>
          <boxGeometry args={[0.12, 0.008, 3.0]} />
          <meshStandardMaterial color="#E0D8B8" roughness={0.62} metalness={0} />
        </mesh>
      ))}
    </group>
  );
}

/* ── White edge lines ─────────────────────────────────────── */
function EdgeLine({ side }: { side: 1 | -1 }) {
  return (
    <mesh position={[side * 3.2, 0.025, -5]} receiveShadow>
      <boxGeometry args={[0.13, 0.007, 160]} />
      <meshStandardMaterial color="#C8C0A0" roughness={0.66} metalness={0} />
    </mesh>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export function Road() {
  const roadGeo = useMemo(() => buildRoadGeometry(7, 160, 60), []);

  // Group centred at z=-15 → road spans from z = -15+80 = +65 to z = -15-80 = -95 (world)
  return (
    <group position={[13.5, 0.020, -15]}>
      <mesh geometry={roadGeo} material={asphaltMat} receiveShadow />
      <Shoulder side={1} />
      <Shoulder side={-1} />
      <CentreMarkings />
      <EdgeLine side={1} />
      <EdgeLine side={-1} />
    </group>
  );
}
