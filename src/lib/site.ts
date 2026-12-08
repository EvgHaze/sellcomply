export const SITE = {
  name: 'SellComply',
  tagline: 'EU compliance for cross-border sellers',
  description:
    'Free GPSR and EPR compliance checker for Amazon, eBay, Etsy and Shopify sellers. Find out what you must register, label and declare to sell into the EU — in minutes.',
  url: 'https://evghaze.github.io/sellcomply',
  email: 'hello@sellcomply.eu',
  lastVerified: '2026-12-08',
  // Filled in when the payment provider is connected (see /pack/).
  checkoutUrl: '',
  price: '€39',
  /** Analytics: 'none' | 'ga4' | 'plausible'. */
  analytics: { provider: 'none' as 'none' | 'ga4' | 'plausible', id: '' },
} as const;

export const NAV = [
  { href: '/checker/', label: 'Compliance check' },
  { href: '/gpsr/', label: 'GPSR' },
  { href: '/epr/', label: 'EPR' },
  { href: '/guides/', label: 'Guides' },
  { href: '/pack/', label: 'Compliance pack', cta: true },
];

export const COUNTRIES_TIER1 = ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PL', 'SE', 'IE', 'PT', 'DK'];
