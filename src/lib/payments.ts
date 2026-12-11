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

/** Project receiving wallet. Key file lives outside git (ops/wallet/). */
export const EVM = '0x8267731a39aEf03490b95Fe3d0a0A2EF88760b70';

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
    label: 'Crypto — ETH, USDC, USDT (EVM)',
    hint: 'Direct transfer to the wallet below, or a hosted invoice once a processor is connected. Send the equivalent of €39 and email the transaction hash.',
    enabled: true,
    url: '',
    address: EVM,
    network: 'Ethereum / EVM',
    icon: 'crypto',
  },
  {
    id: 'ru',
    label: 'Карта РФ / СБП · Russian cards',
    hint: 'ЮKassa, CloudPayments или Boosty. Для покупателей из России и СНГ.',
    enabled: false,
    url: '',
    icon: 'ru',
  },
];

/** Wallet addresses for direct settlement, per asset. */
export const WALLETS = [
  { asset: 'ETH', network: 'Ethereum mainnet', address: EVM },
  { asset: 'USDC', network: 'ERC20 (Ethereum)', address: EVM },
  { asset: 'USDT', network: 'ERC20 (Ethereum)', address: EVM },
  { asset: 'USDC', network: 'Base / Arbitrum / Polygon', address: EVM },
];

export const isConfigured = () => RAILS.some((r) => r.enabled && (r.url || r.address));
