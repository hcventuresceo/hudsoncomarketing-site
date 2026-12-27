export type FaqCategoryId =
  | 'pricing-contracts-roi'
  | 'ownership-trust-switching'
  | 'how-the-system-works'
  | 'brand-assets-fulfillment';

export type FaqListItem = string | { label: string; text: string };

export type FaqBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: readonly FaqListItem[] };

export interface FaqCategory {
  id: FaqCategoryId;
  title: string;
}

export interface FaqItem {
  id: string;
  categoryId: FaqCategoryId;
  question: string;
  answer: readonly FaqBlock[];
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { id: 'pricing-contracts-roi', title: 'Pricing, Contracts & ROI' },
  { id: 'ownership-trust-switching', title: 'Ownership, Trust & Switching' },
  { id: 'how-the-system-works', title: 'How the System Works' },
  { id: 'brand-assets-fulfillment', title: 'Brand Assets, Kits & Fulfillment' },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'pricing',
    categoryId: 'pricing-contracts-roi',
    question: 'How much do your marketing systems cost, and why do I need to book a call first?',
    answer: [
      { type: 'paragraph', text: 'Our marketing systems start at $247, with three levels of support:' },
      {
        type: 'list',
        items: [
          {
            label: '$247 — Foundation',
            text: 'Website, Google Business Profile, and an essential reputation-building asset.',
          },
          {
            label: '$497 — Growth',
            text: 'Expanded marketing support, ongoing management, and selected branded business assets.',
          },
          {
            label: '$997 — Booked Job Foundation',
            text: 'Comprehensive marketing setup, management, and a complimentary branded welcome kit.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'The strategy call allows us to understand your existing marketing infrastructure, service offerings, market, and business objectives before recommending the appropriate level of investment.',
      },
      {
        type: 'paragraph',
        text: 'Individual branded products can be purchased directly through our storefront without a consultation.',
      },
    ],
  },
  {
    id: 'contracts',
    categoryId: 'pricing-contracts-roi',
    question: 'Are there long-term contracts, or can I cancel anytime?',
    answer: [
      {
        type: 'paragraph',
        text: 'Your agreement depends on the services you select. One-time projects and ongoing marketing management are structured differently.',
      },
      {
        type: 'paragraph',
        text: "Before you begin, we outline your payment schedule, service commitments, contract duration, and cancellation terms so you understand exactly what you're agreeing to.",
      },
    ],
  },
  {
    id: 'ad-spend',
    categoryId: 'pricing-contracts-roi',
    question: 'Is ad spend included in the monthly price, or is that billed separately?',
    answer: [
      { type: 'paragraph', text: 'Advertising spend is separate from our marketing packages.' },
      {
        type: 'paragraph',
        text: 'Our paid advertising management starts at $147 per month, plus an agreed-upon percentage of advertising spend, generally between 8% and 10%.',
      },
      {
        type: 'paragraph',
        text: 'Your advertising budget is funded separately, allowing you to maintain visibility into how much is being invested in acquiring customers.',
      },
    ],
  },
  {
    id: 'results',
    categoryId: 'pricing-contracts-roi',
    question: 'How long does it take before I actually start seeing more calls and leads?',
    answer: [
      {
        type: 'paragraph',
        text: 'That depends on the condition of your existing marketing infrastructure, local competition, customer demand, and the channels we implement.',
      },
      {
        type: 'paragraph',
        text: 'Paid advertising can begin generating opportunities shortly after campaigns launch. Organic visibility, Google Business Profile performance, and reputation development generally require more time to compound.',
      },
      {
        type: 'paragraph',
        text: 'Our objective is to establish a sustainable customer acquisition system rather than generate a temporary increase in traffic.',
      },
    ],
  },
  {
    id: 'guarantees',
    categoryId: 'pricing-contracts-roi',
    question: 'Do you guarantee a specific number of leads or booked jobs?',
    answer: [
      {
        type: 'paragraph',
        text: 'No. We do not make artificial guarantees about the number of leads, customers, or jobs your business will receive.',
      },
      {
        type: 'paragraph',
        text: 'Results depend on factors including market demand, competition, pricing, service quality, advertising investment, and how effectively your team converts inquiries into customers.',
      },
      {
        type: 'paragraph',
        text: 'Our responsibility is to build, manage, measure, and improve the marketing systems that create those opportunities.',
      },
    ],
  },
  {
    id: 'ownership',
    categoryId: 'ownership-trust-switching',
    question: 'Do I own my website, domain, Google Business Profile, and ad accounts if we stop working together?',
    answer: [
      {
        type: 'paragraph',
        text: 'Our approach is to build marketing infrastructure for your business, not make your business dependent on ours.',
      },
      {
        type: 'paragraph',
        text: 'We establish ownership, administrative access, hosting arrangements, software subscriptions, and any transfer requirements before beginning work. These details are documented in your service agreement.',
      },
    ],
  },
  {
    id: 'existing-assets',
    categoryId: 'ownership-trust-switching',
    question: 'I already have a website or Google profile — do you rebuild from scratch or upgrade what I have?',
    answer: [
      { type: 'paragraph', text: 'We evaluate your existing assets first.' },
      {
        type: 'paragraph',
        text: 'If your website or Google Business Profile provides a strong foundation, we improve it. If it contains significant technical, branding, or conversion issues, we may recommend rebuilding certain components.',
      },
      {
        type: 'paragraph',
        text: 'We do not replace functional infrastructure simply to sell you something new.',
      },
    ],
  },
  {
    id: 'agency-difference',
    categoryId: 'ownership-trust-switching',
    question: "I've been burned by a marketing agency before. What makes Hudson & Co. different?",
    answer: [
      {
        type: 'paragraph',
        text: "Most business owners don't need another disconnected marketing service. They need their marketing activities to work together.",
      },
      {
        type: 'paragraph',
        text: 'We connect your digital presence, local visibility, customer reputation, physical branding, advertising, and customer acquisition processes into a unified system.',
      },
      {
        type: 'paragraph',
        text: 'From the moment a potential customer discovers your business to the moment they request an estimate, book a service, or recommend you to someone else, each component serves a business purpose.',
      },
      {
        type: 'paragraph',
        text: 'We focus on building assets that have practical value to your business, not simply delivering marketing activity.',
      },
    ],
  },
  {
    id: 'competitors',
    categoryId: 'ownership-trust-switching',
    question: 'Do you work with my direct competitors in the same area?',
    answer: [
      {
        type: 'paragraph',
        text: 'We evaluate businesses according to their service offerings, geographic coverage, and competitive overlap.',
      },
      {
        type: 'paragraph',
        text: 'Any applicable territorial exclusivity or competitive restrictions are discussed during your strategy call and documented in your agreement.',
      },
    ],
  },
  {
    id: 'weekly-time',
    categoryId: 'ownership-trust-switching',
    question: 'How much of my time does this take each week once we launch?',
    answer: [
      {
        type: 'paragraph',
        text: 'Our systems are designed for owners who are busy operating their businesses.',
      },
      {
        type: 'paragraph',
        text: 'You will be involved during onboarding to provide business information, approve materials, and establish access to your existing accounts.',
      },
      {
        type: 'paragraph',
        text: "Once launched, your primary responsibilities are responding to customer inquiries, providing relevant business updates, and incorporating the review and marketing tools into your team's existing workflow. The level of ongoing involvement depends on your selected service plan.",
      },
    ],
  },
  {
    id: 'strategy-call',
    categoryId: 'how-the-system-works',
    question: 'What actually happens on the strategy call, and how fast can you launch after I sign up?',
    answer: [
      { type: 'paragraph', text: 'We review five primary areas of your business:' },
      {
        type: 'list',
        items: [
          'Your services and target customers.',
          'Your existing website and digital presence.',
          'Your local visibility and online reputation.',
          'Your current branding and marketing materials.',
          'Your customer acquisition process.',
        ],
      },
      {
        type: 'paragraph',
        text: 'From there, we identify what is missing, what can be improved, and which systems should be implemented first.',
      },
      {
        type: 'paragraph',
        text: 'Your implementation timeline is established during onboarding based on the scope of work, account access, and required approvals.',
      },
    ],
  },
  {
    id: 'industries',
    categoryId: 'how-the-system-works',
    question: 'What industries and service areas do you work with?',
    answer: [
      {
        type: 'paragraph',
        text: 'We primarily work with local service businesses and skilled trades, including:',
      },
      {
        type: 'list',
        items: [
          'General contracting and home remodeling.',
          'Roofing and siding.',
          'Painting.',
          'HVAC.',
          'Plumbing and electrical.',
          'Landscaping and lawn care.',
          'Concrete and masonry.',
          'Tree services.',
          'Residential and commercial cleaning.',
          'Property maintenance and handyman services.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Our systems are designed for businesses that depend on local visibility, customer trust, service inquiries, estimates, and booked jobs.',
      },
    ],
  },
  {
    id: 'reviews',
    categoryId: 'how-the-system-works',
    question: 'How does the review system actually get my customers to leave Google reviews?',
    answer: [
      {
        type: 'paragraph',
        text: 'We make leaving a review simple and accessible at the point of service.',
      },
      {
        type: 'paragraph',
        text: 'Depending on your package, your business receives NFC-enabled review cards, QR codes, countertop stands, decals, and customer follow-up templates connected directly to your Google Business Profile.',
      },
      {
        type: 'paragraph',
        text: 'Instead of expecting customers to remember to search for your business later, your team can invite them to leave an honest review immediately after completing a job.',
      },
      {
        type: 'paragraph',
        text: 'We also provide guidance on incorporating review requests into your customer experience. We do not purchase reviews, manufacture ratings, or guarantee five-star feedback.',
      },
    ],
  },
  {
    id: 'reporting',
    categoryId: 'how-the-system-works',
    question: 'How do I track results — what does monthly reporting look like?',
    answer: [
      {
        type: 'paragraph',
        text: 'Our reporting focuses on measurable business activity rather than vanity metrics alone.',
      },
      { type: 'paragraph', text: 'Depending on your services, we track:' },
      {
        type: 'list',
        items: [
          'Website traffic and conversions.',
          'Phone calls and website inquiries.',
          'Google Business Profile interactions.',
          'Review volume and ratings.',
          'Advertising spend and performance.',
          'Cost per lead.',
          'Customer acquisition and booked-job data, where available.',
        ],
      },
      {
        type: 'paragraph',
        text: 'We use this information to identify which channels are producing opportunities and where improvements can be made.',
      },
    ],
  },
  {
    id: 'start-either',
    categoryId: 'how-the-system-works',
    question: 'Can I start with just branded materials now and add managed marketing later, or vice versa?',
    answer: [
      { type: 'paragraph', text: 'Absolutely.' },
      {
        type: 'paragraph',
        text: 'Our physical products and managed marketing services are designed to work independently or together.',
      },
      {
        type: 'paragraph',
        text: 'You can begin with branded business cards, review cards, signage, and other marketing materials, then introduce website development, reputation management, or advertising as your business grows.',
      },
      {
        type: 'paragraph',
        text: 'You can also begin with digital marketing services and expand your physical marketing infrastructure later.',
      },
    ],
  },
  {
    id: 'buy-assets',
    categoryId: 'brand-assets-fulfillment',
    question: 'Can I buy physical brand assets directly on the site without a monthly marketing plan?',
    answer: [
      {
        type: 'paragraph',
        text: 'Yes. Our storefront offers individual branded marketing products without requiring an ongoing marketing agreement.',
      },
      {
        type: 'paragraph',
        text: 'Products include NFC review cards, QR business cards, countertop stands, yard signs, vehicle decals, and additional business marketing materials.',
      },
    ],
  },
  {
    id: 'no-logo',
    categoryId: 'brand-assets-fulfillment',
    question: "What if I don't have a logo or brand colors yet — can you still build my kit?",
    answer: [
      {
        type: 'paragraph',
        text: 'Yes. We can help establish the foundational visual identity your business needs before producing your marketing materials.',
      },
      {
        type: 'paragraph',
        text: 'Depending on your requirements, this may include logo development, color selection, typography, and consistent branding across digital and physical assets.',
      },
      {
        type: 'paragraph',
        text: 'Any additional design work will be outlined before production begins.',
      },
    ],
  },
  {
    id: 'proofs',
    categoryId: 'brand-assets-fulfillment',
    question: 'Do I get to review and approve proofs before anything goes to print?',
    answer: [
      {
        type: 'paragraph',
        text: 'Yes. Custom-branded materials are submitted for your review and approval before production.',
      },
      {
        type: 'paragraph',
        text: 'This allows you to verify your business information, contact details, colors, logo placement, and overall design before your materials are printed.',
      },
    ],
  },
  {
    id: 'fulfillment',
    categoryId: 'brand-assets-fulfillment',
    question: 'How long do production and shipping take for cards, signs, stands, and decals?',
    answer: [
      {
        type: 'paragraph',
        text: 'Production and delivery times vary depending on the product, quantity, customization requirements, and shipping destination.',
      },
      {
        type: 'paragraph',
        text: 'Your estimated fulfillment timeline will be provided based on your order. Production begins after final design approval.',
      },
    ],
  },
  {
    id: 'nfc-qr',
    categoryId: 'brand-assets-fulfillment',
    question: 'How do the NFC and QR review cards and stands work for my team out in the field?',
    answer: [
      {
        type: 'paragraph',
        text: 'Each asset is configured to direct customers to a designated digital destination, such as your Google review page, website, or quote request form.',
      },
      {
        type: 'paragraph',
        text: "NFC-enabled products allow customers to tap a compatible smartphone against the card to open the link. QR-enabled products allow customers to scan the printed code using their phone's camera.",
      },
      {
        type: 'paragraph',
        text: 'A contractor can complete a job, present the review card to the customer, and invite them to share their experience in seconds without requiring a separate application.',
      },
      {
        type: 'paragraph',
        text: 'The same technology can be incorporated into business cards, countertop displays, signage, and vehicle decals, connecting your physical presence with your digital marketing infrastructure.',
      },
    ],
  },
];

export const MARKETING_FAQ_IDS = ['pricing', 'contracts', 'results', 'strategy-call'] as const;
export const BRAND_FAQ_IDS = ['buy-assets', 'no-logo', 'proofs', 'fulfillment'] as const;
export const HOME_FAQ_IDS = ['pricing', 'contracts', 'strategy-call', 'proofs'] as const;

export function getFaqItem(id: string): FaqItem | undefined {
  return FAQ_ITEMS.find((item) => item.id === id);
}

export function faqListItemText(item: FaqListItem): string {
  return typeof item === 'string' ? item : `${item.label}: ${item.text}`;
}

export function faqAnswerText(item: FaqItem): string {
  return item.answer
    .map((block) => (block.type === 'paragraph' ? block.text : block.items.map(faqListItemText).join(' ')))
    .join(' ');
}

export function faqSearchText(item: FaqItem): string {
  return `${item.question} ${faqAnswerText(item)}`.toLowerCase();
}
