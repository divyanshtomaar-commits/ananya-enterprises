/**
 * PartialHouse — partially constructed modern home
 *
 * A convincing residential construction site rendered efficiently:
 *
 *   ALL bricks → one InstancedMesh (single draw call, per-brick colour variation)
 *   Walls:
 *     Front (z=+4): 2.7m partial, door + 2 window openings
 *     Left  (x=-5): 1.6m partial (in progress)
 *     Back  (z=-4): 3.0m more complete, 1 window
 *     Right (x=+5): 0.7m stub (just started)
 *   Second floor: structural frame only (columns + beams)
 *   Site details: lintels, rebar, scaffolding, planks, bags, aggregate mound
 *
 * Architecture (Milestone 2): `progress` prop (0–1) is reserved for
 * the scroll-driven construction animation. Fixed at 0 for Milestone 1.
 */
import { useMemo } from 'react';
import * as THREE from 'three';

/* ── Materials ───────────────────────────────────────────── */

const concreteMat = new THREE.MeshStandardMaterial({
  color: '#B0A290', roughness: 0.93, metalness: 0.04,
});
const darkConcreteMat = new THREE.MeshStandardMaterial({
  color: '#888070', roughness: 0.95, metalness: 0.03,
});
const steelMat = new THREE.MeshStandardMaterial({
  color: '#6C7480', roughness: 0.50, metalness: 0.58,
});
const woodMat = new THREE.MeshStandardMaterial({
  color: '#7C5A24', roughness: 0.88, metalness: 0.0,
});
const rebarMat = new THREE.MeshStandardMaterial({
  color: '#585A62', roughness: 0.60, metalness: 0.60,
});
const scaffoldMat = new THREE.MeshStandardMaterial({
  color: '#8A9298', roughness: 0.52, metalness: 0.48,
});
// Base: white so instance colours render at full saturation
const brickBaseMat = new THREE.MeshStandardMaterial({
  color: '#ffffff', roughness: 0.93, metalness: 0.0,
});

/* ── Seeded PRNG (Mulberry32) ────────────────────────────── */
function seededRng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Brick constants ─────────────────────────────────────── */
const BW = 0.28;  // brick width  (X in wall local space)
const BH = 0.10;  // brick height (Y)
const BD = 0.14;  // brick depth  (Z)
const MX = 0.022; // mortar X gap
const MY = 0.014; // mortar Y gap
const SX = BW + MX; // step X per column
const SY = BH + MY; // step Y per row

/* ── Opening descriptor ──────────────────────────────────── */
interface Opening {
  cx: number;  // centre X in wall-local space
  hw: number;  // half-width
  yBot: number;
  yTop: number;
}

/* ── Per-brick terracotta colour with variation ──────────── */
function brickColor(rng: () => number): THREE.Color {
  const h = 0.035 + (rng() - 0.5) * 0.018;
  const s = 0.54  + (rng() - 0.5) * 0.14;
  const l = 0.37  + (rng() - 0.5) * 0.10;
  return new THREE.Color().setHSL(h, s, l);
}

/* ── Brick layout for a single wall (wall-local coords) ─── */
interface BrickLocalPos {
  x: number;
  y: number;
  jitterZ: number;
  jitterRy: number;
}

