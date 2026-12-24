export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  category: string;
  timeline: string;
  role: string;
  overview: string;
  highlights: string[];
  recommendedService: ServiceName;
}

export type ServiceName =
  | 'Website Development'
  | 'Web Applications'
  | 'Design & Branding'
  | 'Automation & Support';

export type BudgetRange =
  | 'Under ₹15,000'
  | '₹15,000–₹35,000'
  | '₹35,000–₹75,000'
  | 'Over ₹75,000';

export interface ServiceItem {
  id: string;
  title: ServiceName;
  timeline: string;
  description: string;
  icon: 'globe' | 'code' | 'palette' | 'zap';
  colSpanDesktop: 'lg:col-span-7 md:col-span-7' | 'lg:col-span-5 md:col-span-5';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  completed?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CalendarDay {
  iso: string;
  dayNumber: string;
  label: string; // e.g., "Dec 22"
  monthHeading: string; // e.g., "December 2026"
  weekday: string; // MO, TU, etc.
  available: boolean;
}

export interface ContactChannel {
  id: string;
  label: string;
  mobileLabel?: string;
  value: string;
  href: string;
  external?: boolean;
  wideOnMobile?: boolean;
}

export const HERO_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAIMg-XOxO5Kx-6HQwYvI5atRXGHvAnrBcqfQP-52aZDF95oKikd630wtT-jRd7lfJebnd54XBXh2of5gncYlrraKRCIte7EufME134NaJZfvqVioP6ExnqCpw_XjZHEsacLS4MKN1oGlwwQ2D0TWO0Hj0uRmfJ2vhipf6lepdnPLRR_iDWUPXepfN0B1DxwPIwLNB4Gb7G9cYwjfQ_4cJKw3YqpamZ3uJeeTyek4Il5DBHRWMPfZc2g38JugpSmeY',
  alt: 'Abstract 3D composition of layered translucent glass screens with thin amber-gold and teal circuit lines',
};

export const FOUNDER_PHOTO = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrDmoLrbfTl6i1qtfOxVUFpSWFEIjfyyXsj_nCyGQ8Jid_mzuNvYhn2wu2t1HDtWNsR9jwspqHYSCwpILpRslJvDxkDKsARCMboz7PRvjyheNe-_CMJW5nyx9M4WcaP8_cTnkldIEmZBq6R3dIaXCWFZaPvicfvaAh4bqyFBQitguNbDEl0Su2TSYtjvxnUbGSLK6X_0lExuOE2IUpxThmkkfKdZOswakmkUtNP_Y6X5YRwvyGBlUh64w0uV',
  alt: 'Harsha Kondapalli, founder of Nexora Labs',
};

