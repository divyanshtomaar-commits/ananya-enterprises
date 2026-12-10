/* ============================================================
   ANANYA ENTERPRISES — SERVICE DATA
   
   TODO: Review and confirm all service descriptions with client.
   TODO: Add actual project counts, years of experience, etc. once confirmed.
   ============================================================ */

export interface Service {
  id: string;
  category: 'construction' | 'infrastructure' | 'agriculture';
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  icon: string;        // emoji icon — replace with SVG icon later
  ctaLabel?: string;
  ctaHref?: string;
}

export const SERVICES: Service[] = [
  {
    id: 'residential-construction',
    category: 'construction',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    description:
      'End-to-end construction of modern homes and residential properties. ' +
      'We work with both conventional and contemporary building materials and methods, ' +
      'ensuring quality, durability and design integrity from foundation to finish.',
    features: [
      'Bungalow & villa construction',
      'Modern residential housing',
      'Foundation to finishing works',
      'Conventional & modern materials',
      'Project coordination & execution',
    ],
    icon: '🏛️',
    ctaLabel: 'Discuss a Project',
  },
  {
    id: 'road-infrastructure',
    category: 'infrastructure',
    title: 'Roads & Infrastructure',
    shortTitle: 'Infrastructure',
    description:
      'Road construction, site development and infrastructure project execution. ' +
      'We manage complete project delivery from planning and tendering through ' +
      'to construction and handover for private and public infrastructure.',
    features: [
      'Road construction & development',
      'Infrastructure project management',
      'Tender & contract work',
      'Site preparation & development',
      'Civil engineering works',
    ],
    icon: '🛣️',
    ctaLabel: 'Tender Enquiry',
  },
  {
    id: 'agricultural-drone',
    category: 'agriculture',
    title: 'Agricultural Drone Services',
    shortTitle: 'Drone Services',
    description:
      'Precision agricultural drone operations for modern farming. ' +
      'We provide drone-based seeding, crop monitoring and farm management support, ' +
      'bringing technology-enabled efficiency to agricultural land.',
    features: [
      'Precision drone seeding',
      'Farm coverage & mapping',
      'Crop support operations',
      'Agricultural technology services',
      'Farm management support',
    ],
    icon: '🚁',
    ctaLabel: 'Enquire About Services',
  },
];

/* ── Company Values / Differentiators ─────────────────────────────
   TODO: Confirm real differentiators with client. 
   The following are placeholder frameworks only.
   ────────────────────────────────────────────────────────────────── */

export interface Differentiator {
  id: string;
  title: string;
  body: string;
}

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'multi-sector',
    title: 'Multi-Sector Capability',
    body:
      'Operating across construction, road infrastructure and agricultural technology ' +
      'means Ananya Enterprises brings coordinated expertise wherever it is needed.',
  },
  {
    id: 'technical-capability',
    title: 'Technical Precision',
    body:
      'From structural construction to precision drone operations, every project is ' +
      'approached with methodical planning and technical rigour.',
  },
  {
    id: 'execution',
    title: 'Project Execution',
    body:
      'End-to-end project delivery — from initial assessment through construction ' +
      'and completion — with consistent attention to timelines and quality.',
  },
  {
    id: 'modern-methods',
    title: 'Modern Methods',
    body:
      'Integrating contemporary construction methods and agricultural technology ' +
      'to deliver efficient, durable outcomes.',
  },
];
