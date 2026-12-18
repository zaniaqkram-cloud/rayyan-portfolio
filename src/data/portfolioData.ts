export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Motion' | 'Architecture' | 'Editorial' | 'Identity';
  year: string;
  client: string;
  role: string;
  spanClass: string;
  aspectClass: string;
  image: string;
  summary: string;
  challenge: string;
  outcome: string;
  deliverables: string[];
  metrics: string;
}

export interface JournalEntry {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  motif: 'monolith' | 'grid' | 'aperture' | 'wave';
  paragraphs: string[];
}

export interface ExplorationItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  rotation: number;
  column: 'left' | 'right';
  image?: string;
  svgMotif?: 'orbital' | 'monolith-grid' | 'isometric-frame' | 'chromatic-arc';
  caption: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export const HERO_HLS_URL =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

export const ROLES = ['Creative', 'Fullstack', 'Founder', 'Scholar'] as const;

export const LOADING_WORDS = ['Design', 'Create', 'Inspire'] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'automotive-motion',
    slug: 'automotive-motion',
    title: 'Automotive Motion',
    category: 'Motion',
    year: '2026',
    client: 'Veloce Performance Lab',
    role: 'Creative Direction & WebGL Systems',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    image: '/src/assets/images/work_automotive_motion_1797570057342.jpg',
    summary:
      'An interactive kinetic telemetry showcase translating real-time powertrain acoustics and aerodynamic flow into tactile digital motion.',
    challenge:
      'Traditional automotive configurators flatten physical speed and acoustic resonance into sterile spec sheets. The goal was to craft a visceral digital experience that feels machined.',
    outcome:
      'Engineered a GPU-accelerated viewport with synchronized frame pacing and micro-haptic scroll choreography, increasing average visitor session depth by 3.4×.',
    deliverables: ['Motion System', 'Interactive WebGL', 'Sound-Reactive UI', 'Art Direction'],
    metrics: '3.4× Session Depth · 60fps Frame Budget',
  },
  {
    id: 'urban-architecture',
    slug: 'urban-architecture',
    title: 'Urban Architecture',
    category: 'Architecture',
    year: '2025',
    client: 'Dearborn Civic Archive',
    role: 'Lead Product Designer & Engineer',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
    image: '/src/assets/images/work_urban_architecture_1797570058551.jpg',
    summary:
      'A spatial archival monograph documenting Chicago mid-century steel and brutalist civic structures with precision elevation plates.',
    challenge:
      'Organizing over 4,000 architectural blueprints, silver-gelatin prints, and structural essays without overwhelming researchers or casual visitors.',
    outcome:
      'Designed an editorial grid anchored by proportional scale comparisons, instant facet filtering, and sub-100ms image plate inspection.',
    deliverables: ['Editorial Platform', 'Archive Search Engine', 'Typography System'],
    metrics: '4,200+ Archival Plates · 98 Lighthouse Score',
  },
  {
    id: 'human-perspective',
    slug: 'human-perspective',
    title: 'Human Perspective',
    category: 'Editorial',
    year: '2025',
    client: 'Monograph Press',
    role: 'Interactive Art Direction',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
    image: '/src/assets/images/work_human_perspective_1797570059977.jpg',
    summary:
      'A long-form documentary portrait series pairing intimate studio interviews with synchronized typographic cadence.',
    challenge:
      'Balancing unhurried editorial reading comfort on screen with cinematic portrait photography across desktop and mobile viewports.',
    outcome:
      'Built an adaptive reading canvas with quiet contrast calibration, pull-quote rhythm, and zero-distraction image plates.',
    deliverables: ['Editorial Layout', 'Storytelling Engine', 'Curated Photography'],
    metrics: '18 Documentary Features · 84% Completion Rate',
  },
  {
    id: 'brand-identity',
    slug: 'brand-identity',
    title: 'Brand Identity',
    category: 'Identity',
    year: '2026',
    client: 'Axiom Atelier',
    role: 'Brand Architecture & Design Systems',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    image: '/src/assets/images/work_brand_identity_1797570061136.jpg',
    summary:
      'Tactile brand identity, bespoke serif-sans typographic pairing, and component design system for a contemporary industrial studio.',
    challenge:
      'Unifying physical print collateral—debossed stationery and machined aluminum specimens—with a cohesive React and Figma token architecture.',
    outcome:
      'Delivered an end-to-end identity manual and production UI library adopted across 12 global studio touchpoints.',
    deliverables: ['Identity System', 'Print & Packaging', 'Design Tokens', 'Component Library'],
    metrics: '12 Global Touchpoints · 100% Token Parity',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'nuance-in-interaction',
    slug: 'nuance-in-interaction',
    title: 'The Quiet Nuance Between Frames',
    category: 'Interaction Design',
    readTime: '4 min read',
    date: 'Nov 2026',
    motif: 'wave',
    excerpt:
      'Why sub-200ms easing curves and disciplined restraint separate enduring software from noisy spectacle.',
    paragraphs: [
      'Most digital interfaces fail not because they lack capability, but because every element competes for immediate attention. When everything pulses, slides, and announces itself at maximum volume, nothing feels intentional.',
      'True interaction craft lives in the micro-pauses: the 150ms deceleration of a border reveal, the crisp alignment of tabular numerals, and the silence between sections where typography can breathe.',
      'Across twenty years of building systems in Chicago and beyond, the most resilient interfaces have been the ones that respect the reader’s cognitive bandwidth while rewarding close inspection.',
    ],
  },
  {
    id: 'chicago-steel-typography',
    slug: 'chicago-steel-typography',
    title: 'Structural Honesty in Digital Grids',
    category: 'Architecture & Type',
    readTime: '6 min read',
    date: 'Oct 2026',
    motif: 'grid',
    excerpt:
      'Lessons borrowed from Miesian steel frames when composing modern asymmetrical Bento layouts.',
    paragraphs: [
      'Walking past Chicago’s structural landmarks reminds you that elegance is rarely applied ornament—it is exposed proportion. The load-bearing columns dictate the rhythm of the glass, not the reverse.',
      'When translating editorial grids to responsive viewports, alternating wide narrative spans with vertical architectural moments creates natural pacing without relying on decorative cards inside cards.',
      'Treat whitespace as structural mortar rather than empty background, and the hierarchy solves itself.',
    ],
  },
  {
    id: 'bridging-research-and-code',
    slug: 'bridging-research-and-code',
    title: 'From Academic Inquiry to Production Code',
    category: 'Systems Engineering',
    readTime: '5 min read',
    date: 'Sep 2026',
    motif: 'aperture',
    excerpt:
      'How formal systems thinking informs resilient frontend architecture and creative tooling.',
    paragraphs: [
      'Academic research trains you to isolate invariants before writing a single line of implementation. In frontend engineering, that same discipline prevents state drift and fragile animation timelines.',
      'By separating pure state calculations from DOM rendering and ScrollTrigger choreography, interactive sites remain predictable under resize events, reduced-motion preferences, and slow networks.',
      'Craft is not opposed to engineering rigor—craft is what engineering rigor looks like when aimed at human perception.',
    ],
  },
  {
    id: 'monochrome-light-study',
    slug: 'monochrome-light-study',
    title: 'Designing with Restraint in Dark Surfaces',
    category: 'Visual Craft',
    readTime: '3 min read',
    date: 'Aug 2026',
    motif: 'monolith',
    excerpt:
      'Calibrating surface elevation, hairline strokes, and cool steel-blue accents on near-black canvases.',
    paragraphs: [
      'Pure black and pure white side by side create halation that fatigues the eye. Dropping the canvas to 4% luminance and lifting primary copy slightly off pure white immediately softens contrast into an editorial register.',
      'A single cool accent gradient—used sparingly on focus rings, progress indicators, and active borders—guides the eye far more effectively than multi-color palettes.',
    ],
  },
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'exp-1',
    title: 'Refraction Study 01',
    medium: 'Optical Glass & Titanium',
    year: '2026',
    rotation: -3,
    column: 'left',
    image: '/src/assets/images/exploration_kinetic_glass_1797570060750.jpg',
    caption: 'Physical light refraction study exploring smoked borosilicate prisms and brushed titanium ribbons.',
  },
  {
    id: 'exp-2',
    title: 'Harmonic Orbital',
    medium: 'Generative Vector System',
    year: '2026',
    rotation: 2.5,
    column: 'right',
    svgMotif: 'orbital',
    caption: 'Parametric concentric phase arcs calibrated to golden-ratio harmonic intervals.',
  },
  {
    id: 'exp-3',
    title: 'Concrete Shaft 04',
    medium: 'Architectural Daylight',
    year: '2025',
    rotation: 2,
    column: 'left',
    image: '/src/assets/images/exploration_brutalist_light_1797570058448.jpg',
    caption: 'Natural zenithal light falling across raw plaster and blackened steel inside a quiet gallery volume.',
  },
  {
    id: 'exp-4',
    title: 'Modular Elevation',
    medium: 'Typographic Grid Specimen',
    year: '2025',
    rotation: -2.5,
    column: 'right',
    svgMotif: 'monolith-grid',
    caption: 'Swiss-inspired structural grid study balancing micro-intervals and weighted vertical columns.',
  },
  {
    id: 'exp-5',
    title: 'Isometric Tension',
    medium: 'Spatial Geometry Study',
    year: '2025',
    rotation: -2,
    column: 'left',
    svgMotif: 'isometric-frame',
    caption: 'Axonometric steel frame projection testing visual equilibrium in three-point space.',
  },
  {
    id: 'exp-6',
    title: 'Chromatic Horizon',
    medium: 'Gradient Field Study',
    year: '2026',
    rotation: 3,
    column: 'right',
    svgMotif: 'chromatic-arc',
    caption: 'Atmospheric steel-blue luminance gradient mapped across radial aperture contours.',
  },
];

export const STATS: StatItem[] = [
  {
    value: '20+',
    label: 'Years Experience',
    detail: 'Bridging brand direction, interactive systems, and fullstack architecture.',
  },
  {
    value: '95+',
    label: 'Projects Done',
    detail: 'Shipped digital products, editorial monographs, and design systems worldwide.',
  },
  {
    value: '200%',
    label: 'Satisfied Clients',
    detail: 'Measured through multi-year partnerships and repeat studio commissions.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'GitHub', href: 'https://github.com' },
] as const;