export const NAV_LINKS = [
  { id: 'work', label: 'Work', index: '01' },
  { id: 'services', label: 'Services', index: '02' },
  { id: 'process', label: 'Process', index: '03' },
  { id: 'about', label: 'About', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sri-bounce',
    title: 'Sri Bounce Ladies Parlour',
    description:
      'A beauty parlour website with services, festive packages and online appointment booking.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAikJVHw9Hir6rqC7-VhTlHmQiGsoZFimfBsP6uuV0ZrMghCPH5L1UqVgYx2AZZ5-PKX-o8VWA-5VPjLGJRJTKggxtDX9KrEWlsUVdmY55dVSezFg2W9pUVOrsJjZbDA5jbeQczfUVSnhNFOklz4QVnMe7vFam1YrCCQc83Jd2eMSVIxYvGFfoJLKV0fxKwRJ4LIoI71GUWuls7yfoc3JnSbtqmKpcDufo-n68dIBkUfVySTwB887X2jtDOgD0',
    imageAlt:
      'Sri Bounce Ladies Parlour website preview showing services, festive packages, and online booking',
    tags: ['NEXT.JS', 'TAILWIND CSS', 'BOOKING SYSTEM'],
    featured: true,
    liveUrl: 'https://sribounceladiesparlour-website.vercel.app/',
    githubUrl: 'https://github.com/harshakondapalli07?tab=repositories',
    category: 'Local Business Website',
    timeline: '2 Weeks',
    role: 'Design & Full-Stack Build',
    overview:
      'Designed and built a fast, mobile-first salon website showcasing service menus, seasonal festive packages, and a friction-free online appointment booking flow tailored for local clients.',
    highlights: [
      'Structured service catalogue with clear pricing tiers and festive package bundles',
      'Mobile-friendly appointment booking experience with instant enquiry confirmation',
      'Fast Next.js static rendering deployed on Vercel with clean SEO metadata',
    ],
    recommendedService: 'Website Development',
  },
  {
    id: 'pulsemetrics',
    title: 'PulseMetrics Dashboard',
    description:
      'Real-time SaaS analytics workspace with custom cohort tracking and reporting.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFARdmQ1Jzlf3yqGstjfqZVUGwvK0Y9lcdQBLp73eWSJlCQkr3Fiz5OXHU3LIdJxpOZ5w1zdg6zAR2CBjW6juD5UeE0HNbYAam5HAcFYYRuRatA676j0j4YSEi7XCVKJUrJCEUhFnAE_J3QN3PLbOjOQPLzisfPLEleeJ-pefVwaP3zBaXGincObnPohcubOOO63M1XYCNpBJggZA7CfKE3RZsUNjvjz1NbhNjpAPCFOO6fLQ0lQG0tycRLK51qbY',
    imageAlt: 'PulseMetrics SaaS analytics dashboard preview',
    tags: ['REACT', 'TYPESCRIPT', 'NODE.JS'],
    category: 'SaaS Web Application',
    timeline: '4 Weeks',
    role: 'Frontend Architecture & API Integration',
    overview:
      'A multi-view product analytics workspace built to help lean SaaS teams monitor retention cohorts, track active subscriptions, and export clean executive reports without bloated tooling.',
    highlights: [
      'Interactive cohort retention matrix and date-range filtering across accounts',
      'Strictly typed React + TypeScript component architecture with Node.js API layer',
      'High-contrast dark interface tuned for long analytical reading sessions',
    ],
    recommendedService: 'Web Applications',
  },
  {
    id: 'vervepay',
    title: 'VervePay Studio',
    description:
      'Editorial product landing page engineered for sub-second load times and conversions.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD4_cTotMbs5jHI2A1wRhS-e9t4sACjUPyUqiig_kjvibruFrNCo4d7rLcVBjVEmH_zE0SoRofdDBLx1i7-BMNNPsUudDGaVRg9-fzYnI8ZDlbRpOkIIzGaaCG24v8l7qhte-PMAyrBbjczKhLRJZ9j1QgFH0-4eaLaUQHt63TP54XCBNI7S5s7_fOtDD180gPJWt8zi6iI-G85IK4tCjEYPr0LaaRQxWG6MqGrj604SbWJOSMUxO4coBm5y19S3AXZzg',
    imageAlt: 'VervePay editorial startup landing page preview',
    tags: ['ASTRO', 'TAILWIND', 'SEO'],
    category: 'Product Launch Site',
    timeline: '10 Days',
    role: 'UI Direction & Performance Engineering',
    overview:
      'A lightweight editorial marketing site crafted for a fintech launch, combining crisp typographic hierarchy, zero unnecessary client JavaScript, and structured conversion funnels.',
    highlights: [
      'Islands-first static architecture delivering near-instant mobile load speeds',
      'Modular section blocks built for easy copy iterations and campaign landing pages',
      'Semantic HTML structure, OpenGraph social cards, and technical SEO checklist',
    ],
    recommendedService: 'Design & Branding',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    timeline: 'TIMELINE: 1–3 WEEKS',
    description:
      'Custom marketing sites, portfolios, and local business websites built with clean code and responsive layouts that convert visitors into leads.',
    icon: 'globe',
    colSpanDesktop: 'lg:col-span-7 md:col-span-7',
  },
  {
    id: 'web-applications',
    title: 'Web Applications',
    timeline: 'TIMELINE: 3–6 WEEKS',
    description:
      'Interactive dashboards, booking portals, and full-stack React/Next.js apps with databases, auth, and clean APIs.',
    icon: 'code',
    colSpanDesktop: 'lg:col-span-5 md:col-span-5',
  },
  {
    id: 'design-branding',
    title: 'Design & Branding',
    timeline: 'TIMELINE: 1–2 WEEKS',
    description:
      'Editorial UI/UX systems, typography pairing, and cohesive visual identities tailored for digital-first startups.',
    icon: 'palette',
    colSpanDesktop: 'lg:col-span-5 md:col-span-5',
  },
  {
    id: 'automation-support',
    title: 'Automation & Support',
    timeline: 'TIMELINE: 1 WEEK / ONGOING',
    description:
      'WhatsApp lead workflows, form integrations, performance audits, and dependable post-launch maintenance so your site stays fast.',
    icon: 'zap',
    colSpanDesktop: 'lg:col-span-7 md:col-span-7',
  },
];

