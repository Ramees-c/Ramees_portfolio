import serviceFrontend from '../assets/images/service-frontend.jpg';
import serviceBackend from '../assets/images/service-backend.jpg';
import serviceUiux from '../assets/images/service-uiux.jpg';
import serviceFullstackAi from '../assets/images/service-fullstack-ai.jpg';

export const servicesData = [
  {
    id: '001',
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Building fast, responsive, and modular web applications with modern React ecosystems and clean state architecture.',
    tags: [
      'React.js & Next.js',
      'JavaScript (ES6+) & TypeScript',
      'Tailwind CSS & MUI',
      'React Hooks & Context API',
      'Code Splitting & Lazy Loading',
    ],
    image: serviceFrontend,
    alt: 'Frontend React and Next.js development workspace',
  },
  {
    id: '002',
    title: 'BACKEND & API SYSTEMS',
    description:
      'Developing secure, database-driven backends, custom admin panels, and RESTful APIs built for scale.',
    tags: [
      'Python & Django / DRF',
      'PHP & Laravel',
      'MySQL & PostgreSQL',
      'JWT Auth & CRUD',
      'Payment Gateway Integration',
    ],
    image: serviceBackend,
    alt: 'Backend API architecture and database engineering',
  },
  {
    id: '003',
    title: 'UI/UX & DESIGN-TO-CODE',
    description:
      'Converting Figma prototypes into pixel-accurate, accessible interfaces with smooth motion and visual consistency.',
    tags: [
      'Figma-to-React Conversion',
      'Wireframing & UI Principles',
      'Responsive Web Design',
      'CSS & Framer Motion',
      'WCAG Accessibility',
    ],
    image: serviceUiux,
    alt: 'UI/UX design-to-code and visual system implementation',
  },
  {
    id: '004',
    title: 'FULL STACK & AI WORKFLOWS',
    description:
      'Delivering end-to-end client solutions with SEO optimization, Git workflows, and AI-assisted engineering.',
    tags: [
      'Custom Admin Panels',
      'REST & Third-Party APIs',
      'Git & GitHub',
      'Basic SEO & Performance',
      'AI-Assisted Development',
    ],
    image: serviceFullstackAi,
    alt: 'Full stack engineering, Git workflows, and AI-assisted development',
  },
];
