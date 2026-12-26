import {
  ALLOWED_LOGO_TYPES,
  CONTACT,
  MAX_LOGO_BYTES,
  PACKAGES,
  PRODUCTS,
  type BrandProduct,
  type GrowthPackage,
  type Industry,
  type PackageId,
  type ProductId,
} from '../data/catalog';

export interface KitState {
  businessName: string;
  industry: Industry | '';
  website: string;
  accentColor: string;
  logoUrl: string | null;
  logoName: string | null;
  selectedPackage: PackageId | null;
  quantities: Record<ProductId, number>;
  notes: string;
}

export const emptyQuantities = (): Record<ProductId, number> => ({
  'business-cards': 0,
  'nfc-tap-cards': 0,
  'review-stands': 0,
  'yard-signs': 0,
  'truck-decals': 0,
  'review-cards': 0,
  'proposal-folders': 0,
  'welcome-kits': 0,
});

export const initialKitState = (): KitState => ({
  businessName: '',
  industry: '',
  website: '',
  accentColor: '#D4AF37',
  logoUrl: null,
  logoName: null,
  selectedPackage: null,
  quantities: emptyQuantities(),
  notes: '',
});

export function displayName(state: KitState): string {
  const trimmed = state.businessName.trim();
  return trimmed || 'Your Business';
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'YB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function getPackage(id: PackageId | null): GrowthPackage | undefined {
  return PACKAGES.find((item) => item.id === id);
}

export function getProduct(id: ProductId): BrandProduct {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    throw new Error(`Unknown product: ${id}`);
  }
  return product;
}

export function kitTotals(state: KitState) {
  const selected = getPackage(state.selectedPackage);
  const productLines = PRODUCTS.filter((product) => state.quantities[product.id] > 0).map((product) => ({
    product,
    quantity: state.quantities[product.id],
    lineTotal: product.priceFrom * state.quantities[product.id],
  }));

  const productsOneTime = productLines.reduce((sum, line) => sum + line.lineTotal, 0);
  const packageOneTime = selected?.cadence === 'one-time' ? selected.price : 0;
  const monthly = selected?.cadence === 'monthly' ? selected.price : 0;

  return {
    selected,
    productLines,
    productsOneTime,
    packageOneTime,
    oneTime: packageOneTime + productsOneTime,
    monthly,
    itemCount:
      (selected ? 1 : 0) + productLines.reduce((sum, line) => sum + line.quantity, 0),
  };
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function sanitizeBusinessName(value: string): string {
  return value.replace(/[<>]/g, '').slice(0, 48);
}

export function normalizeWebsite(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.toString();
  } catch {
    return '';
  }
}

export function validateLogoFile(file: File): string | null {
  if (!ALLOWED_LOGO_TYPES.includes(file.type as (typeof ALLOWED_LOGO_TYPES)[number])) {
    return 'Please upload a PNG, JPG, or WebP logo.';
  }
  if (file.size > MAX_LOGO_BYTES) {
    return 'Logo must be 2 MB or smaller.';
  }
  return null;
}

export function buildQuoteText(state: KitState): string {
  const totals = kitTotals(state);
  const lines = [
    'Hudson & Co. Growth Systems — Kit Quote Request',
    '',
    `Business: ${displayName(state)}`,
    `Industry: ${state.industry || 'Not selected'}`,
    `Website: ${normalizeWebsite(state.website) || 'Not provided'}`,
    `Accent color: ${state.accentColor}`,
    `Logo: ${state.logoName || 'Not uploaded'}`,
    '',
    'Selected package:',
    totals.selected
      ? `- ${totals.selected.name} (${totals.selected.shortName}) — ${formatMoney(totals.selected.price)}${totals.selected.cadence === 'monthly' ? '/mo' : ' one-time'}`
      : '- None selected',
    '',
    'Branded products:',
  ];

  if (totals.productLines.length === 0) {
    lines.push('- None selected');
  } else {
    for (const line of totals.productLines) {
      lines.push(
        `- ${line.product.name} × ${line.quantity} — from ${formatMoney(line.lineTotal)}`,
      );
    }
  }

  lines.push(
    '',
    `One-time total: ${formatMoney(totals.oneTime)}`,
    `Monthly total: ${formatMoney(totals.monthly)}`,
    '',
    'Notes:',
    state.notes.trim() || 'None',
    '',
    'This is a quote request, not a completed order. Product prices are starting prices.',
  );

  return lines.join('\n');
}

export function buildMailto(state: KitState): string {
  const subject = encodeURIComponent(`Kit quote request — ${displayName(state)}`);
  const body = encodeURIComponent(buildQuoteText(state));
  return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
}

export function scrollToId(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
