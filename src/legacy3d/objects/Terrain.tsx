/**
 * Terrain — improved procedural landscape
 *
 * Geometry: BufferGeometry built manually in world coordinates
 *   X: -130 → +130 (70 columns)
 *   Z: +65  → -210 (90 rows)
 *   Total: 71×91 = 6461 vertices · 12600 triangles — lightweight
 *
 * Vertex colours: height + zone blend (concrete / compacted earth / valley / mid / hilltop)
 * MeshStandardMaterial with vertexColors: true — PBR lit
 *
 * Instanced grass: 800 InstancedMesh planes (DoubleSide), 2 crossed per tuft
 *   = 400 visual tufts · 1 draw call
 *
 * ConstructionPad and DirtStrip are co-located exports used by HeroScene.
 */
import { useMemo } from 'react';
import * as THREE from 'three';
import {
  sampleTerrainHeight,
  terrainVertexColor,
  SITE_FLAT_RADIUS,
  ROAD_CENTER_X,
  ROAD_FLAT_HW,
} from '../utils/terrainHeight';

/* ── Terrain geometry ─────────────────────────────────────── */

function buildTerrainGeometry(): THREE.BufferGeometry {
  const COLS  = 70;
  const ROWS  = 90;
  const X_MIN = -130, X_MAX = 130;
  const Z_MIN = -210, Z_MAX = 65;

  const vCount = (COLS + 1) * (ROWS + 1);
  const positions = new Float32Array(vCount * 3);
  const colors    = new Float32Array(vCount * 3);
  const normals   = new Float32Array(vCount * 3);
  const uvs       = new Float32Array(vCount * 2);

  const col = { r: 0, g: 0, b: 0 };
  let vi = 0, ci = 0, ni = 0, ui = 0;

  for (let row = 0; row <= ROWS; row++) {
    for (let c = 0; c <= COLS; c++) {
      const wx = X_MIN + (c   / COLS) * (X_MAX - X_MIN);
      const wz = Z_MAX + (row / ROWS) * (Z_MIN - Z_MAX); // row 0 = near, row ROWS = far
      const wy = sampleTerrainHeight(wx, wz);

      positions[vi++] = wx;
      positions[vi++] = wy;
      positions[vi++] = wz;

      normals[ni++] = 0; normals[ni++] = 1; normals[ni++] = 0; // will be recomputed

      uvs[ui++] = c / COLS;
      uvs[ui++] = row / ROWS;

      terrainVertexColor(wx, wz, wy, col);
      colors[ci++] = col.r;
      colors[ci++] = col.g;
      colors[ci++] = col.b;
    }
  }

  // Triangulate (two triangles per quad, CCW winding)
  const iCount = COLS * ROWS * 6;
  const indices = new Uint32Array(iCount);
  let ii = 0;
  const stride = COLS + 1;
  for (let row = 0; row < ROWS; row++) {
    for (let c = 0; c < COLS; c++) {
      const a = row * stride + c;
      const b = a + 1;
      const d = a + stride;
      const e = d + 1;
      indices[ii++] = a; indices[ii++] = d; indices[ii++] = b;
      indices[ii++] = b; indices[ii++] = d; indices[ii++] = e;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));
  geo.setAttribute('normal',   new THREE.BufferAttribute(normals,   3));
  geo.setAttribute('uv',       new THREE.BufferAttribute(uvs,       2));
  geo.computeVertexNormals(); // smooth normals from displacement

  return geo;
}

const TERRAIN_MAT = new THREE.MeshStandardMaterial({
  vertexColors:    true,
  roughness:       0.97,
  metalness:       0.0,
  envMapIntensity: 0.12,
});

/* ── Instanced grass ─────────────────────────────────────── */

/** Mulberry32 seeded PRNG — deterministic placement, no randomness at runtime */
function seededRng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GRASS_TUFTS  = 420; // visual tufts
const GRASS_INST   = GRASS_TUFTS * 2; // 2 crossed planes per tuft = 1 draw call
const GRASS_COL_A  = new THREE.Color('#3C5E24');
const GRASS_COL_B  = new THREE.Color('#2C4A1C');

function GrassField() {
  const mesh = useMemo(() => {
    // Plane pivoted at base so it grows upward from terrain
    const geo = new THREE.PlaneGeometry(0.17, 0.54);
    geo.translate(0, 0.27, 0);

    const mat = new THREE.MeshStandardMaterial({
      color:    GRASS_COL_A,
      roughness: 0.97,
      metalness: 0.0,
      side:     THREE.DoubleSide,
    });

    const m = new THREE.InstancedMesh(geo, mat, GRASS_INST);
    m.castShadow   = false;
    m.receiveShadow = false;

    const dummy  = new THREE.Object3D();
    const rng    = seededRng(42);
    const clrBuf = new THREE.Color();
    let placed   = 0;
    let tries    = 0;

    while (placed < GRASS_TUFTS && tries < GRASS_TUFTS * 20) {
      tries++;
      // Bias placement into camera-visible zone
      const wx = (rng() - 0.5) * 180;
      const wz = rng() * -155 + 55; // z from +55 to -100

      // Exclude construction zone
      if (Math.sqrt(wx * wx + wz * wz) < SITE_FLAT_RADIUS + 4) continue;
      // Exclude road zone
      if (Math.abs(wx - ROAD_CENTER_X) < ROAD_FLAT_HW + 3) continue;

      const wy = sampleTerrainHeight(wx, wz);

      // Don't place on very steep slopes (height drops > 3 in nearby samples)
      const nearH = sampleTerrainHeight(wx + 2, wz);
      if (Math.abs(wy - nearH) > 2.5) continue;

      const baseRy  = rng() * Math.PI * 2;
      const scaleXZ = 0.7 + rng() * 0.9;
      const scaleY  = 0.65 + rng() * 0.9;
      const t       = rng();
      clrBuf.lerpColors(GRASS_COL_B, GRASS_COL_A, t);

      // Place TWO crossed planes at same tuft position
      for (let p = 0; p < 2; p++) {
        dummy.position.set(wx, wy, wz);
        dummy.rotation.set(0, baseRy + p * (Math.PI / 2), 0);
        dummy.scale.set(scaleXZ, scaleY, 1);
        dummy.updateMatrix();
        m.setMatrixAt(placed * 2 + p, dummy.matrix);
        m.setColorAt(placed * 2 + p, clrBuf);
      }

      placed++;
    }

    m.count = placed * 2;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    return m;
  }, []);

  return <primitive object={mesh} />;
}

/* ── Construction pad ────────────────────────────────────── */
/**
 * Flat concrete slab over the house footprint.
 * Slightly raised above terrain to avoid z-fighting.
 */
export function ConstructionPad() {
  return (
    <mesh position={[0, 0.06, 0]} receiveShadow>
      <boxGeometry args={[17, 0.12, 16]} />
      <meshStandardMaterial color="#A89578" roughness={0.95} metalness={0.03} />
    </mesh>
  );
}

/**
 * DirtStrip — compacted earth shoulder beside road.
 */
export function DirtStrip() {
  return (
    <mesh position={[10.0, 0.03, -15]} receiveShadow>
      <boxGeometry args={[6, 0.06, 180]} />
      <meshStandardMaterial color="#4A3010" roughness={0.98} metalness={0.0} />
    </mesh>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export function Terrain() {
  const geo = useMemo(() => buildTerrainGeometry(), []);

  return (
    <>
      <mesh geometry={geo} receiveShadow material={TERRAIN_MAT} />
      <GrassField />
    </>
  );
}
