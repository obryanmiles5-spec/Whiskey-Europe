/**
 * Payment Methods Configuration - Whiskey Europe
 * Accepted Payment Modes:
 * 1. Bank Transfer
 * 2. Wire Transfer
 * 3. USDT
 * 4. PayPal
 *
 * NOTE: As per policy, no payment details are hardcoded on the site.
 * Payment details and transfer references are generated and provided upon new orders.
 */

export interface PaymentMethodConfig {
  id: 'bank_transfer' | 'wire_transfer' | 'usdt' | 'paypal';
  name: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const ACCEPTED_PAYMENT_MODES: PaymentMethodConfig[] = [
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    subtitle: 'SEPA & Direct Bank Transfer',
    description: 'Direct bank account transfer details (IBAN, BIC/SWIFT, and unique order reference) are provided upon placing your new order and dispatched to your email.',
    badge: 'Details Provided Upon Order',
  },
  {
    id: 'wire_transfer',
    name: 'Wire Transfer',
    subtitle: 'International SWIFT Wire',
    description: 'International SWIFT wire transfer coordinates (Beneficiary bank, SWIFT code, and account routing) are provided upon order submission.',
    badge: 'Details Provided Upon Order',
  },
  {
    id: 'usdt',
    name: 'USDT',
    subtitle: 'Tether USDT (TRC20 / ERC20)',
    description: 'A verified USDT deposit address and network QR code are generated and provided upon placing your new order for discrete, instantaneous settlement.',
    badge: 'Details Provided Upon Order',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    subtitle: 'PayPal Transfer & Invoice',
    description: 'Personalized PayPal payment details and secure transfer invoice instructions are provided upon order submission and sent to your email.',
    badge: 'Details Provided Upon Order',
  },
];
