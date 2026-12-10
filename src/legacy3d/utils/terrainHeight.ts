/**
 * terrainHeight.ts — shared terrain height and colour utility
 *
 * Used by:
 *   Terrain.tsx  — vertex displacement + vertex colour
 *   GrassField   — blade placement on terrain surface
 *
 * Height model: overlapping sine/cosine octaves (poor-man's FBM).
 * No external noise library required — keeps bundle lean.
 *
 * Key zones kept flat:
 *   - Construction site: circular, radius SITE_FLAT_RADIUS from origin
 *   - Road corridor:     x ≈ ROAD_CENTER_X ± ROAD_FLAT_HW
 */

/** Circular radius around origin kept flat for construction site */
export const SITE_FLAT_RADIUS = 17;

/** X-centre of road and half-width of its flat corridor */
export const ROAD_CENTER_X   = 13.5;
export const ROAD_FLAT_HW    = 5.5;

/**
 * Sample terrain world-Y at a given (worldX, worldZ).
 * Returns 0 inside construction/road zones, rising to full amplitude outside.
 */
export function sampleTerrainHeight(worldX: number, worldZ: number): number {
  // ── Flatten near construction site ──────────────────────
  const distToSite = Math.sqrt(worldX * worldX + worldZ * worldZ);
  const siteFactor = Math.max(0.0, 1.0 - distToSite / SITE_FLAT_RADIUS);

  // ── Flatten near road ─────────────────────────────────
  const distToRoad = Math.abs(worldX - ROAD_CENTER_X);
  const roadFactor = Math.max(0.0, 1.0 - distToRoad / ROAD_FLAT_HW);

  const flatFactor = Math.max(siteFactor, roadFactor);

  // ── Background hill boost ──────────────────────────────
  // Hills grow dramatically taller the further into background (negative Z)
  const depthBoost = Math.max(0.0, (-worldZ - 20.0) / 90.0);

  // ── Multi-octave height ────────────────────────────────
  const h =
    // Large slow rolling hills
    Math.sin(worldX * 0.021 + 0.42)            * 5.0 +
    Math.cos(worldZ * 0.027 - 0.28)            * 4.0 +
    // Medium undulation
    Math.sin(worldX * 0.056 + worldZ * 0.043) * 2.2 +
    Math.cos(worldX * 0.044 - worldZ * 0.059) * 1.8 +
    // Fine variation
    Math.sin(worldX * 0.114 + worldZ * 0.097) * 0.85 +
    Math.cos(worldX * 0.164 - worldZ * 0.134) * 0.55 +
    // Micro roughness
    Math.sin(worldX * 0.288 + worldZ * 0.272) * 0.22 +
    // Distant ridge silhouette — pronounced hill band in background
    depthBoost * 12.0 * (0.55 + 0.45 * Math.sin(worldX * 0.016 + 0.88));

  return h * (1.0 - flatFactor);
}

/**
 * Write RGB terrain vertex colour into `out` based on world position + height.
 * Blends between:
 *   - concrete/earth near construction site
 *   - compacted earth near road
 *   - dark damp green in valleys
 *   - grass green on mid-slopes
 *   - dry lighter green on hilltops
 */
export function terrainVertexColor(
  worldX: number,
  worldZ: number,
  worldY: number,
  out: { r: number; g: number; b: number }
): void {
  const distToSite = Math.sqrt(worldX * worldX + worldZ * worldZ);
  const distToRoad = Math.abs(worldX - ROAD_CENTER_X);

  // Construction pad core
  if (distToSite < 12) {
    out.r = 0.46; out.g = 0.40; out.b = 0.32; // #756652 warm concrete/earth
    return;
  }

  // Transition edge around site (12–22m)
  if (distToSite < 22) {
    const t = (distToSite - 12) / 10;
    // Blend from concrete/earth to grass
    out.r = 0.46 + t * (0.12 - 0.46);
    out.g = 0.40 + t * (0.29 - 0.40);
    out.b = 0.32 + t * (0.10 - 0.32);
    return;
  }

  // Road shoulder
  if (distToRoad < 3.5) {
    out.r = 0.22; out.g = 0.17; out.b = 0.09; // #372B17 compacted earth
    return;
  }
  // Road transition edge
  if (distToRoad < 6.0) {
    const t = (distToRoad - 3.5) / 2.5;
    out.r = 0.22 + t * (0.12 - 0.22);
    out.g = 0.17 + t * (0.29 - 0.17);
    out.b = 0.09 + t * (0.10 - 0.09);
    return;
  }

  // Height-based grass — low valley → mid slope → hilltop
  const t = Math.max(0.0, Math.min(1.0, (worldY + 3.0) / 9.0));
  // Low: #1C3018  High: #4E6E28
  out.r = 0.110 + t * (0.307 - 0.110);
  out.g = 0.188 + t * (0.431 - 0.188);
  out.b = 0.094 + t * (0.157 - 0.094);

  // Suppress "worldZ unused" lint: no-op (used indirectly via sampleTerrainHeight)
  void worldZ;
}
