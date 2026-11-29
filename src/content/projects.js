// Homepage order. The first one is the pinned (featured) case study.
// Thumbnails for coco / dynatax / healthcare are the old portfolio covers, kept until the new ones are made.
export const projects = [
  {
    slug: 'healthcare',
    meta: '2025 to 2026 · Health-tech',
    market: 'Shipped MVP',
    title: 'Clinical paperwork, but kinder',
    desc: 'A patient access and support platform for a pharma program: login and ID check through to application status and proof of treatment.',
    tags: ['Healthcare', 'Web app', 'Admin portals'],
    status: 'Shipped',
    image: '/assets/img/thumbs/medscore.jpg',
    fit: 'contain', // 16:9 art in a 16:10 frame: show it whole, anchored to the bottom
    bg: '#1734ce',
    alt: 'Healthcare app screens: login, identity check, patient info and status',
  },
  {
    slug: 'coco',
    meta: 'Aug 2026 · Coco AI',
    market: 'Australia',
    title: 'Teaching AI agents some manners',
    desc: 'Website and governance dashboard for a startup that controls what AI agents are allowed to do.',
    tags: ['Dashboard', 'Design system'],
    status: 'MVP live',
    image: '/assets/img/thumbs/coco.jpg',
    fit: 'contain', // 16:9 art in a 16:10 frame: show it whole, anchored to the bottom
    bg: '#fefaee',
    alt: 'Coco AI dashboard on a laptop',
  },
  {
    slug: 'dynatax',
    meta: 'Jul 2026 · DynaTax',
    market: 'United States',
    title: 'Making tax settings a little less scary',
    desc: 'Settings, business management and billing for an AI bookkeeping and tax workspace.',
    tags: ['SaaS', 'Information architecture'],
    image: '/assets/img/thumbs/dynatax.jpg',
    fit: 'contain', // 16:9 art in a 16:10 frame: show it whole, anchored to the bottom
    bg: '#00373e',
    alt: 'DynaTax platform case study cover',
  },
  {
    slug: 'zalo',
    meta: 'Jan 2025 · Concept study',
    market: 'Vietnam',
    title: 'What if Zalo was our neighborhood market?',
    desc: 'From user interviews to a working prototype.',
    tags: ['UX research', 'Prototype'],
    video: '/assets/video/zalo-thumb.mp4',
    image: '/assets/img/thumbs/zalo-poster.jpg',
    alt: 'Zalo marketplace prototype: group chat listings, quick actions and order tracking',
  },
  {
    slug: 'pocketplus',
    meta: 'Dec 2024 · Pocketplus+',
    market: 'Vietnam',
    title: 'A wallet that gets Viet Gen Z',
    desc: 'A smart wallet app designed during a UI bootcamp.',
    tags: ['Mobile', 'UI design'],
    video: '/assets/video/pocketplus-thumb.mp4',
    image: '/assets/img/thumbs/pocketplus-poster.jpg',
    alt: 'PockPlus+ wallet app: stacked bank cards, ID and tickets',
  },
];

export const caseOrder = projects.map((p) => p.slug);
