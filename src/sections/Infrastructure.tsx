import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Infrastructure.css';

gsap.registerPlugin(ScrollTrigger);

// ── Tower Crane SVG ──────────────────────────────────────────────
function TowerCrane({ scale = 1, glowColor = '#C8A84B' }: { scale?: number; glowColor?: string }) {
  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 120 * scale, height: 180 * scale, filter: `drop-shadow(0 0 10px ${glowColor}44)` }}
    >
      {/* Mast - Vertical Tower */}
      <rect x="88" y="60" width="24" height="250" fill="#1a2535" stroke="#C8A84B" strokeWidth="1.5"/>
      {/* Mast diagonal braces */}
      {[80,110,140,170,200,230].map((y) => (
        <g key={y}>
          <line x1="88" y1={y} x2="100" y2={y+15} stroke="#C8A84B" strokeWidth="1" opacity="0.6"/>
          <line x1="112" y1={y} x2="100" y2={y+15} stroke="#C8A84B" strokeWidth="1" opacity="0.6"/>
        </g>
      ))}

      {/* Jib — Long horizontal arm (right) — animates */}
      <g className="crane-jib">
        {/* Main Jib */}
        <rect x="100" y="58" width="95" height="10" rx="2" fill="#2a3a50" stroke="#C8A84B" strokeWidth="1.5"/>
        {/* Jib truss lines */}
        {[120,140,160,180].map(x => (
          <line key={x} x1={x} y1="58" x2={x+10} y2="68" stroke="#C8A84B" strokeWidth="0.8" opacity="0.5"/>
        ))}
        {/* Trolley on jib */}
        <rect x="160" y="56" width="14" height="7" rx="2" fill="#C8A84B"/>
        {/* Load cable */}
        <line x1="167" y1="63" x2="167" y2="140" stroke="#C8A84B" strokeWidth="1.5" strokeDasharray="4 3"/>
        {/* Steel beam load */}
        <g className="crane-load">
          <rect x="148" y="138" width="38" height="7" rx="1.5" fill="#6a8090" stroke="#C8A84B" strokeWidth="1"/>
          <rect x="155" y="142" width="3" height="16" fill="#5a7080"/>
          <rect x="168" y="142" width="3" height="16" fill="#5a7080"/>
          {/* Sparks on load */}
          <circle cx="148" cy="138" r="2" fill="#FFD700" className="spark-a"/>
          <circle cx="186" cy="138" r="2" fill="#FFD700" className="spark-b"/>
        </g>
        {/* Counter-weight arm (left) */}
        <rect x="60" y="58" width="40" height="10" rx="2" fill="#1a2535" stroke="#C8A84B" strokeWidth="1"/>
        {/* Counter weight block */}
        <rect x="55" y="54" width="20" height="18" rx="3" fill="#2a3a50" stroke="#C8A84B" strokeWidth="1.5"/>
        {/* Counter weight cable */}
        <line x1="65" y1="72" x2="65" y2="110" stroke="#C8A84B" strokeWidth="1"/>
      </g>

      {/* Operator cabin */}
      <rect x="84" y="56" width="20" height="16" rx="2" fill="#1A3A5A" stroke="#C8A84B" strokeWidth="1.5"/>
      <rect x="87" y="59" width="8" height="8" rx="1" fill="rgba(100,200,255,0.5)" stroke="#C8A84B" strokeWidth="0.5"/>

      {/* Base / Foundation */}
      <rect x="70" y="308" width="60" height="12" rx="2" fill="#333" stroke="#555" strokeWidth="1"/>
      <rect x="60" y="316" width="80" height="4" rx="1" fill="#444"/>

      {/* Warning lights */}
      <circle cx="100" cy="52" r="4" fill="#FF4444" opacity="0.9" className="warning-light"/>
      <circle cx="194" cy="58" r="3" fill="#FF4444" opacity="0.7" className="warning-light"/>
    </svg>
  );
}