function layoutWallBricks(
  widthM: number,
  heightM: number,
  openings: Opening[],
  rng: () => number
): BrickLocalPos[] {
  const result: BrickLocalPos[] = [];
  const cols = Math.ceil(widthM / SX);
  const rows = Math.ceil(heightM / SY);

  for (let row = 0; row < rows; row++) {
    const by = row * SY + BH * 0.5;
    const offset = row % 2 === 0 ? 0 : SX * 0.5; // stretcher bond stagger

    for (let col = 0; col < cols; col++) {
      const bx = col * SX + offset - widthM * 0.5 + BW * 0.5;

      // Skip if this brick overlaps any opening
      let blocked = false;
      for (const op of openings) {
        if (
          bx + BW * 0.5 > op.cx - op.hw &&
          bx - BW * 0.5 < op.cx + op.hw &&
          by - BH * 0.5 < op.yTop        &&
          by + BH * 0.5 > op.yBot
        ) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;

      result.push({
        x:        bx,
        y:        by,
        jitterZ:  (rng() - 0.5) * 0.006,
        jitterRy: (rng() - 0.5) * 0.010,
      });
    }
  }
  return result;
}

/* ── All brick walls in ONE InstancedMesh ────────────────── */
function AllBricks() {
  const mesh = useMemo(() => {
    const rng      = seededRng(17);
    const colorRng = seededRng(7);

    // Wall definitions: width, height, openings, world transform
    const walls: Array<{
      width: number;
      height: number;
      openings: Opening[];
      wx: number; wy: number; wz: number;
      ry: number;
    }> = [
      // ── Front face (z=+4, faces +Z toward camera)
      {
        width: 9.6, height: 2.72,
        openings: [
          { cx:  0.0, hw: 0.57, yBot: 0.0,  yTop: 2.30 }, // door
          { cx: -3.4, hw: 0.50, yBot: 0.88, yTop: 1.80 }, // window L
          { cx:  3.4, hw: 0.50, yBot: 0.88, yTop: 1.80 }, // window R
        ],
        wx: 0, wy: 0, wz: 4.0, ry: 0,
      },
      // ── Left side (x=-5, faces -X)
      {
        width: 7.8, height: 1.62,
        openings: [],
        wx: -5.0, wy: 0, wz: 0, ry: Math.PI / 2,
      },
      // ── Back face (z=-4, more complete)
      {
        width: 9.6, height: 3.02,
        openings: [
          { cx: 2.0, hw: 0.50, yBot: 0.92, yTop: 1.82 },
        ],
        wx: 0, wy: 0, wz: -4.0, ry: Math.PI,
      },
      // ── Right side stub (x=+5, just started)
      {
        width: 4.6, height: 0.68,
        openings: [],
        wx: 5.0, wy: 0, wz: 0, ry: -Math.PI / 2,
      },
    ];

    // ── Count maximum instances needed
    let maxInst = 0;
    walls.forEach(w => {
      maxInst += Math.ceil(w.width / SX) * (Math.ceil(w.height / SY) + 1);
    });
    maxInst += 60; // pile reserve

    const geo = new THREE.BoxGeometry(BW, BH, BD);
    const m   = new THREE.InstancedMesh(geo, brickBaseMat, maxInst);
    m.castShadow   = true;
    m.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let idx = 0;

    walls.forEach(wall => {
      const bricks = layoutWallBricks(wall.width, wall.height, wall.openings, rng);

      const cosRy = Math.cos(wall.ry);
      const sinRy = Math.sin(wall.ry);

      bricks.forEach(b => {
        // Rotate (bx, jitterZ) by wall.ry around Y
        const rx = b.x * cosRy - b.jitterZ * sinRy + wall.wx;
        const rz = b.x * sinRy + b.jitterZ * cosRy + wall.wz;

        dummy.position.set(rx, b.y + wall.wy, rz);
        dummy.rotation.set(0, wall.ry + b.jitterRy, 0);
        dummy.updateMatrix();

        m.setMatrixAt(idx, dummy.matrix);
        m.setColorAt(idx, brickColor(colorRng));
        idx++;
      });
    });

    // ── Stacked brick pile (south-west of site)
    {
      const pileRng = seededRng(99);
      for (let row = 0; row < 5; row++) {
        const colsInRow = 7 - Math.floor(row * 0.4);
        const offset    = row % 2 === 0 ? 0 : SX * 0.5;
        for (let col = 0; col < colsInRow; col++) {
          dummy.position.set(
            -7.8 + col * SX + offset,
            0.08 + row * SY + BH * 0.5,
            1.4 + (pileRng() - 0.5) * 0.05
          );
          dummy.rotation.set(0, (pileRng() - 0.5) * 0.07, 0);
          dummy.updateMatrix();
          m.setMatrixAt(idx, dummy.matrix);
          m.setColorAt(idx, brickColor(colorRng));
          idx++;
        }
      }
    }

    m.count = idx;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    return m;
  }, []);

  return <primitive object={mesh} />;
}

/* ── Simple box helper ───────────────────────────────────── */
function Box({
  args, position, rotation, material, castShadow = true, receiveShadow = true,
}: {
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  material: THREE.Material;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={castShadow} receiveShadow={receiveShadow}>
      <boxGeometry args={args} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/* ── Concrete lintel above window/door ───────────────────── */
function Lintel({ wx, wy, wz, width, ry = 0 }: {
  wx: number; wy: number; wz: number; width: number; ry?: number;
}) {
  return (
    <Box
      args={[width + 0.08, 0.14, BD + 0.06]}
      position={[wx, wy, wz]}
      rotation={[0, ry, 0]}
      material={darkConcreteMat}
    />
  );
}

/* ── Rebar bundle ────────────────────────────────────────── */
function RebarBundle({ position, rotation = [0, 0, 0] }: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const offsets: [number, number][] = [
    [0, 0], [0.09, 0.06], [-0.09, 0.06],
    [0, -0.10], [0.09, -0.06], [-0.09, -0.06],
  ];
  return (
    <group position={position} rotation={rotation}>
      {offsets.map(([ox, oz], i) => (
        <mesh key={i} position={[ox, 0, oz]} castShadow>
          <cylinderGeometry args={[0.033, 0.033, 3.6, 6]} />
          <primitive object={rebarMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

/* ── Scaffolding rig ─────────────────────────────────────── */
function ScaffoldingRig({
  wx, zFrom, zTo, topY,
}: { wx: number; zFrom: number; zTo: number; topY: number }) {
  const zLen = Math.abs(zTo - zFrom);
  const zMid = (zFrom + zTo) * 0.5;

  return (
    <group>
      {[zFrom, zTo].map((pz, i) => (
        <mesh key={i} position={[wx, topY * 0.5, pz]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, topY, 6]} />
          <primitive object={scaffoldMat} attach="material" />
        </mesh>
      ))}
      {/* Horizontal ledger */}
      <mesh position={[wx, topY - 0.25, zMid]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, zLen, 6]} />
        <primitive object={scaffoldMat} attach="material" />
      </mesh>
      {/* Mid-height ledger */}
      <mesh position={[wx, topY * 0.5, zMid]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.024, zLen, 6]} />
        <primitive object={scaffoldMat} attach="material" />
      </mesh>
      {/* Plank boards */}
      {[-0.12, 0, 0.12].map((oz, i) => (
        <mesh key={i} position={[wx + 0.22, topY - 0.18, zMid + oz * 2]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.045, zLen * 0.92]} />
          <primitive object={woodMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

/* ── Main Component ──────────────────────────────────────── */

export interface PartialHouseProps {
  position?: [number, number, number];
  /**
   * progress 0–1 reserved for Milestone 2 scroll-driven build animation.
   * Fixed at 0 for Milestone 1.
   */
  progress?: number;
}

export function PartialHouse({
  position = [0, 0, 0],
  progress: _progress = 0,
}: PartialHouseProps) {
  const COLS: [number, number][] = [
    [-4.8, -4.0], [ 4.8, -4.0],
    [-4.8,  4.0], [ 4.8,  4.0],
    [ 0.0, -4.0], [ 0.0,  4.0],
  ];

  const GF_H  = 3.2;  // ground floor ceiling height
  const TOT_H = 6.5;  // total height (top of 2F columns)
  const GF_CY = GF_H * 0.5;
  const SF_CH = TOT_H - GF_H;
  const SF_CY = GF_H + SF_CH * 0.5;

  return (
    <group position={position}>

      {/* ── Foundation slab ─────────────────────── */}
      <Box args={[11, 0.30, 9.5]} position={[0, 0.08, 0]}
        material={darkConcreteMat} castShadow={false} receiveShadow />
      <Box args={[11, 0.42, 0.44]} position={[0,   0.20, -4.25]} material={darkConcreteMat} />
      <Box args={[11, 0.42, 0.44]} position={[0,   0.20,  4.25]} material={darkConcreteMat} />
      <Box args={[0.44, 0.42, 9]} position={[-5.22, 0.20, 0]}    material={darkConcreteMat} />
      <Box args={[0.44, 0.42, 9]} position={[ 5.22, 0.20, 0]}    material={darkConcreteMat} />

      {/* ── Ground floor concrete columns ─────── */}
      {COLS.map(([cx, cz], i) => (
        <Box key={`gf-${i}`}
          args={[0.36, GF_H, 0.36]}
          position={[cx, GF_CY + 0.24, cz]}
          material={concreteMat} castShadow />
      ))}

      {/* ── Ground floor ceiling / floor slab ─── */}
      <Box args={[10.8, 0.22, 8.8]} position={[0, GF_H + 0.35, 0]}
        material={darkConcreteMat} castShadow receiveShadow />

      {/* ── Second floor steel columns ─────────── */}
      {COLS.map(([cx, cz], i) => (
        <Box key={`sf-${i}`}
          args={[0.30, SF_CH, 0.30]}
          position={[cx, SF_CY + GF_H + 0.24, cz]}
          material={steelMat} castShadow />
      ))}

      {/* ── Roof beam grid ───────────────────────── */}
      <Box args={[10.8, 0.30, 0.30]} position={[0, TOT_H + 0.38, -4.0]} material={woodMat} castShadow />
      <Box args={[10.8, 0.30, 0.30]} position={[0, TOT_H + 0.38,  4.0]} material={woodMat} castShadow />
      <Box args={[0.30, 0.30, 8.8]}  position={[-4.8, TOT_H + 0.38, 0]} material={woodMat} castShadow />
      <Box args={[0.30, 0.30, 8.8]}  position={[ 4.8, TOT_H + 0.38, 0]} material={woodMat} castShadow />
      <Box args={[0.24, 0.24, 8.8]}  position={[0,   TOT_H + 0.38, 0]}  material={woodMat} castShadow />
      {[-2.4, 2.4].map((bx, i) => (
        <Box key={i} args={[0.20, 0.20, 8.8]}
          position={[bx, TOT_H + 0.30, 0]}
          material={woodMat} castShadow />
      ))}

      {/* ── All bricks (one InstancedMesh) ────── */}
      <AllBricks />

      {/* ── Concrete lintels above openings ────── */}
      {/* Front: door + 2 windows */}
      <Lintel wx={0.0}  wy={2.36} wz={4.08}  width={1.14} />
      <Lintel wx={-3.4} wy={1.86} wz={4.08}  width={1.00} />
      <Lintel wx={ 3.4} wy={1.86} wz={4.08}  width={1.00} />
      {/* Back: 1 window */}
      <Lintel wx={2.0}  wy={1.88} wz={-4.08} width={1.00} ry={Math.PI} />

      {/* ── Rebar protruding above 2F columns ─── */}
      {COLS.map(([cx, cz], i) => (
        <mesh key={i} position={[cx, TOT_H + 1.1, cz]} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 1.8, 6]} />
          <primitive object={rebarMat} attach="material" />
        </mesh>
      ))}

      {/* ── Scaffolding on unfinished right side ── */}
      <ScaffoldingRig wx={5.9} zFrom={-3.5} zTo={3.5} topY={GF_H + 0.35} />

      {/* ── Rebar bundles on site ────────────── */}
      <RebarBundle position={[-7.9, 0.07, 2.8]} rotation={[0, 0.30, 0.06]} />
      <RebarBundle position={[-7.1, 0.07, 3.5]} rotation={[0, -0.22, 0.04]} />

      {/* ── Wooden formwork planks ─────────────── */}
      {[0, 1, 2, 3].map((i) => (
        <Box key={i}
          args={[4.0, 0.07, 0.24]}
          position={[7.2, 0.06 + i * 0.10, -2.6 + i * 0.48]}
          rotation={[0, 0.15, 0]}
          material={woodMat} castShadow />
      ))}

      {/* ── Cement bags ────────────────────────── */}
      {[0, 1, 2].map((i) => (
        <Box key={i}
          args={[0.74, 0.27, 0.46]}
          position={[6.8, 0.17 + i * 0.27, 2.7 - i * 0.11]}
          rotation={[0, 0.08 * i, 0]}
          material={concreteMat} castShadow />
      ))}

      {/* ── Sand/aggregate mound ───────────────── */}
      <mesh position={[-8.6, 0.22, -1.8]} castShadow receiveShadow>
        <sphereGeometry args={[0.85, 8, 5]} />
        <meshStandardMaterial color="#8A7050" roughness={0.99} metalness={0} />
      </mesh>

    </group>
  );
}
