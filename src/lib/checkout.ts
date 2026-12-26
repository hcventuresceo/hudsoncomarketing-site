import type { KitState } from './kit';
import { PRODUCTS } from '../data/catalog';

export interface CheckoutResult {
  ok: boolean;
  url?: string;
  code?: string;
  message?: string;
}

export function cartPayload(kit: KitState) {
  return {
    items: PRODUCTS.filter((product) => kit.quantities[product.id] > 0).map((product) => ({
      id: product.id,
      quantity: kit.quantities[product.id],
    })),
    brandDetails: {
      businessName: kit.businessName,
      industry: kit.industry,
      accentColor: kit.accentColor,
      website: kit.website,
      notes: kit.notes,
    },
  };
}

export async function startCheckout(kit: KitState): Promise<CheckoutResult> {
  const payload = cartPayload(kit);
  if (payload.items.length === 0) {
    return { ok: false, code: 'EMPTY_CART', message: 'Add at least one brand asset before checkout.' };
  }

  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as { url?: string; code?: string; message?: string };
    if (response.status === 503 && data.code === 'STRIPE_NOT_CONFIGURED') {
      return {
        ok: false,
        code: 'STRIPE_NOT_CONFIGURED',
        message: data.message || 'Online checkout is ready for Stripe keys to be connected.',
      };
    }
    if (!response.ok || !data.url || !data.url.startsWith('https://checkout.stripe.com/')) {
      return {
        ok: false,
        code: data.code || 'CHECKOUT_FAILED',
        message: data.message || 'Checkout could not be started.',
      };
    }
    return { ok: true, url: data.url };
  } catch {
    return { ok: false, code: 'CHECKOUT_FAILED', message: 'Checkout could not be started.' };
  }
}
