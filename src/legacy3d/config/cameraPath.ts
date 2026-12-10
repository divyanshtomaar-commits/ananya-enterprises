/* ============================================================
   ANANYA ENTERPRISES — CAMERA PATH CONFIGURATION
   
   The 3D world is laid out along the negative Z axis.
   The camera travels through this world as the user scrolls.
   
   World layout:
     Z =    0  →  Hero / Construction site
     Z =  -30  →  Construction progression (Milestone 2)
     Z =  -60  →  Completed modern home
     Z = -120  →  Road & Infrastructure vista
     Z = -200  →  Agricultural farmland
     Z = -260  →  Drone seeding operation
   
   Each waypoint defines:
     - id:           unique section identifier
     - position:     camera world position [x, y, z]
     - target:       camera lookAt point [x, y, z]
     - scrollStart:  normalized scroll position (0–1) where this segment begins
     - scrollEnd:    normalized scroll position (0–1) where this segment ends
     - label:        human-readable label for debugging
   ============================================================ */

export interface CameraWaypoint {
  id: string;
  position: [number, number, number];
  target: [number, number, number];
  scrollStart: number;
  scrollEnd: number;
  label: string;
}

/**
 * Full camera path for the complete site scroll journey.
 * Milestone 1 uses only the 'hero' waypoint (static).
 * Milestone 2+ will animate between waypoints via GSAP ScrollTrigger.
 */
export const CAMERA_WAYPOINTS: CameraWaypoint[] = [
  {
    id: 'hero',
    position: [8, 7, 22],
    target: [-1, 1.5, -5],
    scrollStart: 0,
    scrollEnd: 0.12,
    label: 'Hero — Construction Site',
  },
  {
    id: 'construction-progress',
    position: [2, 4, 4],
    target: [0, 2, -8],
    scrollStart: 0.12,
    scrollEnd: 0.26,
    label: 'Construction Sequence',
  },
  {
    id: 'completed-home',
    position: [-4, 5, -30],
    target: [2, 2, -50],
    scrollStart: 0.26,
    scrollEnd: 0.40,
    label: 'Completed Residential Home',
  },
  {
    id: 'road-infrastructure',
    position: [6, 9, -90],
    target: [0, 2, -120],
    scrollStart: 0.40,
    scrollEnd: 0.58,
    label: 'Road & Infrastructure',
  },
  {
    id: 'farmland-transition',
    position: [8, 14, -165],
    target: [0, 2, -195],
    scrollStart: 0.58,
    scrollEnd: 0.74,
    label: 'Farmland Transition',
  },
  {
    id: 'drone-operation',
    position: [5, 18, -225],
    target: [0, 4, -255],
    scrollStart: 0.74,
    scrollEnd: 1.0,
    label: 'Drone Seeding Operation',
  },
];

/**
 * Hero camera — initial static position used in Milestone 1.
 * Extracted for easy import without needing the full path.
 */
export const HERO_CAMERA = CAMERA_WAYPOINTS[0];

/**
 * Subtle idle animation amplitude for hero camera (reduced motion: skip).
 */
export const HERO_IDLE = {
  yAmplitude:    0.08,
  xAmplitude:    0.05,
  yFrequency:    0.22,
  xFrequency:    0.16,
} as const;
