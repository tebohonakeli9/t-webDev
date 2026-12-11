export interface ProjectItem {
  name: string;
  type: string;
  url: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export const BRAND = {
  name: 'T.WebDev',
  owner: 'Teboho',
  tagline: 'Websites that bring your business online.',
  role: 'Web developer and website designer',
  skills: ['HTML', 'CSS', 'JavaScript', 'Creative digital solutions'],
  location: 'Witbank (eMalahleni), Mpumalanga & Qwa-Qwa, Free State, South Africa',
  serviceArea: 'Serving businesses across South Africa',
  about:
    "I'm a 3rd-year student at TUT, building websites for local businesses that don't have one yet.",
};

export const CONTACT_INFO = {
  phoneDisplay: '063 860 0133',
  phoneRaw: '0638600133',
  whatsappDigits: '27638600133',
  defaultWhatsAppMessage: 'Hi Teboho, I saw your portfolio.',
  email: 'tebohonakeli09@gmail.com',
  facebookLabel: 'nakedi teboho',
  facebookUrl: 'https://www.facebook.com/search/top?q=nakedi%20teboho',
  instagramHandle: 'nakeli00133',
  instagramUrl: 'https://www.instagram.com/nakeli00133/',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business websites',
    description:
      'Clean, mobile-friendly multi-section websites built from scratch so local customers can find and trust your business online.',
  },
  {
    id: 'landing-pages',
    title: 'Landing pages',
    description:
      'Focused single-page sites designed to showcase a service, promotion, or practice and turn visitors into WhatsApp enquiries.',
  },
  {
    id: 'booking-contact',
    title: 'Booking and contact forms',
    description:
      'Easy ways for clients to enquire, request appointments, or send you a structured WhatsApp message straight from your website.',
  },
  {
    id: 'hosting-domain',
    title: 'Hosting and domain setup',
    description:
      'Full setup of your .co.za or .com domain name, fast cloud hosting, and HTTPS security so everything works without technical stress.',
  },
  {
    id: 'maintenance-support',
    title: 'Maintenance and support',
    description:
      'Ongoing updates, content changes, backups, and reliable support whenever you need to refresh prices, photos, or details.',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents for Your Business',
    description:
      'I also build AI agents that help business owners run their business. An AI agent can handle your WhatsApp and answer customers around the clock, and another can run your social media. They save you time while you focus on your work.',
  },
];

// Keep projects in one array of objects (name, type, url, description) so more can be added easily.
export const PROJECTS: ProjectItem[] = [
  {
    name: 'Elihawu Community Centre',
    type: 'Non-Profit Community Website',
    url: 'https://elihawu-community-centre-mu.vercel.app/',
    description:
      'A website for a non-profit community centre in Kwa-Guqa, eMalahleni, featuring a photo gallery, WhatsApp contact form, and location map.',
  },
  {
    name: 'Mdaka G A Physiotherapy',
    type: 'Healthcare Practice Website',
    url: 'https://mdaka-g-a-physiotherapy.vercel.app/',
    description:
      'A website for a physiotherapy practice in Bethal, Mpumalanga, designed for quick call and WhatsApp appointment contact on mobile.',
  },
  {
    name: 'Moments Away Guest House',
    type: 'Self-Catering Guest House Website',
    url: 'https://moments-away-guest-house.vercel.app/',
    description:
      'A website for a peaceful self-catering guest house near Bethal, Mpumalanga, showcasing 6 units, a categorised photo gallery, and direct WhatsApp booking.',
  },
  {
    name: 'Lebakeng Guesthouse',
    type: 'Guesthouse & Student Accommodation Website',
    url: 'https://lebakeng-guesthouse.vercel.app/',
    description:
      'A website for a guesthouse and student accommodation in Phuthaditjhaba, Free State, featuring picnic, chilling, and overnight options with WhatsApp booking.',
  },
  {
    name: 'Oupa Motors Auto Repair',
    type: 'Auto Repair Workshop Website',
    url: 'https://oupa-motors-auto-repair.vercel.app/',
    description:
      'A website for a motor repair workshop in Phuthaditjhaba, Free State, showcasing repair services, a workshop gallery, opening hours, and WhatsApp service booking.',
  },
  {
    name: 'TKM Building & Renovation',
    type: 'Construction & Renovation Website',
    url: 'https://tkm-building-renovation.vercel.app/',
    description:
      'A website for a building and renovation company in Phuthaditjhaba (QwaQwa), Free State, showcasing trades like bricklaying, roofing, and tiling with WhatsApp quotes.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'I build a free preview',
    description:
      'Tell me about your business and I will design and build a working preview website for you at zero upfront cost.',
  },
  {
    number: '02',
    title: 'You look at it for 7 days',
    description:
      'Open the preview link on your phone and laptop, share it with your team, and ask for any tweaks you want.',
  },
  {
    number: '03',
    title: 'You decide to keep it',
    description:
      'Only pay if you are genuinely happy with the website and want to make it official for your business.',
  },
  {
    number: '04',
    title: 'I put it live on your domain',
    description:
      'I connect your domain name, configure SSL security, and publish your website so customers can reach you 24/7.',
  },
];

