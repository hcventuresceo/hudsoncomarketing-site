export const CONTACT = {
  email: 'admin@hudsoncoventures.com',
  instagram: 'https://www.instagram.com/hcv_marketing/',
  linkedinRyan: 'https://www.linkedin.com/in/ryan-hudson-41a756272/',
  linkedinDeidre: 'https://www.linkedin.com/in/deidrehudson/',
  calendly: 'https://calendly.com/admin-hudsoncoventures/30min',
  legalName: 'Hudson & Co. Ventures Holdings LLC',
} as const;

export const INDUSTRIES = [
  'Contractors',
  'Roofers',
  'Landscapers',
  'Electricians',
  'Plumbers',
  'HVAC',
  'Painters',
  'Barbers',
  'Restaurants',
  'Cleaning',
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const ACCENT_COLORS = [
  { id: 'gold', label: 'Hudson Gold', value: '#D4AF37' },
  { id: 'forest', label: 'Forest', value: '#1F7A4D' },
  { id: 'navy', label: 'Navy', value: '#1E3A5F' },
  { id: 'crimson', label: 'Crimson', value: '#B42318' },
  { id: 'slate', label: 'Slate', value: '#334155' },
  { id: 'copper', label: 'Copper', value: '#B45309' },
] as const;

export type PackageId = 'foundation' | 'growth' | 'booked';

export interface GrowthPackage {
  id: PackageId;
  name: string;
  shortName: string;
  price: number;
  cadence: 'one-time' | 'monthly';
  blurb: string;
  features: string[];
  popular?: boolean;
}

export const PACKAGES: GrowthPackage[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    shortName: 'Starter Reputation Kit',
    price: 247,
    cadence: 'one-time',
    blurb: 'Get found. Start building trust.',
    features: [
      'Website that converts',
      'Google Business Profile setup',
      '1 review product (your choice)',
      'Review system setup',
      'Basic support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    shortName: 'Professional Presence Kit',
    price: 497,
    cadence: 'monthly',
    blurb: 'Stay visible. Keep winning.',
    popular: true,
    features: [
      'Everything in Foundation',
      'Monthly website updates',
      'Google Profile management',
      'Review management',
      'GBP & social ad campaigns',
      'Monthly performance reports',
    ],
  },
  {
    id: 'booked',
    name: 'Booked Job Foundation™',
    shortName: 'Booked Job Foundation™',
    price: 997,
    cadence: 'monthly',
    blurb: 'The complete system. We handle it all.',
    features: [
      'Everything in Growth',
      'Full branded welcome box included',
      'Priority support',
      'Strategy calls',
      'Ongoing optimization',
    ],
  },
];

export type ProductId =
  | 'business-cards'
  | 'nfc-tap-cards'
  | 'review-stands'
  | 'yard-signs'
  | 'truck-decals'
  | 'review-cards'
  | 'proposal-folders'
  | 'welcome-kits';

export interface BrandProduct {
  id: ProductId;
  name: string;
  priceFrom: number;
  blurb: string;
  image: string;
}

export const PRODUCTS: BrandProduct[] = [
  { id: 'business-cards', name: 'Business Cards', priceFrom: 49, blurb: 'Clean, print-ready cards for every handshake.', image: '/images/prod-business-cards.jpg' },
  { id: 'nfc-tap-cards', name: 'NFC Tap Cards', priceFrom: 59, blurb: 'Tap to share your review link or contact card.', image: '/images/prod-nfc-cards.jpg' },
  { id: 'review-stands', name: 'Review Stands', priceFrom: 59, blurb: 'Counter stands that make leaving a review easy.', image: '/images/prod-review-stands.jpg' },
  { id: 'truck-decals', name: 'Truck Decals', priceFrom: 149, blurb: 'Vehicle branding that works while you drive.', image: '/images/prod-truck-decals.jpg' },
  { id: 'yard-signs', name: 'Yard Signs', priceFrom: 79, blurb: 'Job-site signs that put your name on the street.', image: '/images/prod-yard-signs.jpg' },
  { id: 'review-cards', name: 'Review Cards', priceFrom: 29, blurb: 'Leave-behind cards with a clear review prompt.', image: '/images/prod-review-cards.jpg' },
  { id: 'proposal-folders', name: 'Proposal Folders', priceFrom: 69, blurb: 'Presentation folders for estimates and walkthroughs.', image: '/images/prod-proposal-folders.jpg' },
  { id: 'welcome-kits', name: 'Welcome Kits', priceFrom: 199, blurb: 'A boxed first impression for new customers.', image: '/images/prod-welcome-kits.jpg' },
];

export const HOW_IT_WORKS = [
  { step: '01', title: 'Upload', body: 'Share your logo, colors, and business details.' },
  { step: '02', title: 'AI Builds Your Brand', body: 'We shape a clean look from your name, trade, and files.' },
  { step: '03', title: 'Choose Products', body: 'Pick the growth package and branded pieces you need.' },
  { step: '04', title: 'Add Notes', body: 'Tell us about offers, service area, or print details.' },
  { step: '05', title: 'Review & Approve', body: 'Confirm the kit quote and proofs before anything is produced.' },
  { step: '06', title: 'Delivered', body: 'Print-ready files and physical pieces, shipped to your door.' },
] as const;

export const TRUST_POINTS = [
  { title: 'Built for Local Service Businesses', body: 'Systems and materials made for trades, shops, and crews.' },
  { title: 'No Long-Term Contracts', body: 'Monthly plans stay flexible. Cancel anytime.' },
  { title: 'Print-Ready Quality', body: 'Files and finishes prepared for real-world use.' },
  { title: '2–5 Day Turnaround', body: 'Proofs and production move on a clear timeline.' },
  { title: 'Transparent Pricing', body: 'Packages and product starting prices listed up front.' },
  { title: 'Done-For-You Setup', body: 'We handle the setup so you can stay on the job.' },
] as const;

export const ALLOWED_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;
export const MAX_LOGO_BYTES = 2 * 1024 * 1024;
