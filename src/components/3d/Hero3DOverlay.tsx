import React from 'react';
import { Canvas } from '@react-three/fiber';

/**
 * Hero3DOverlay
 * 
 * A transparent, pointer-events-none (mostly) canvas that sits on top of the 
 * 2.5D Parallax background but behind the UI layer.
 * 
 * This is where isolated 3D objects (e.g., the rotating architectural model, 
 * the agricultural drone) will live and be animated via GSAP ScrollTrigger.
 * 
 * Currently acts as a structural placeholder for Milestone 1.
 */
export const Hero3DOverlay: React.FC = () => {
  return (
    <div className="hero-3d-overlay" aria-hidden="true">
      <Canvas
        dpr={[1, Math.min(window.devicePixelRatio, 2)]}
        gl={{
          antialias: true,
          alpha: true, // Transparent background is critical
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        {/* 3D objects will go here later */}
      </Canvas>
    </div>
  );
};
