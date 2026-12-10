# Ananya Enterprises

A modern, responsive landing page built for **Ananya Enterprises** — a multi-sector company specializing in **Residential Construction**, **Roads & Infrastructure Development**, and **Precision Agricultural Drone Services**.

> **Slogan:** *"Growing Together... Building Better Tomorrow"*  
> **Live Site:** [ananyaenterprises.in](https://ananyaenterprises.in/)

---

## Overview

This client project was designed and built as a fast, accessible, and visually engaging web presence for Ananya Enterprises. It combines smooth scrolling, GSAP-powered entrance and scroll animations, and structured SEO metadata to showcase the company's core service verticals and provide direct contact channels for project and tender inquiries.

### Key Features

- **Hero Showcase (`HeroSection`)**: Animated glowing backdrop, custom SVG drone scene, and staggered GSAP entrance animations.
- **Core Services (`ServicesSection`)**: Highlights the three primary business verticals—Residential Construction, Roads & Infrastructure, and Agricultural Drone Services—alongside key company differentiators.
- **Dedicated Sector Sections**:
  - **Infrastructure (`InfrastructureSection`)**: Road construction, site development, civil engineering, and tender/contract execution.
  - **Agriculture (`AgricultureSection`)**: Precision drone seeding, farm coverage & mapping, and crop support operations.
- **Smooth Scrolling & Accessibility**: Powered by **Lenis** smooth scroll with automatic fallback to native scrolling when `prefers-reduced-motion` is enabled (`useReducedMotion`).
- **SEO & Rich Snippets**: Configured with Open Graph tags, Twitter Cards, `robots.txt`, `sitemap.xml`, and JSON-LD `LocalBusiness` structured data.
- **Direct Contact Section**: Quick-action `tel:` and `mailto:` links for immediate client inquiries.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Animations & Smooth Scroll:** [GSAP](https://gsap.com/) (`ScrollTrigger`), [Lenis](https://lenis.darkroom.engineering/)
- **3D Graphics (Infrastructure / Prototypes):** [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Drei](https://drei.docs.pmnd.rs/)
- **Linting:** [Oxlint](https://oxc.rs/)
- **Hosting:** [Firebase Hosting](https://firebase.google.com/docs/hosting)

---

## Project Structure

```text
├── public/                 # Static assets, favicon, logo, robots.txt, sitemap.xml
├── src/
│   ├── 3d/                 # 3D utilities
│   ├── assets/             # Section background images and media
│   ├── components/
│   │   ├── 3d/             # Hero3DOverlay (React Three Fiber canvas)
│   │   ├── layout/         # Fixed Navbar
│   │   └── ui/             # Reusable Button and Logo components
│   ├── data/
│   │   └── services.ts     # Service offerings & company differentiators
│   ├── hooks/
│   │   ├── useLenis.ts     # Lenis smooth scroll integration
│   │   └── useReducedMotion.ts
│   ├── legacy3d/           # Early 3D scene prototypes (Terrain, Road, House)
│   ├── sections/           # Page sections (Hero, Services, Infrastructure, Agriculture)
│   ├── styles/             # Global styles, CSS variables, and typography
│   ├── App.tsx             # Root application layout
│   └── main.tsx            # Entry point
├── firebase.json           # Firebase Hosting configuration (SPA rewrites)
├── index.html              # HTML shell with SEO & JSON-LD metadata
├── package.json            # Dependencies and scripts
└── vite.config.ts          # Vite configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm**

### Installation

```bash
git clone https://github.com/divyanshtomaar-commits/ananya-enterprises.git
cd ananya-enterprises
npm install
```

### Development

Start the Vite development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Build & Preview

Type-check with TypeScript and build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run Oxlint across the codebase:

```bash
npm run lint
```

---

## Deployment

The project is configured for **Firebase Hosting** (`firebase.json` serves the `dist/` directory with SPA rewrites to `/index.html`).

```bash
npm run build
npx firebase deploy --only hosting
```

---

## License

This is a proprietary client project built for **Ananya Enterprises**.
