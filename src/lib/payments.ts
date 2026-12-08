/**
 * Payment configuration. One place to switch the rails on.
 *
 * Nothing here requires a backend: every rail is a hosted checkout link, a
 * wallet address, or a payment link from a provider that delivers the file.
 * Fill the values in, redeploy, and the buttons go live.
 */
export interface Rail {
  id: string;
  label: string;
  hint: string;
  enabled: boolean;
  url?: string;
  /** For manual crypto settlement. */
  address?: string;
  network?: string;
  icon: 'card' | 'crypto' | 'ru';
}

export const PRICE = {
  amount: 39,
  currency: 'EUR',
  display: '€39',
  product: 'SellComply — EU Compliance Pack',
};

export const RAILS: Rail[] = [
  {
    id: 'card',
    label: 'Card, Apple Pay, Google Pay',
    hint: 'Stripe, Paddle or Lemon Squeezy checkout. Instant download after payment.',
    enabled: false,
    url: '',
    icon: 'card',
  },
  {
    id: 'crypto',
    label: 'Crypto — USDT, USDC, BTC, ETH',
    hint: 'Hosted crypto invoice (NOWPayments, CoinGate or Coinbase Commerce) or a direct transfer to the wallet below.',
    enabled: true,
    url: '',
    address: '',
    network: 'USDT · TRC20',
    icon: 'crypto',
  },
  {
    id: 'ru',
    label: 'Карта РФ / СБП',
    hint: 'ЮKassa, CloudPayments или Boosty. Для покупателей из России и СНГ.',
    enabled: false,
    url: '',
    icon: 'ru',
  },
];

/** Wallet addresses for direct settlement, per asset. */
export const WALLETS = [
  { asset: 'USDT', network: 'TRC20 (Tron)', address: '' },
  { asset: 'USDC', network: 'ERC20 (Ethereum)', address: '' },
  { asset: 'BTC', network: 'Bitcoin', address: '' },
  { asset: 'ETH', network: 'Ethereum', address: '' },
];

export const isConfigured = () => RAILS.some((r) => r.enabled && (r.url || r.address));
