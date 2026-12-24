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
  src: '/src/assets/images/hero_nexora_screens_1798128230498.jpg',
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
    image: '/src/assets/images/project_sri_bounce_1798128230682.jpg',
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
    image: '/src/assets/images/project_pulsemetrics_1798128231523.jpg',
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
    image: '/src/assets/images/project_vervepay_1798128230370.jpg',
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

const WEEKDAY_LABELS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] as const;

function getTodayIsoInIst(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '12';
  const d = parts.find((p) => p.type === 'day')?.value ?? '24';
  return `${y}-${m}-${d}`;
}

function buildUpcomingCalendarWeeks(weekCount = 4): CalendarDay[][] {
  const todayIso = getTodayIsoInIst();
  const [ty, tm, td] = todayIso.split('-').map(Number);
  const todayUtc = new Date(Date.UTC(ty, tm - 1, td));
  // Convert JS day (0=Sun..6=Sat) to Monday-based offset (0=Mon..6=Sun)
  const monOffset = (todayUtc.getUTCDay() + 6) % 7;
  const startMonday = new Date(todayUtc);
  startMonday.setUTCDate(todayUtc.getUTCDate() - monOffset);

  const shortMonthFmt = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const monthYearFmt = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const weeks: CalendarDay[][] = [];
  for (let w = 0; w < weekCount; w++) {
    const week: CalendarDay[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(startMonday);
      date.setUTCDate(startMonday.getUTCDate() + w * 7 + d);
      const iso = date.toISOString().slice(0, 10);
      const isSunday = d === 6;
      const isPast = iso < todayIso;
      week.push({
        iso,
        dayNumber: String(date.getUTCDate()),
        label: shortMonthFmt.format(date),
        monthHeading: monthYearFmt.format(date),
        weekday: WEEKDAY_LABELS[d],
        available: !isSunday && !isPast,
      });
    }
    weeks.push(week);
  }
  return weeks;
}

export const CALENDAR_WEEKS: CalendarDay[][] = buildUpcomingCalendarWeeks(4);

export function getInitialAvailableDayIso(): string {
  for (const week of CALENDAR_WEEKS) {
    const first = week.find((d) => d.available);
    if (first) return first.iso;
  }
  return CALENDAR_WEEKS[0][0].iso;
}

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
