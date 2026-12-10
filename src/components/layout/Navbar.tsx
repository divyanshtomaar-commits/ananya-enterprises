/**
 * Navbar — minimal premium navigation
 *
 * Behaviour:
 * - Transparent with subtle blur on hero
 * - Transitions to dark solid background on scroll
 * - Mobile: hamburger menu with slide-down panel
 * - Logo: renders actual logo if available; falls back to brand text
 *
 * TODO: Replace logo import path once logo file is confirmed.
 * TODO: Update nav links once all section IDs are finalised.
 */
import { useState, useEffect, useCallback } from 'react';
import { Button } from '../ui/Button';
import './Navbar.css';

import { Logo } from '../ui/Logo';

const NAV_LINKS = [
  { label: 'Services',        href: '#services'        },
  { label: 'Construction',    href: '#construction'    },
  { label: 'Infrastructure',  href: '#infrastructure'  },
  { label: 'Drone Services',  href: '#drone'           },
  { label: 'Projects',        href: '#projects'        },
  { label: 'Contact',         href: '#contact'         },
] as const;

export function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [menuOpen,      setMenuOpen]      = useState(false);

  // Track scroll for navbar background transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);
  const closeMenu  = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={['navbar', scrolled ? 'navbar--scrolled' : ''].filter(Boolean).join(' ')}
      role="banner"
    >
      <div className="navbar__inner">

        {/* ── Logo ─────────────────────────────── */}
        <a href="/" className="navbar__logo" aria-label="Ananya Enterprises — Home">
          <Logo />
        </a>

        {/* ── Desktop Navigation ───────────────── */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__link t-nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Desktop CTA ──────────────────────── */}
        <div className="navbar__actions">
          <Button variant="primary" size="sm" as="a" href="#contact">
            Discuss a Project
          </Button>
        </div>

        {/* ── Hamburger (mobile) ───────────────── */}
        <button
          className={['navbar__hamburger', menuOpen ? 'is-open' : ''].filter(Boolean).join(' ')}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__hamburger-bar" />
          <span className="navbar__hamburger-bar" />
          <span className="navbar__hamburger-bar" />
        </button>
      </div>

      {/* ── Mobile Menu ──────────────────────────── */}
      <div
        id="mobile-menu"
        className={['navbar__mobile', menuOpen ? 'is-open' : ''].filter(Boolean).join(' ')}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar__mobile-links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__mobile-link" onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar__mobile-cta">
          <Button variant="primary" size="md" as="a" href="#contact" onClick={closeMenu}>
            Discuss a Project
          </Button>
        </div>
      </div>
    </header>
  );
}
