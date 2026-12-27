import { isServerProductId, SERVER_PRODUCTS } from './_catalog';

const MAX_METADATA = 500;
const ALLOWED_ORIGINS = new Set([
  'https://hudsoncomarketing-site.apps.grok.bot',
  'https://www.hudsoncomarketing.com',
  'https://hudsoncomarketing.com',
]);

interface CheckoutItem {
  id?: unknown;
  quantity?: unknown;
}

interface BrandDetails {
  businessName?: unknown;
  industry?: unknown;
  accentColor?: unknown;
  website?: unknown;
  notes?: unknown;
}

interface CheckoutBody {
  items?: unknown;
  brandDetails?: BrandDetails;
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function clip(value: unknown, max = MAX_METADATA): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
}

function safeWebsite(value: unknown): string {
  const raw = clip(value, 200);
  if (!raw) return '';
  if (/^(javascript|data|vbscript|file|blob):/i.test(raw)) return '';
  try {
    const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(raw) ? raw : `https://${raw}`;
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.toString().slice(0, MAX_METADATA);
  } catch {
    return '';
  }
}

function isAllowedOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    if (url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')) {
      return true;
    }
    return url.protocol === 'https:' && ALLOWED_ORIGINS.has(url.origin);
  } catch {
    return false;
  }
}

function resolveAppOrigin(request: Request): string | null {
  const configured = process.env.APP_URL?.trim();
  if (configured) {
    try {
      const url = new URL(configured);
      if (isAllowedOrigin(url.origin)) return url.origin;
    } catch {
      return null;
    }
    return null;
  }

  const origin = request.headers.get('origin') || '';
  if (origin && isAllowedOrigin(origin)) return origin;

  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
  const proto = request.headers.get('x-forwarded-proto') || 'https';
  if (!host) return null;
  const derived = `${proto}://${host}`;
  return isAllowedOrigin(derived) ? new URL(derived).origin : null;
}

function parseItems(raw: unknown): { id: keyof typeof SERVER_PRODUCTS; quantity: number }[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) return null;
  const merged = new Map<keyof typeof SERVER_PRODUCTS, number>();

  for (const entry of raw as CheckoutItem[]) {
    if (!entry || typeof entry.id !== 'string' || !isServerProductId(entry.id)) return null;
    const quantity = typeof entry.quantity === 'number' ? entry.quantity : Number(entry.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) return null;
    merged.set(entry.id, Math.min(50, (merged.get(entry.id) ?? 0) + quantity));
  }

  return [...merged.entries()].map(([id, quantity]) => ({ id, quantity }));
}

async function createStripeSession(
  secret: string,
  origin: string,
  items: { id: keyof typeof SERVER_PRODUCTS; quantity: number }[],
  metadata: Record<string, string>,
) {
  const body = new URLSearchParams();
  body.set('mode', 'payment');
  body.set('success_url', `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  body.set('cancel_url', `${origin}/checkout/cancel`);
  body.set('shipping_address_collection[allowed_countries][0]', 'US');
  body.set('phone_number_collection[enabled]', 'true');

  items.forEach((item, index) => {
    const product = SERVER_PRODUCTS[item.id];
    body.set(`line_items[${index}][quantity]`, String(item.quantity));
    body.set(`line_items[${index}][price_data][currency]`, 'usd');
    body.set(`line_items[${index}][price_data][unit_amount]`, String(product.unitAmount));
    body.set(`line_items[${index}][price_data][product_data][name]`, product.name);
  });

  for (const [key, value] of Object.entries(metadata)) {
    if (value) body.set(`metadata[${key}]`, value);
  }

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });

  const payload = (await response.json()) as { url?: string; error?: { message?: string } };
  if (!response.ok || !payload.url || !payload.url.startsWith('https://checkout.stripe.com/')) {
    throw new Error(payload.error?.message || 'Stripe checkout could not be created.');
  }
  return payload.url;
}

export async function POST(request: Request) {
  if (request.method !== 'POST') {
    return json(405, { code: 'METHOD_NOT_ALLOWED', message: 'Use POST.' });
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return json(400, { code: 'INVALID_JSON', message: 'Send a JSON cart.' });
  }

  const items = parseItems(body.items);
  if (!items) {
    return json(400, { code: 'INVALID_CART', message: 'Cart items are missing or invalid.' });
  }

  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secret) {
    return json(503, {
      code: 'STRIPE_NOT_CONFIGURED',
      message: 'Online checkout is ready for Stripe keys to be connected.',
    });
  }

  const origin = resolveAppOrigin(request);
  if (!origin) {
    return json(400, { code: 'INVALID_ORIGIN', message: 'Checkout origin is not allowed.' });
  }

  const details = body.brandDetails ?? {};
  const metadata = {
    businessName: clip(details.businessName, 80),
    industry: clip(details.industry, 40),
    accentColor: clip(details.accentColor, 20),
    website: safeWebsite(details.website),
    notes: clip(details.notes, MAX_METADATA),
  };

  try {
    const url = await createStripeSession(secret, origin, items, metadata);
    return json(200, { url });
  } catch {
    return json(502, { code: 'STRIPE_ERROR', message: 'Checkout could not be started. Try again or email the kit.' });
  }
}

export default async function handler(
  req: { method?: string; headers: Record<string, string | string[] | undefined>; body?: unknown },
  res: { status: (code: number) => { json: (body: unknown) => void; setHeader?: (k: string, v: string) => void } },
) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === 'string') headers.set(key, value);
  }
  const request = new Request('https://localhost/api/checkout', {
    method: req.method || 'GET',
    headers,
    body: req.method === 'POST' ? JSON.stringify(req.body ?? {}) : undefined,
  });
  const response = await POST(request);
  const payload = await response.json();
  res.status(response.status).json(payload);
}
