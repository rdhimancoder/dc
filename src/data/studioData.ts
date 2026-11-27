export interface TrustedClient {
  name: string;
  category: string;
  url: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'palette' | 'smartphone' | 'search' | 'shield' | 'building';
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  client: string;
  url: string;
  isNew?: boolean;
}

export interface BenefitMetric {
  label: string;
  value: string;
  tone?: 'default' | 'success' | 'accent';
}

export interface BenefitPoint {
  title: string;
  description: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface PricingPlan {
  id: 'starter' | 'professional' | 'enterprise';
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  popular?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CYCLING_PHRASES: string[] = [
  'Load Instantly',
  'Drive More Sales',
  'Rank on Google',
  'Scale Effortlessly',
  'Convert Visitors',
  'Outperform Rivals',
];

export const HERO_STATS = [
  { label: 'Projects Delivered', value: '70+' },
  { label: 'Client Satisfaction', value: '99%' },
  { label: 'Cities Served', value: '15+' },
  { label: 'Years Experience', value: '4+' },
];

export const TRUSTED_CLIENTS: TrustedClient[] = [
  {
    name: 'Sakshit Electronics & Library',
    category: 'Electronics Showroom & Library',
    url: 'https://www.sakshitelectronics.com',
  },
  {
    name: 'Bright Eyes Welfare Education Society',
    category: 'Educational Society',
    url: 'https://www.bewes.org.in',
  },
  {
    name: 'Rural Urban Skill Development Institute',
    category: 'Skill Development Institute',
    url: 'https://www.dkcsm.org.in',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fast-websites',
    title: 'Lightning Fast Websites',
    description:
      'Pages load in under a second using clean code and fast delivery networks.',
    iconName: 'zap',
  },
  {
    id: 'ui-ux-design',
    title: 'Stunning UI/UX Design',
    description:
      'Clean, easy-to-use designs that keep visitors interested and turn them into customers.',
    iconName: 'palette',
  },
  {
    id: 'mobile-first',
    title: 'Mobile-First Responsive',
    description:
      "Smooth on every screen, designed with mobile users as a top priority.",
    iconName: 'smartphone',
  },
  {
    id: 'seo-optimized',
    title: 'SEO Optimized',
    description:
      'Made with SEO basics built in to help your site appear on Google and draw search traffic.',
    iconName: 'search',
  },
  {
    id: 'secure-reliable',
    title: 'Secure & Reliable',
    description:
      'Secure connections with SSL, regular safety checks, and steady uptime for peace of mind.',
    iconName: 'shield',
  },
  {
    id: 'erp-systems',
    title: 'ERP & Management Systems',
    description:
      'Custom ERP tools, stock tracking, billing software, and systems to run schools or institutes smoothly.',
    iconName: 'building',
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We study how your business works, how customers find you, and what tools you need.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Simple screen layouts, consistent UI design, and preview sign-off before coding.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Clean end-to-end development with live ERP modules, speed fixes, and bug testing.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'Clean deployment with zero downtime, team handover, analytics setup, and continued support.',
  },
];

// Exact required order: Brotherss Travels first with ★ New badge
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'brotherss-travels',
    title: 'Brotherss Travels',
    tag: 'Travel & Transit Platform',
    description:
      'Pan-India state tour and mountain cab platform with route packages, instant fare estimates, and quick booking inquiries.',
    client: 'Client: Mr. Sumit Ahlawat',
    url: 'https://brothersstravels.com/',
    isNew: true,
  },
  {
    id: 'dkcsm-erp',
    title: 'Rural Urban Skill Development Institute',
    tag: 'Institute Management ERP',
    description:
      'All-in-one institute management system covering admissions, attendance, fees, class schedules, certificates, and clear reports.',
    client: 'Client: Mr. Devender Kaushik',
    url: 'https://www.dkcsm.org.in',
  },
  {
    id: 'bewes',
    title: 'Bright Eyes Welfare Education Society',
    tag: 'Education Society Website',
    description:
      'Clean website for an education society showing programs, admissions, events, and impact while linking communities to learning.',
    client: 'Client: Mr. Anil Kumar',
    url: 'https://www.bewes.org.in',
  },
  {
    id: 'sakshit-electronics',
    title: 'Sakshit Electronics & Library',
    tag: 'Stock Management & Billing',
    description:
      'Web app for electronics stock tracking, automated billing, and library management to simplify daily tasks and inventory.',
    client: 'Client: Mr. Dixit Sharma',
    url: 'https://www.sakshitelectronics.com',
  },
  {
    id: 'rgcsm',
    title: 'Rajiv Gandhi Computer Shaksarta Mission',
    tag: "Institute's Landing Page Demo",
    description:
      'Clean front-end redesign for the Rajiv Gandhi Computer Saksharta Mission focused on easy course discovery, student portals, and mobile usability.',
    client: 'Client: Dr. K. P. Singh',
    url: 'https://rdhimancoder.github.io/rgcsm/',
  },
  {
    id: 'macs-academy',
    title: 'MACS Academy',
    tag: 'Academy Website',
    description:
      'Clean web front-end for MACS Academy focused on easy course browsing, mobile usability, and quick student inquiries.',
    client: 'Client: Mr. Rajesh Kangra',
    url: 'https://rdhimancoder.github.io/macs/',
  },
];

