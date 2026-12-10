import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SERVICES } from '../data/services';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

// Drone SVG component
function DroneSVG() {
  return (
    <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <rect x="38" y="24" width="24" height="12" rx="4" fill="#C8A84B" />
      {/* Arms */}
      <line x1="50" y1="30" x2="20" y2="15" stroke="#C8A84B" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="50" y1="30" x2="80" y2="15" stroke="#C8A84B" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="50" y1="30" x2="20" y2="45" stroke="#C8A84B" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="50" y1="30" x2="80" y2="45" stroke="#C8A84B" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Rotors */}
      <ellipse cx="20" cy="15" rx="12" ry="3" fill="rgba(200,168,75,0.5)" />
      <ellipse cx="80" cy="15" rx="12" ry="3" fill="rgba(200,168,75,0.5)" />
      <ellipse cx="20" cy="45" rx="12" ry="3" fill="rgba(200,168,75,0.5)" />
      <ellipse cx="80" cy="45" rx="12" ry="3" fill="rgba(200,168,75,0.5)" />
      {/* Rotor center dots */}
      <circle cx="20" cy="15" r="2" fill="#C8A84B"/>
      <circle cx="80" cy="15" r="2" fill="#C8A84B"/>
      <circle cx="20" cy="45" r="2" fill="#C8A84B"/>
      <circle cx="80" cy="45" r="2" fill="#C8A84B"/>
      {/* Camera */}
      <circle cx="50" cy="36" r="3.5" fill="#0A2A54" stroke="#C8A84B" strokeWidth="1"/>
      {/* LED glow */}
      <circle cx="50" cy="24" r="2" fill="#00FF88" opacity="0.9"/>
    </svg>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        '.hero__content-inner > *',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.3 }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="hero" className="hero" aria-label="Ananya Enterprises — Hero">
      {/* Glowing orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      {/* Drone scene */}
      <div className="hero__drone-scene" aria-hidden="true">
        <div className="hero__drone">
          <DroneSVG />
        </div>
        <div className="hero__drone hero__drone--2">
          <DroneSVG />
        </div>
      </div>

      {/* Content */}
      <div className="hero__content container" ref={contentRef}>
        <div className="hero__content-inner">
          <p className="hero__eyebrow">
            Construction · Infrastructure · Agricultural Drone Services
          </p>
          <h1 className="hero__headline">
            Growing Together,<br />
            <em className="hero__headline-em">Building Better</em><br />
            Tomorrow.
          </h1>
          <p className="hero__body">
            Ananya Enterprises delivers end-to-end construction, road infrastructure
            development, and precision agricultural drone services — bringing
            modern capability and reliable execution to every project.
          </p>
          <div className="hero__ctas">
            <Button variant="primary" size="lg" as="a" href="#services">
              Explore Our Services
            </Button>
            <Button variant="outline" size="lg" as="a" href="#contact">
              Contact Us
            </Button>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            <div className="hero__stat-item">
              <span className="hero__stat-number">50+</span>
              <span className="hero__stat-label">Projects Delivered</span>
            </div>
            <div className="hero__stat-item">
              <span className="hero__stat-number">3</span>
              <span className="hero__stat-label">Core Sectors</span>
            </div>
            <div className="hero__stat-item">
              <span className="hero__stat-number">100%</span>
              <span className="hero__stat-label">Client Focus</span>
            </div>
          </div>

          {/* Tags */}
          <div className="hero__tags" aria-label="Key service areas" style={{ marginTop: 'var(--space-md)' }}>
            <span className="hero__tags-label">Our Services:</span>
            {SERVICES.map(s => (
              <span key={s.id} className="hero__tag">{s.icon} {s.shortTitle}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {!reducedMotion && (
        <div className="hero__scroll-indicator" aria-hidden="true">
          <div className="hero__scroll-line" />
          <span className="hero__scroll-label">Scroll</span>
        </div>
      )}
    </section>
  );
}
