/**
 * App.tsx — root application component
 *
 * Architecture:
 * - useLenis() at root — initialises smooth scroll for entire page
 * - Navbar fixed above all content
 * - Page sections rendered sequentially
 *
 * Milestone 1: Hero section only
 * Milestone 2+: Add remaining sections below HeroSection
 */
import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/Hero';
import { ServicesSection } from './sections/Services';
import { InfrastructureSection } from './sections/Infrastructure';
import { AgricultureSection } from './sections/Agriculture';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import './styles/globals.css';

function App() {
  const reducedMotion = useReducedMotion();

  // Initialise Lenis smooth scroll.
  // Disabled if user prefers reduced motion (native scroll used instead).
  useLenis(!reducedMotion);

  // Apply lenis class to html element for CSS integration
  useEffect(() => {
    if (!reducedMotion) {
      document.documentElement.classList.add('lenis');
    }
    return () => {
      document.documentElement.classList.remove('lenis');
    };
  }, [reducedMotion]);

  return (
    <div className="page">
      {/* Fixed navigation */}
      <Navbar />

      {/* ── Sections ──────────────────────────── */}
      <main id="main-content">

        {/* Milestone 1: Hero */}
        <HeroSection />

        {/* Milestone 2: About Us + Services */}
        <ServicesSection />

        <InfrastructureSection />
        
        <AgricultureSection />

        {/*
          ─ Future Milestones ─
        */}
        <section id="projects"       style={{ minHeight: '50vh', background: 'var(--clr-deep)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-md)' }}>
           <h2 className="t-display-md" style={{ color: 'var(--clr-white)' }}>Projects (Coming Soon)</h2>
        </section>
        <section id="contact"        style={{ minHeight: '50vh', background: 'var(--clr-brand-navy)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-lg)', padding: 'var(--space-xl)' }}>
           <h2 className="t-display-lg" style={{ color: 'var(--clr-cream)' }}>Contact Us</h2>
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-md)' }}>
              <p className="t-body-lg" style={{ color: 'var(--clr-cream)' }}>Call us: <strong>9719073831</strong></p>
              <p className="t-body-lg" style={{ color: 'var(--clr-cream)' }}>Email: <strong>enterprisesananya54@gmail.com</strong></p>
           </div>
           <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
             <a href="tel:9719073831" className="button" style={{ padding: '0.75rem 1.5rem', background: 'var(--clr-cream)', color: 'var(--clr-brand-navy)', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>Call Now</a>
             <a href="mailto:enterprisesananya54@gmail.com" className="button" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--clr-cream)', color: 'var(--clr-cream)', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>Send Email</a>
           </div>
        </section>
      </main>
    </div>
  );
}

export default App;