export const BENEFIT_METRICS: BenefitMetric[] = [
  { label: 'Page Speed Score', value: '98/100', tone: 'default' },
  { label: 'SEO Score', value: '95/100', tone: 'default' },
  { label: 'Uptime', value: '99.9%', tone: 'success' },
  { label: 'Conversion Rate', value: '+180%', tone: 'accent' },
];

export const BENEFIT_POINTS: BenefitPoint[] = [
  {
    title: 'India-Wide Expertise',
    description:
      'Built for Indian payment gateways, patchy mobile networks, and multi-city operations.',
  },
  {
    title: 'Dedicated Project Manager',
    description:
      'Work directly with no agency middlemen—weekly updates, clear milestones, and fast turnaround.',
  },
  {
    title: 'Post-Launch Support',
    description:
      'Includes 360 days of free support, timely security updates, ERP dashboard training for staff, and priority help after launch.',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Clear milestone rates with zero hidden costs—complete ownership of your code, domain, and data from day one.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'SA',
    name: 'Sumit Ahlawat',
    role: 'Owner, Brotherss Travels',
    quote:
      'Dhiman Codes built our booking platform and admin dashboard with clear fare estimates and instant booking alerts—making trip inquiries and fleet updates effortless.',
  },
  {
    initials: 'DS',
    name: 'Dixit Sharma',
    role: 'Owner, Sakshit Electronics & Library',
    quote:
      'Dhiman Codes streamlined our electronics showroom and library with custom stock tracking and fast billing—cutting hours of daily checks down to minutes.',
  },
  {
    initials: 'AK',
    name: 'Anil Kumar',
    role: 'Owner, Bright Eyes Welfare Education Society',
    quote:
      'Our education society needed a trustworthy, fast, accessible site to reach students and donors—Dhiman Codes delivered early with sharp attention to detail.',
  },
  {
    initials: 'DK',
    name: 'Devender Kaushik',
    role: 'Owner, Rural Urban Skill Development Institute',
    quote:
      'With this institute ERP, admissions, attendance, fees, and certificates run seamlessly while staff see every batch clearly.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹10K',
    cadence: 'one-time',
    summary: 'Ideal for startups, local businesses, and rapid digital launches.',
    features: [
      'Up to 5 custom responsive pages',
      'Mobile-first UI & fast load speed',
      'On-page SEO & WhatsApp integration',
      'SSL setup & 360-day launch support',
    ],
    ctaLabel: 'Choose Starter →',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '₹55K',
    cadence: 'one-time',
    summary: 'Full-stack web platforms, booking engines, and custom CMS workflows.',
    features: [
      'Custom Branded UI + Fluid animations',
      'Admin dashboard & dynamic database',
      'Payment gateway & booking workflows',
      '98+ PageSpeed & 720-day priority support',
    ],
    ctaLabel: 'Start Professional →',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '₹1L+',
    cadence: 'custom',
    summary: 'End-to-end ERP, multi-branch billing, and institutional management suites.',
    features: [
      'Custom ERP & inventory',
      'Role-based access',
      'Dedicated project manager & SLA',
      'Staff onboarding & annual maintenance',
    ],
    ctaLabel: 'Request Custom Quote →',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How long does it take to build a website or ERP system?',
    answer:
      'Starter sites launch in 1–2 weeks, pro platforms in 3–4 weeks, and custom ERPs in 4–8 weeks with weekly staging demos.',
  },
  {
    question: 'Do you work with businesses across PAN India?',
    answer:
      'Yes—we serve 15+ Indian cities remotely with regular video check-ins, WhatsApp progress notes, and cloud staging previews.',
  },
  {
    question: 'What tech stack do you use?',
    answer:
      'We combine  Three.js, Tailwind CSS, Node.js, PostgreSQL, and edge CDNs for fast, sub-second experiences.',
  },
  {
    question: 'Can you build custom ERP systems tailored to our workflow?',
    answer:
      'Definitely—whether for stock and billing, institute admissions, or fleet bookings, each ERP is tailored from the ground up to your rules.',
  },
  {
    question: 'How do payment milestones work?',
    answer:
      'Simple milestone split: 40% upfront for discovery and design, 30% on staging approval, and 30% upon production launch.',
  },
  {
    question: 'Do you handle hosting, domains, and post-launch support?',
    answer:
      'Yes—we set up cloud hosting, SSL, automated backups, and DNS under your own accounts, along with 360 days of free post-launch support and ongoing care options.',
  },
];

export const SOCIAL_LINKS = {
  x: 'https://www.x.com/dhiman__codes',
  github: 'https://github.com/rdhimancoder',
  instagram: 'https://www.instagram.com/dhiman.codes',
  whatsapp: 'https://wa.me/917027457266',
  email: 'mailto:rdhimancoder@gmail.com',
  phone: 'tel:+917206850065',
};
