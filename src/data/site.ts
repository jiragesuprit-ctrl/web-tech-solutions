export const WHATSAPP_LINK = (phone: string, message: string) =>
  `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;

export const FOUNDERS = [
  {
    name: 'Suprit Jirage',
    role: 'Founder | Web Designer & Developer',
    phone: '9270024547',
    initials: 'SJ',
    accent: 'from-sky-400 to-blue-600',
  },
  {
    name: 'Raj Pawar',
    role: 'Co-Founder | Creative Web Designer',
    phone: '8329804403',
    initials: 'RP',
    accent: 'from-violet-400 to-purple-600',
  },
  {
    name: 'Gurudas Lohar',
    role: 'Co-Founder | Digital Solutions & Design',
    phone: '8600256378',
    initials: 'GL',
    accent: 'from-cyan-400 to-sky-600',
  },
] as const;

export interface Service {
  title: string;
  description: string;
  items: readonly string[];
}

export const SERVICES: Service[] = [
  {
    title: 'Website Design & Development',
    description: 'Fast, modern, mobile-friendly websites built to convert visitors into customers.',
    items: ['Business Websites', 'Hotel & Restaurant Websites', 'E-commerce Websites', 'Portfolio Websites', 'Custom Landing Pages'],
  },
  {
    title: 'Digital Wedding Invitations',
    description: 'Beautiful animated invitations your guests can open and RSVP from anywhere.',
    items: ['Wedding Invitation Websites', 'Digital Wedding Invitations', 'Personalized Invitation Designs', 'WhatsApp Shareable Invitations'],
  },
  {
    title: 'Creative Digital Solutions',
    description: 'Custom digital experiences and branding that make your idea stand out.',
    items: ['Digital Event Invitations', 'Digital Posts & Event Designs', 'Social Media Creative Posts', 'Festival & Promotional Designs'],
  },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Understand Your Requirements', description: 'We listen first. A short conversation to understand your goals, audience and budget.' },
  { step: '02', title: 'Plan & Design', description: 'We shape the structure and craft a visual design you approve before any code is written.' },
  { step: '03', title: 'Development', description: 'We build your website or invitation with modern, fast and reliable technology.' },
  { step: '04', title: 'Review & Revisions', description: 'You review, we refine. Unlimited attention until every detail feels right.' },
  { step: '05', title: 'Final Delivery', description: 'We launch, hand over everything, and stay available for support after delivery.' },
] as const;

export const WHY_US = [
  { title: 'Modern & Creative Designs', description: 'Fresh, contemporary designs that make your brand look premium.' },
  { title: 'Mobile-Friendly Websites', description: 'Every site we build looks and works beautifully on phones.' },
  { title: 'Affordable Solutions', description: 'Honest, fair pricing without compromising on quality.' },
  { title: 'Personalized Client Support', description: 'You talk directly to the people building your project.' },
  { title: 'Passionate Engineering Team', description: 'We bring energy, curiosity and the latest web technology.' },
  { title: 'Creative Digital Experiences', description: 'From weddings to business branding, we make it memorable.' },
] as const;

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Business Websites',
  'Hotel Websites',
  'Wedding Invitations',
  'Creative Digital Projects',
] as const;

export const PORTFOLIO_PROJECTS = [
  { title: 'Sahyadri Interiors', category: 'Business Websites', demo: 'https://picsum.photos/seed/wts-biz1/800/600' },
  { title: 'Hotel Amber Valley', category: 'Hotel Websites', demo: 'https://picsum.photos/seed/wts-hotel1/800/600' },
  { title: 'Aarav & Sanika — Wedding', category: 'Wedding Invitations', demo: 'https://picsum.photos/seed/wts-wed1/800/600' },
  { title: 'Food Festival microsite', category: 'Creative Digital Projects', demo: 'https://picsum.photos/seed/wts-cre1/800/600' },
  { title: 'Agro Tourism Website', category: 'Business Websites', demo: 'https://picsum.photos/seed/wts-biz2/800/600' },
  { title: 'Café Website', category: 'Hotel Websites', demo: 'https://picsum.photos/seed/wts-hotel2/800/600' },
  { title: 'Digital Wedding Card', category: 'Wedding Invitations', demo: 'https://picsum.photos/seed/wts-wed2/800/600' },
  { title: 'Brand Identity Kit', category: 'Creative Digital Projects', demo: 'https://picsum.photos/seed/wts-cre2/800/600' },
] as const;
