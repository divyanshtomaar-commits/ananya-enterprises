/**
 * ServicesSection — About Us + Detailed Service Cards with 3D hover effects
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { SERVICES, DIFFERENTIATORS } from '../data/services';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.services__header > *',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.services__header', start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );
      // Cards stagger
      gsap.fromTo('.service-card',
        { y: 60, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.services__cards', start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );
      // Differentiators
      gsap.fromTo('.differentiator-item',
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.services__differentiators', start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      {/* About Us Header */}
      <div className="services__header container">
        <p className="services__eyebrow">Who We Are</p>
        <h2 className="services__headline">
          About <em className="services__headline-em">Ananya Enterprises</em>
        </h2>
        <p className="services__intro">
          Founded with a vision to modernise infrastructure and farming across India, 
          Ananya Enterprises is a multi-sector company delivering excellence in 
          construction, road development, and agricultural technology. We combine 
          traditional craftsmanship with modern tools — from heavy civil works to 
          precision drone operations — to create lasting value for our clients.
        </p>
      </div>

      {/* Swipe hint on mobile */}
      <div className="services__swipe-hint container" aria-hidden="true">
        <span>&#8592; Swipe to explore services &#8594;</span>
      </div>

      {/* Service Cards — 3D hover */}
      <div className="services__cards container">
        {SERVICES.map((service, i) => (
          <div key={service.id} className={`service-card service-card--${service.category}`}>
            <div className="service-card__inner">
              <div className="service-card__icon-wrap">
                <span className="service-card__icon">{service.icon}</span>
              </div>
              <div className="service-card__badge">0{i + 1}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <ul className="service-card__features">
                {service.features.map(f => (
                  <li key={f}>
                    <span className="service-card__check">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="sm" as="a" href="#contact" style={{ marginTop: 'auto' }}>
                {service.ctaLabel ?? 'Get in Touch'}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* What We Do — Differentiators */}
      <div className="services__differentiators container">
        <p className="services__eyebrow">What Sets Us Apart</p>
        <h2 className="services__sub-headline">Our Work <em className="services__headline-em">Ethics & Values</em></h2>
        <div className="differentiator-grid">
          {DIFFERENTIATORS.map((d, i) => (
            <div key={d.id} className="differentiator-item">
              <div className="differentiator-item__number">0{i + 1}</div>
              <h4 className="differentiator-item__title">{d.title}</h4>
              <p className="differentiator-item__body">{d.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What We Can Do — CTA strip */}
      <div className="services__cta-strip">
        <div className="container">
          <h3 className="services__cta-headline">Ready to Build Something Great?</h3>
          <p className="services__cta-body">
            Whether you need residential construction, highway infrastructure, 
            or agricultural drone coverage — we have the capability and commitment to deliver.
          </p>
          <Button variant="primary" size="lg" as="a" href="#contact">
            Discuss Your Project →
          </Button>
        </div>
      </div>
    </section>
  );
}