export interface PricingPlanItem {
  id: string;
  group: 'once-off' | 'monthly';
  name: string;
  price: string;
  period: string;
  badge?: string;
  featured?: boolean;
  summary?: string;
  features: string[];
  terms: string;
  buttonLabel: string;
  whatsappMessage: string;
}

// Keep all prices and feature lists in one array of objects so they are easy to edit.
export const PRICING_PLANS: PricingPlanItem[] = [
  {
    id: 'website-package',
    group: 'once-off',
    name: 'Website Package',
    price: 'R1,500',
    period: 'once-off',
    features: [
      'A custom, professional website designed for your business',
      'Mobile-friendly and fast',
      'Up to 5 pages (Home, About, Services, Gallery, Contact)',
      'Contact form with a WhatsApp button',
      'Google Maps and social media links',
      'Basic SEO so customers can find you on Google',
      'Connected to your own domain',
      'One round of changes after you see it',
    ],
    terms: 'Pay once. No contract.',
    buttonLabel: 'Get the Website Package',
    whatsappMessage: "Hi Teboho, I'd like the Website Package (R1,500 once-off).",
  },
  {
    id: 'website-ai-agent-package',
    group: 'once-off',
    name: 'Website + AI Agent Package',
    price: 'R2,500',
    period: 'once-off',
    badge: 'Most powerful',
    featured: true,
    features: [
      'Everything in the Website Package',
      'An AI agent that answers your customers on WhatsApp around the clock',
      'Trained on your business: prices, hours, services, and common questions',
      'Helps with bookings and enquiries',
      'A social media AI agent that creates post ideas and captions for you',
      'Set up, tested, and explained to you by me',
    ],
    terms: 'Pay once. No contract.',
    buttonLabel: 'Get the Website + AI Agent Package',
    whatsappMessage:
      "Hi Teboho, I'd like the Website + AI Agent Package (R2,500 once-off).",
  },
  {
    id: 'all-inclusive-monthly',
    group: 'monthly',
    name: 'All-Inclusive Monthly Plan',
    price: 'R297',
    period: 'per month',
    features: [
      'Website hosting',
      'SSL security',
      'Domain management',
      'Contact and booking forms',
      'Basic maintenance',
      'Technical support',
      'Backups',
    ],
    terms: 'No contract, cancel anytime.',
    buttonLabel: 'Get All-Inclusive Monthly Plan',
    whatsappMessage:
      "Hi Teboho, I'd like the All-Inclusive Monthly Plan (R297/month).",
  },
  {
    id: 'ai-agent-monthly',
    group: 'monthly',
    name: 'AI Agent Plan',
    price: 'R397',
    period: 'per month',
    badge: 'Most powerful',
    featured: true,
    features: [
      'Everything in the All-Inclusive plan',
      'Ongoing running, support, and updates for your AI agent',
    ],
    terms: 'No contract, cancel anytime.',
    buttonLabel: 'Get AI Agent Plan',
    whatsappMessage: "Hi Teboho, I'd like the AI Agent Plan (R397/month).",
  },
];

export const WHY_CHOOSE_ME: WhyChooseItem[] = [
  {
    title: 'Local',
    description:
      'Based in Witbank (eMalahleni), Mpumalanga and Qwa-Qwa, Free State — working closely with local businesses across South Africa.',
  },
  {
    title: 'Fast',
    description:
      'Lightweight, clean code built with HTML, CSS, and JavaScript so pages load quickly even on mobile data.',
  },
  {
    title: 'Affordable',
    description:
      'Transparent R297 monthly pricing with zero massive upfront agency fees and a free preview first.',
  },
  {
    title: 'Changes you ask for',
    description:
      'Need updated hours, new services, or fresh wording? Send a quick message and I will make the updates.',
  },
  {
    title: 'Support is a message away',
    description:
      'You deal directly with me — Teboho — on WhatsApp, phone, or email with no ticket queues.',
  },
];
