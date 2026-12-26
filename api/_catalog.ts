export const SERVER_PRODUCTS = {
  'business-cards': { name: 'Business Cards', unitAmount: 4900 },
  'nfc-tap-cards': { name: 'NFC Tap Cards', unitAmount: 5900 },
  'review-stands': { name: 'Review Stands', unitAmount: 5900 },
  'yard-signs': { name: 'Yard Signs', unitAmount: 7900 },
  'truck-decals': { name: 'Truck Decals', unitAmount: 14900 },
  'review-cards': { name: 'Review Cards', unitAmount: 2900 },
  'proposal-folders': { name: 'Proposal Folders', unitAmount: 6900 },
  'welcome-kits': { name: 'Welcome Kits', unitAmount: 19900 },
} as const;

export type ServerProductId = keyof typeof SERVER_PRODUCTS;

export function isServerProductId(value: string): value is ServerProductId {
  return value in SERVER_PRODUCTS;
}