export const BUDGET_RANGES: BudgetRange[] = [
  'Under ₹15,000',
  '₹15,000–₹35,000',
  '₹35,000–₹75,000',
  'Over ₹75,000',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery Call',
    description:
      'A 20-minute call in IST to understand your goals, audience, and launch target.',
  },
  {
    number: '02',
    title: 'Proposal & Scope',
    description:
      'Clear deliverables, fixed milestone pricing, and a realistic week-by-week schedule.',
  },
  {
    number: '03',
    title: 'Build with Regular Updates',
    description:
      'Live staging previews every few days so you can review progress and give feedback early.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'Domain setup, speed optimization, code handoff, and post-launch support.',
    completed: true,
  },
];

export const SKILLS = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'PostgreSQL',
  'Figma',
  'Vercel',
];

export const STATS = [
  { value: '< 2 hrs', label: 'RESPONSE TIME' },
  { value: '2–4 wks', label: 'DELIVERY TIME' },
];

export const FAQS: FaqItem[] = [
  {
    id: 'pricing',
    question: 'How does pricing work?',
    answer:
      'Every project is quoted as a fixed-price scope after our free discovery call. Most landing pages and business websites fall between ₹15,000 and ₹35,000, while full-stack web apps range from ₹35,000 to ₹75,000+ depending on features.',
  },
  {
    id: 'revisions',
    question: 'How many revisions are included?',
    answer:
      'Two dedicated revision rounds are included at both the design/layout stage and the staging build stage. Because I share live preview links throughout the build, we catch adjustments early.',
  },
  {
    id: 'timelines',
    question: 'What are typical project timelines?',
    answer:
      'Marketing websites typically ship in 1–3 weeks. Custom web applications with dashboards, booking flows, or backend integrations take 3–6 weeks from kickoff.',
  },
  {
    id: 'payment',
    question: 'What are your payment terms?',
    answer:
      'Standard milestone split is 40% upfront to lock your slot, 30% on staging review, and 30% upon launch and final handoff. Payments accepted via UPI, bank transfer, or international wire.',
  },
  {
    id: 'ownership',
    question: 'Who owns the code once the project launches?',
    answer:
      'You do. Upon final payment, 100% of the GitHub repository, source code, design assets, and deployment configuration belong to you with zero vendor lock-in.',
  },
];

export const TIME_SLOTS = [
  { full: '10:30 AM IST', short: '10:30 AM' },
  { full: '04:00 PM IST', short: '04:00 PM' },
  { full: '07:30 PM IST', short: '07:30 PM' },
] as const;