// ── Building Under Construction ──────────────────────────────────
function ConstructionBuilding() {
  const floors = 8;
  return (
    <svg viewBox="0 0 160 300" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="construction-building" style={{ width: 160, height: 280 }}>

      {/* Foundation */}
      <rect x="10" y="285" width="140" height="15" rx="2" fill="#333" stroke="#555" strokeWidth="1"/>

      {/* Building floors — bottom 6 are complete */}
      {[...Array(floors)].map((_, i) => {
        const y = 280 - (i + 1) * 32;
        const isTopFloor = i === floors - 1;
        const isNearTop = i >= floors - 2;
        return (
          <g key={i} className={`building-floor floor-${i}`} style={{ animationDelay: `${i * 0.3}s` }}>
            {/* Floor slab */}
            <rect x="15" y={y + 28} width="130" height="5" rx="1"
              fill={isTopFloor ? '#3a4a5a' : '#2a3540'} stroke="#C8A84B" strokeWidth={isTopFloor ? 1.5 : 0.8} strokeOpacity="0.6"/>

            {/* Columns */}
            {[20, 50, 80, 110, 135].map(cx => (
              <rect key={cx} x={cx} y={y + 3} width="6" height="26"
                fill={isNearTop ? '#2a3a4a' : '#1e2d3d'} stroke="#556677" strokeWidth="0.5"/>
            ))}

            {/* Windows */}
            {!isTopFloor && [28, 56, 84, 112].map(wx => (
              <rect key={wx} x={wx} y={y + 8} width="14" height="16" rx="1"
                fill={`rgba(100,180,255,${0.15 + Math.random() * 0.3})`}
                stroke="#334455" strokeWidth="0.5"/>
            ))}

            {/* Top floor construction — exposed rebar/skeleton */}
            {isTopFloor && [20, 50, 80, 110].map(cx => (
              <g key={cx}>
                <rect x={cx + 1} y={y - 12} width="4" height="16" fill="#888" opacity="0.8"/>
                <rect x={cx + 2} y={y - 14} width="2" height="4" fill="#C8A84B" opacity="0.6"/>
              </g>
            ))}

            {/* Scaffolding on the right side for upper floors */}
            {isNearTop && (
              <g>
                <rect x="148" y={y} width="6" height="32" fill="#445566" opacity="0.7"/>
                <rect x="140" y={y + 10} width="14" height="2" fill="#556677" opacity="0.6"/>
                <rect x="140" y={y + 24} width="14" height="2" fill="#556677" opacity="0.6"/>
              </g>
            )}
          </g>
        );
      })}

      {/* Crane-attached beam placement on top floor */}
      <rect x="30" y={280 - floors * 32 - 4} width="60" height="6" rx="1"
        fill="#6a8090" stroke="#C8A84B" strokeWidth="1" className="beam-placing"/>

      {/* Construction sparks */}
      <circle cx="92" cy={280 - floors * 32 - 5} r="3" fill="#FFD700" className="spark-place"/>
      <circle cx="72" cy={280 - floors * 32 - 5} r="2" fill="#FF8800" className="spark-place-2"/>
    </svg>
  );
}

// ── JCB Excavator (kept, improved) ──────────────────────────────
function JCBSvg({ armAngle = 0 }: { armAngle?: number }) {
  const boomRot = -20 + armAngle;
  const dipperRot = armAngle * 1.5;
  return (
    <svg viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 160, height: 100, filter: 'drop-shadow(0 4px 12px rgba(200,168,75,0.25))' }}>
      {/* Tracks */}
      <rect x="10" y="72" width="110" height="14" rx="7" fill="#222" />
      <rect x="14" y="74" width="102" height="10" rx="5" fill="#444" />
      {[20,35,50,65,80,95,110].map(x => (
        <rect key={x} x={x} y="74" width="6" height="10" rx="3" fill="#1a1a1a" />
      ))}
      {/* Upper body */}
      <rect x="15" y="48" width="80" height="26" rx="4" fill="#1E3A5C" stroke="#C8A84B" strokeWidth="1"/>
      {/* Cab */}
      <rect x="18" y="52" width="28" height="18" rx="2" fill="rgba(100,180,255,0.35)" stroke="#C8A84B" strokeWidth="1" />
      <rect x="55" y="38" width="40" height="36" rx="4" fill="#1E3A5C" stroke="#C8A84B" strokeWidth="1.5"/>
      <rect x="58" y="42" width="16" height="14" rx="2" fill="rgba(100,180,255,0.45)" stroke="#B8941A" strokeWidth="1"/>
      {/* Boom arm */}
      <g transform={`rotate(${boomRot}, 90, 48)`}>
        <rect x="87" y="22" width="9" height="44" rx="4" fill="#B8941A" transform="rotate(-12, 91, 44)"/>
      </g>
      {/* Dipper */}
      <g transform={`rotate(${dipperRot}, 112, 36)`}>
        <rect x="107" y="8" width="8" height="34" rx="3" fill="#9A7510" transform="rotate(22, 111, 25)"/>
        <path d="M119 6 L130 12 L124 23 L113 17 Z" fill="#7a5500" transform="rotate(22, 121, 14)"/>
      </g>
      {/* Hydraulic lines */}
      <line x1="92" y1="50" x2="108" y2="38" stroke="#C8A84B" strokeWidth="1" opacity="0.4"/>
      {/* Wheels */}
      <circle cx="25" cy="79" r="8" fill="#111" stroke="#444" strokeWidth="2"/>
      <circle cx="105" cy="79" r="8" fill="#111" stroke="#444" strokeWidth="2"/>
      <circle cx="25" cy="79" r="3" fill="#333"/><circle cx="105" cy="79" r="3" fill="#333"/>
    </svg>
  );
}

// ── Traffic Cone ─────────────────────────────────────────────────
function ConeSvg() {
  return (
    <svg viewBox="0 0 30 50" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 18, height: 30 }}>
      <polygon points="15,2 27,44 3,44" fill="#FF6B00"/>
      <rect x="5" y="20" width="20" height="5" fill="white" opacity="0.8"/>
      <rect x="3" y="42" width="24" height="5" rx="1" fill="#444"/>
    </svg>
  );
}

