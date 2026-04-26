export interface ProjectData {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  techStack: string[];
  stats: { label: string; value: string }[];
}

export const projectsData: ProjectData[] = [
  {
    slug: 'crown-courier',
    title: 'CrownCourier',
    category: 'Courier & Logistics Website',
    image: '/Assets/Projects/crown.png',
    description: 'A comprehensive courier management ecosystem designed for global reach and local precision. CrownCourier streamlines the entire logistics lifecycle from initial booking to final delivery.',
    challenge: 'Managing real-time status updates across multiple transit points while maintaining data security and providing a frictionless customer experience.',
    solution: 'Implemented a robust Firebase-powered tracking infrastructure with Netlify environment variables to secure sensitive API endpoints. Built a dedicated Admin portal for status management (In Transit, Arrived, Delivered).',
    features: [
      'Live Shipment Tracking with real-time Firebase updates',
      'Secure Staff Login for status management',
      'Dynamic Status Workflows (In Transit, Arrived, Delivered)',
      'Global-Reach Infrastructure with local expertise focus',
      'Netlify ENV secured architecture'
    ],
    techStack: ['React', 'Firebase', 'Netlify', 'Tailwind-inspired logic', 'REST APIs'],
    stats: [
      { label: 'Real-time Updates', value: '100%' },
      { label: 'Deployment', value: 'Netlify' },
      { label: 'Security', value: 'Enterprise' }
    ]
  },
  {
    slug: 'pqrg-menu-maker',
    title: 'Digital QR For Restrodent Menu',
    category: 'Restaurant / Digital Solution',
    image: '/Assets/Projects/cafe.png',
    description: 'A flagship Digital Menu Maker platform that empowers restaurants to join the digital revolution through premium templates and easy customization.',
    challenge: 'Developing a scalable multi-tenant platform where hundreds of restaurants can simultaneously manage dynamic menus and branding.',
    solution: 'Engineered a logic-heavy template engine that allows restaurants to pick and customize premium layouts. Integrated a one-click QR generation system that is print-ready for immediate deployment.',
    features: [
      'Dynamic Premium Template Engine',
      'Instant One-Click QR Generation',
      'Real-time branding and menu synchronization',
      'Print-ready QR Menu exports',
      'Multi-tenant restaurant management dashboard'
    ],
    techStack: ['Next.js', 'React', 'Firebase', 'Vector Graphics Logic', 'SaaS Architecture'],
    stats: [
      { label: 'Template Quality', value: 'Premium' },
      { label: 'Generation Speed', value: '< 1s' },
      { label: 'Customization', value: 'Infinite' }
    ]
  }
];