export const CALENDAR_WEEKS: CalendarDay[][] = [
  [
    { iso: '2026-12-21', dayNumber: '21', label: 'Dec 21', monthHeading: 'December 2026', weekday: 'MO', available: false },
    { iso: '2026-12-22', dayNumber: '22', label: 'Dec 22', monthHeading: 'December 2026', weekday: 'TU', available: true },
    { iso: '2026-12-23', dayNumber: '23', label: 'Dec 23', monthHeading: 'December 2026', weekday: 'WE', available: true },
    { iso: '2026-12-24', dayNumber: '24', label: 'Dec 24', monthHeading: 'December 2026', weekday: 'TH', available: true },
    { iso: '2026-12-25', dayNumber: '25', label: 'Dec 25', monthHeading: 'December 2026', weekday: 'FR', available: true },
    { iso: '2026-12-26', dayNumber: '26', label: 'Dec 26', monthHeading: 'December 2026', weekday: 'SA', available: true },
    { iso: '2026-12-27', dayNumber: '27', label: 'Dec 27', monthHeading: 'December 2026', weekday: 'SU', available: false },
  ],
  [
    { iso: '2026-12-28', dayNumber: '28', label: 'Dec 28', monthHeading: 'December 2026', weekday: 'MO', available: true },
    { iso: '2026-12-29', dayNumber: '29', label: 'Dec 29', monthHeading: 'December 2026', weekday: 'TU', available: true },
    { iso: '2026-12-30', dayNumber: '30', label: 'Dec 30', monthHeading: 'December 2026', weekday: 'WE', available: true },
    { iso: '2026-12-31', dayNumber: '31', label: 'Dec 31', monthHeading: 'December 2026', weekday: 'TH', available: true },
    { iso: '2027-01-01', dayNumber: '1', label: 'Jan 1', monthHeading: 'January 2027', weekday: 'FR', available: false },
    { iso: '2027-01-02', dayNumber: '2', label: 'Jan 2', monthHeading: 'January 2027', weekday: 'SA', available: true },
    { iso: '2027-01-03', dayNumber: '3', label: 'Jan 3', monthHeading: 'January 2027', weekday: 'SU', available: false },
  ],
  [
    { iso: '2027-01-04', dayNumber: '4', label: 'Jan 4', monthHeading: 'January 2027', weekday: 'MO', available: true },
    { iso: '2027-01-05', dayNumber: '5', label: 'Jan 5', monthHeading: 'January 2027', weekday: 'TU', available: true },
    { iso: '2027-01-06', dayNumber: '6', label: 'Jan 6', monthHeading: 'January 2027', weekday: 'WE', available: true },
    { iso: '2027-01-07', dayNumber: '7', label: 'Jan 7', monthHeading: 'January 2027', weekday: 'TH', available: true },
    { iso: '2027-01-08', dayNumber: '8', label: 'Jan 8', monthHeading: 'January 2027', weekday: 'FR', available: true },
    { iso: '2027-01-09', dayNumber: '9', label: 'Jan 9', monthHeading: 'January 2027', weekday: 'SA', available: true },
    { iso: '2027-01-10', dayNumber: '10', label: 'Jan 10', monthHeading: 'January 2027', weekday: 'SU', available: false },
  ],
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'harshakondapalli07@gmail.com',
    href: 'mailto:harshakondapalli07@gmail.com',
    wideOnMobile: true,
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: '+91 90306 44572',
    href: 'tel:+919030644572',
  },
  {
    id: 'whatsapp',
    label: 'WHATSAPP',
    value: 'Chat directly ↗',
    href: 'https://wa.me/919030644572',
    external: true,
  },
  {
    id: 'ig-studio',
    label: 'INSTAGRAM · STUDIO',
    mobileLabel: 'IG · STUDIO',
    value: '@nexora_labs17 ↗',
    href: 'https://www.instagram.com/nexora_labs17?gwpx=dW55MzY5OWEwY3Vs',
    external: true,
  },
  {
    id: 'ig-personal',
    label: 'INSTAGRAM · PERSONAL',
    mobileLabel: 'IG · PERSONAL',
    value: '@harsha_kondapalli_07 ↗',
    href: 'https://www.instagram.com/harsha_kondapalli_07?bqrl=MTRrdGY5eDBiaDV2YQ==',
    external: true,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: 'harshakondapalli07 ↗',
    href: 'https://github.com/harshakondapalli07?tab=repositories',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'Harsha Kondapalli ↗',
    href: 'https://www.linkedin.com/in/harsha-kondapalli-a34a66351/',
    external: true,
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'github',
    ariaLabel: 'GitHub',
    href: 'https://github.com/harshakondapalli07?tab=repositories',
  },
  {
    id: 'linkedin',
    ariaLabel: 'LinkedIn',
    href: 'https://www.linkedin.com/in/harsha-kondapalli-a34a66351/',
  },
  {
    id: 'ig-studio',
    ariaLabel: 'Nexora Labs Instagram',
    href: 'https://www.instagram.com/nexora_labs17?gwpx=dW55MzY5OWEwY3Vs',
  },
  {
    id: 'ig-personal',
    ariaLabel: 'Harsha Kondapalli Instagram',
    href: 'https://www.instagram.com/harsha_kondapalli_07?bqrl=MTRrdGY5eDBiaDV2YQ==',
  },
] as const;
