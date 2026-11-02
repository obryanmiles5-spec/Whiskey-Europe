import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import QuickViewModal from '@/components/QuickViewModal';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import HowToCryptoClient from './HowToCryptoClient';

export const metadata: Metadata = {
  title: 'Payment Modes & How to Pay with USDT | Whiskey Europe',
  description:
    'Guide to purchasing rare whiskies with USDT (TRC20 / ERC20), Bank Transfer, Wire Transfer, and PayPal. Primary location: Europe, selling and shipping to all locations worldwide.',
  keywords: [
    'buy whiskey with usdt',
    'buy scotch with usdt',
    'whiskey europe payment methods',
    'whiskey europe usdt payment',
    'bank transfer whiskey europe',
    'wire transfer whiskey europe',
    'paypal whiskey europe',
  ],
  alternates: {
    canonical: 'https://www.whiskeyeurope.org/how-to-crypto',
  },
  openGraph: {
    title: 'Payment Modes & How to Pay with USDT | Whiskey Europe',
    description:
      'Guide to accepted payment modes: Bank Transfer, Wire Transfer, USDT, and PayPal. Primary location Europe, shipping worldwide to all locations.',
    url: 'https://www.whiskeyeurope.org/how-to-crypto',
    siteName: 'Whiskey Europe',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Payment Modes & How to Pay with USDT | Whiskey Europe',
    description:
      'Accepted payment modes: Bank Transfer, Wire Transfer, USDT, and PayPal at Whiskey Europe. Worldwide insured delivery.',
  },
};

export default function HowToCryptoPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.whiskeyeurope.org',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Payment Guide',
        item: 'https://www.whiskeyeurope.org/how-to-crypto',
      },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Pay with USDT & Accepted Payment Modes at Whiskey Europe',
    description:
      'A complete guide for purchasing rare spirits with USDT, Bank Transfer, Wire Transfer, and PayPal at Whiskey Europe.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Select Bottles & Proceed to Checkout',
        text: 'Select your rare whiskey allocations and proceed to checkout.',
      },
      {
        '@type': 'HowToStep',
        name: 'Choose Payment Mode',
        text: 'Select Bank Transfer, Wire Transfer, USDT, or PayPal as your preferred mode.',
      },
      {
        '@type': 'HowToStep',
        name: 'Receive Payment Details Upon Order',
        text: 'Payment details and unique order reference are generated upon placing your order.',
      },
      {
        '@type': 'HowToStep',
        name: 'Submit Proof of Payment',
        text: 'Provide your TXID or payment receipt to contact@whiskeyeurope.org for priority packaging.',
      },
    ],
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <div className="min-h-screen bg-white text-black flex flex-col justify-between selection:bg-black selection:text-white">
        <div>
          <Header />
          <main className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
            <HowToCryptoClient />
          </main>
        </div>

        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <CheckoutModal />
        <QuickViewModal />
        <AgeVerificationModal />
      </div>
    </CartProvider>
  );
}