export function InfrastructureSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [armAngle, setArmAngle] = useState(0);
  const [craneAngle, setCraneAngle] = useState(0);

  // JCB arm oscillation
  useEffect(() => {
    if (reducedMotion) return;
    let t = 0;
    const id = setInterval(() => {
      t += 0.04;
      setArmAngle(Math.sin(t) * 18);
      setCraneAngle(Math.sin(t * 0.3) * 12); // crane jib slow swing
    }, 50);
    return () => clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(bgRef.current, { yPercent: -15 }, {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.fromTo('.infrastructure__content-inner > *', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: contentRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="infrastructure" className="infrastructure" ref={sectionRef}>
      {/* Background */}
      <div className="infrastructure__bg-container" aria-hidden="true">
        <div ref={bgRef} className="infrastructure__bg-image" />
        <div className="infrastructure__overlay" />
      </div>

      {/* 3D Construction Scene */}
      <div className="infra-scene" aria-hidden="true">

        {/* Road at bottom */}
        <div className="infra-road">
          <div className="infra-road__markings">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="infra-road__dash" style={{ animationDelay: `${i * -0.5}s` }} />
            ))}
          </div>
          <div className="infra-cones">
            {[...Array(4)].map((_, i) => <ConeSvg key={i} />)}
          </div>
        </div>

        {/* 3D Scene wrapper — perspective container */}
        <div className="infra-3d-scene">
          {/* Building under construction */}
          <div className="infra-building-wrap">
            <ConstructionBuilding />
          </div>

          {/* Main Tower Crane — beside the building */}
          <div className="infra-crane-wrap" style={{ transform: `rotate(${craneAngle * 0.3}deg)` }}>
            <TowerCrane scale={1.1} />
          </div>

          {/* Second smaller crane in background */}
          <div className="infra-crane-wrap infra-crane-wrap--secondary">
            <TowerCrane scale={0.65} glowColor="#8a6a2a" />
          </div>

          {/* JCB at ground level */}
          <div className="infra-jcb-wrap">
            <JCBSvg armAngle={armAngle} />
          </div>

          {/* Dust cloud at JCB */}
          <div className="infra-dust" />

          {/* Construction spotlights */}
          <div className="infra-spotlight infra-spotlight--1" />
          <div className="infra-spotlight infra-spotlight--2" />
        </div>

        {/* Background city silhouette */}
        <div className="infra-skyline">
          {[
            { h: 100, w: 30, x: 0   },
            { h: 140, w: 24, x: 38  },
            { h: 80,  w: 36, x: 70  },
            { h: 180, w: 28, x: 114 },
            { h: 120, w: 22, x: 150 },
            { h: 70,  w: 38, x: 180 },
          ].map((b, i) => (
            <div key={i} className="infra-building" style={{
              height: b.h, width: b.w, left: `${b.x}px`, animationDelay: `${i * 0.1}s`
            }}>
              {[...Array(Math.floor(b.h / 18))].map((_, r) => (
                <div key={r} className="infra-building__window" style={{ top: 6 + r * 16 }} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="infrastructure__content container" ref={contentRef}>
        <div className="infrastructure__content-inner">
          <p className="infrastructure__eyebrow">Scale &amp; Precision</p>
          <h2 className="infrastructure__headline">
            Building the <span className="infra-gradient-text">Arteries</span><br />
            of <em className="italic-accent">Tomorrow</em>
          </h2>
          <p className="infrastructure__body">
            From modern highways to critical civic infrastructure, we manage and execute
            large-scale road construction projects for both government tenders and private
            developments. Quality engineering that stands the test of time.
          </p>
          <div className="infrastructure__ctas">
            <Button variant="primary" as="a" href="#contact">Discuss Infrastructure</Button>
            <button
              className="infra-explore-btn"
              onClick={() => setExpanded(v => !v)}
              aria-expanded={expanded}
            >
              {expanded ? 'Close ↑' : 'Explore Services ↓'}
            </button>
          </div>

          <div className={`infra-expand ${expanded ? 'infra-expand--open' : ''}`}>
            <div className="infra-expand__inner">
              <div className="infra-detail-grid">
                {[
                  { icon: '🛣️', title: 'Road Construction', desc: 'National & state highways, rural roads, bypass roads, and expressways — from earthwork to bituminous surfacing.' },
                  { icon: '🏗️', title: 'Civil Engineering', desc: 'Bridges, culverts, retaining walls, drainage systems and other critical civil infrastructure.' },
                  { icon: '📋', title: 'Tender & Contract Work', desc: 'Government tenders, NHAI projects, and private contracts — end-to-end project management.' },
                  { icon: '🏠', title: 'Residential Construction', desc: 'Modern bungalows, villas, and residential housing — foundation to finishing with quality materials.' },
                  { icon: '🔩', title: 'Site Development', desc: 'Land preparation, excavation, levelling, and site infrastructure for commercial and residential projects.' },
                  { icon: '📐', title: 'Project Execution', desc: 'Timeline-bound delivery with quality checks at every milestone — from planning to final handover.' },
                ].map(item => (
                  <div key={item.title} className="infra-detail-card">
                    <span className="infra-detail-card__icon">{item.icon}</span>
                    <h4 className="infra-detail-card__title">{item.title}</h4>
                    <p className="infra-detail-card__desc">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
