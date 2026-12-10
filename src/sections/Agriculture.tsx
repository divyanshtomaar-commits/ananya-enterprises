import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Agriculture.css';

gsap.registerPlugin(ScrollTrigger);

// ── Agricultural Drone SVG ───────────────────────────────────────
function AgriDrone({ size = 90, opacity = 1 }: { size?: number; opacity?: number }) {
  return (
    <svg viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: size, height: size * 0.6, opacity }}>
      {/* Body */}
      <rect x="42" y="25" width="36" height="20" rx="6" fill="#2D7A4F" />
      <rect x="46" y="28" width="28" height="14" rx="4" fill="#3D9A5F" />
      {/* Arms */}
      {[
        [60, 35, 20, 12], [60, 35, 100, 12],
        [60, 35, 20, 58], [60, 35, 100, 58]
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1A5C38" strokeWidth="3" strokeLinecap="round"/>
      ))}
      {/* Rotors */}
      {[[20,12],[100,12],[20,58],[100,58]].map(([cx,cy],i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="14" ry="3.5" fill="rgba(61,154,95,0.5)"
            style={{ animation: `rotorSpin${i%2===0?'A':'B'} 0.25s linear infinite` }}/>
          <circle cx={cx} cy={cy} r="2.5" fill="#2D7A4F"/>
        </g>
      ))}
      {/* Seed tank */}
      <ellipse cx="60" cy="47" rx="8" ry="5" fill="#1A5C38" stroke="#2D7A4F" strokeWidth="1"/>
      {/* Spray nozzle */}
      <rect x="56" y="50" width="8" height="4" rx="2" fill="#0F3D28"/>
      {/* Camera/sensor */}
      <circle cx="60" cy="32" r="4" fill="#0F3D28" stroke="#3D9A5F" strokeWidth="1"/>
      <circle cx="60" cy="32" r="2" fill="#00FF88" opacity="0.8"/>
    </svg>
  );
}

// ── Seed particle ─────────────────────────────────────────────────
function SeedParticle({ style }: { style: React.CSSProperties }) {
  return <div className="agri-seed" style={style} />;
}

export function AgricultureSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  // Seed particles config
  const seeds = Array.from({ length: 28 }, (_, i) => ({
    left: `${20 + (i % 7) * 9}%`,
    animationDelay: `${(i * 0.18) % 2.5}s`,
    animationDuration: `${1.8 + (i % 4) * 0.3}s`,
    top: `${32 + Math.floor(i / 7) * 4}%`,
  }));

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(bgRef.current, { yPercent: -15 }, {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.fromTo('.agriculture__content-inner > *', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: contentRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="drone" className="agriculture" ref={sectionRef}>
      {/* Background */}
      <div className="agriculture__bg-container" aria-hidden="true">
        <div ref={bgRef} className="agriculture__bg-image" />
        <div className="agriculture__overlay" />
      </div>

      {/* 3D Drone Scene */}
      <div className="agri-scene" aria-hidden="true">
        {/* Field rows in perspective */}
        <div className="agri-field">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="agri-field__row" style={{ animationDelay: `${i * -0.4}s` }} />
          ))}
        </div>

        {/* Main drone — large, flying left-to-right */}
        <div className="agri-drone-main">
          <AgriDrone size={120} />
        </div>

        {/* Secondary drone — smaller, opposite direction */}
        <div className="agri-drone-secondary">
          <AgriDrone size={75} opacity={0.7} />
        </div>

        {/* Seed particles falling from main drone */}
        <div className="agri-seeds-container">
          {seeds.map((s, i) => (
            <SeedParticle key={i} style={{
              left: s.left,
              top: s.top,
              animationDelay: s.animationDelay,
              animationDuration: s.animationDuration,
            }} />
          ))}
        </div>

        {/* Coverage spray fan */}
        <div className="agri-spray" />

        {/* Crop rows on the ground */}
        <div className="agri-crops">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="agri-crop-row" style={{ animationDelay: `${i * 0.15}s` }}>
              {[...Array(6)].map((_, j) => (
                <div key={j} className="agri-crop-plant" style={{ animationDelay: `${j * 0.1}s` }} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Content — right aligned to match gradient */}
      <div className="agriculture__content container" ref={contentRef}>
        <div className="agriculture__content-inner">
          <p className="agriculture__eyebrow">Precision Farming</p>

          <h2 className="agriculture__headline">
            The Future of<br />
            <span className="agri-gradient-text">Agriculture</span><br />
            <em className="italic-accent">is Here</em>
          </h2>

          <p className="agriculture__body">
            Leveraging state-of-the-art agricultural drone technology for precision seeding,
            crop monitoring, and land surveying. We bring efficiency and modern
            tech to traditional farming, ensuring higher yields and sustainable practices.
          </p>

          <div className="agriculture__ctas">
            <Button variant="primary" as="a" href="#contact">Explore Drone Services</Button>
            <button
              className="agri-explore-btn"
              onClick={() => setExpanded(v => !v)}
              aria-expanded={expanded}
            >
              {expanded ? 'Close ↑' : 'What We Do ↓'}
            </button>
          </div>

          {/* Expandable Panel */}
          <div className={`agri-expand ${expanded ? 'agri-expand--open' : ''}`}>
            <div className="agri-expand__inner">
              <div className="agri-detail-grid">
                {[
                  { icon: '🌱', title: 'Precision Seeding', desc: 'GPS-guided drone seeding for uniform coverage across large agricultural fields — maximising seed placement and germination rates.' },
                  { icon: '🌾', title: 'Crop Monitoring', desc: 'Real-time aerial surveillance using drone cameras to detect crop health, pest activity, and irrigation needs.' },
                  { icon: '💧', title: 'Spray Applications', desc: 'Precise fertiliser, pesticide, and herbicide spraying — reducing chemical usage by up to 30% through targeted drone delivery.' },
                  { icon: '🗺️', title: 'Land Mapping', desc: 'High-resolution aerial mapping and 3D terrain modelling for accurate farm planning and yield forecasting.' },
                  { icon: '📊', title: 'Yield Analytics', desc: 'Data-driven insights from drone surveys to help farmers make informed decisions about crop management and harvesting.' },
                  { icon: '🚁', title: 'Multi-Drone Fleet', desc: 'Scalable operations with multi-drone fleet coverage for large farms — completing projects that would take days in just hours.' },
                ].map(item => (
                  <div key={item.title} className="agri-detail-card">
                    <span className="agri-detail-card__icon">{item.icon}</span>
                    <h4 className="agri-detail-card__title">{item.title}</h4>
                    <p className="agri-detail-card__desc">{item.desc}</p>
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
