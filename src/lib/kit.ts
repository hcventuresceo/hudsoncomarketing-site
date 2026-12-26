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

const CART_STORAGE_KEY = 'hudson-kit-cart-v1';

export function loadPersistedKit(): KitState {
  const base = initialKitState();
  if (typeof window === 'undefined') return base;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<KitState>;
    const quantities = emptyQuantities();
    for (const id of Object.keys(quantities) as ProductId[]) {
      const value = parsed.quantities?.[id];
      quantities[id] = typeof value === 'number' ? Math.max(0, Math.min(50, Math.floor(value))) : 0;
    }
    return {
      ...base,
      businessName: typeof parsed.businessName === 'string' ? sanitizeBusinessName(parsed.businessName) : '',
      industry: typeof parsed.industry === 'string' ? (parsed.industry as KitState['industry']) : '',
      website: typeof parsed.website === 'string' ? parsed.website.slice(0, 200) : '',
      accentColor: typeof parsed.accentColor === 'string' ? parsed.accentColor : base.accentColor,
      notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 800) : '',
      quantities,
    };
  } catch {
    return base;
  }
}

export function persistKit(state: KitState) {
  if (typeof window === 'undefined') return;
  const payload = {
    businessName: state.businessName,
    industry: state.industry,
    website: state.website,
    accentColor: state.accentColor,
    notes: state.notes,
    quantities: state.quantities,
  };
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
}

export function clearPersistedCart(state: KitState): KitState {
  return { ...state, quantities: emptyQuantities() };
}

export function cartItemCount(state: KitState): number {
  return PRODUCTS.reduce((sum, product) => sum + state.quantities[product.id], 0);
}

export function cartSubtotal(state: KitState): number {
  return PRODUCTS.reduce((sum, product) => sum + product.priceFrom * state.quantities[product.id], 0);
}

export function resolvePlanParam(value: string | null): PackageId | '' {
  if (!value) return '';
  const key = value.trim().toLowerCase();
  if (key === 'foundation' || key === 'starter') return 'foundation';
  if (key === 'growth') return 'growth';
  if (key === 'booked' || key === 'scale') return 'booked';
  return '';
}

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

const BLOCKED_URL_SCHEMES = /^(javascript|data|vbscript|file|blob):/i;

export function normalizeWebsite(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (BLOCKED_URL_SCHEMES.test(trimmed)) return '';
  try {
    const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    if (!url.hostname) return '';
    return url.toString();
  } catch {
    return '';
  }
}

export function websiteError(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  return normalizeWebsite(trimmed) ? null : 'Enter a valid http or https website URL.';
}

function matchesLogoSignature(bytes: Uint8Array, mime: string): boolean {
  if (mime === 'image/png') {
    return bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mime === 'image/jpeg') {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mime === 'image/webp') {
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  return false;
}

export async function validateLogoFile(file: File): Promise<string | null> {
  if (!ALLOWED_LOGO_TYPES.includes(file.type as (typeof ALLOWED_LOGO_TYPES)[number])) {
    return 'Please upload a PNG, JPG, or WebP logo.';
  }
  if (file.size > MAX_LOGO_BYTES) {
    return 'Logo must be 2 MB or smaller.';
  }
  const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  if (!matchesLogoSignature(header, file.type)) {
    return 'That file does not look like a valid PNG, JPG, or WebP image.';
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
