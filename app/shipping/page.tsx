import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import SearchOverlay from '@/components/SearchOverlay';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import { Truck, ShieldCheck, Box, Globe, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EU Shipping & Customs Policy | Whiskey Europe',
  description:
    'Door-to-door insured climate delivery across all 27 EU member states, duty clearance, and specialized spirits packaging.',
  alternates: {
    canonical: 'https://www.whiskeyeurope.org/shipping',
  },
  openGraph: {
    title: 'EU Shipping & Customs Policy | Whiskey Europe',
    description:
      'Door-to-door insured climate delivery across all 27 EU member states, duty clearance, and specialized spirits packaging.',
    url: 'https://www.whiskeyeurope.org/shipping',
    siteName: 'Whiskey Europe',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EU Shipping & Customs Policy | Whiskey Europe',
    description:
      'Door-to-door insured climate delivery across all 27 EU member states, duty clearance, and specialized spirits packaging.',
  },
};

export default function ShippingPage() {
  const shippingBreadcrumbs = {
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
        name: 'Shipping & Customs Policy',
        item: 'https://www.whiskeyeurope.org/shipping',
      },
    ],
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingBreadcrumbs) }}
      />
      <div className="min-h-screen bg-white text-black flex flex-col justify-between">
        <div>
          <Header />

          <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors bg-white px-3.5 py-2 rounded-lg border border-zinc-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c1612] border border-amber-900/50 text-amber-400 text-xs font-mono">
                <Truck className="w-3.5 h-3.5" />
                <span>EU LOGISTICS & TRANSIT</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-black">
                Shipping, Transit &amp; Customs Policy
              </h1>
              <p className="text-xs text-zinc-600">
                Primary Location: Europe Bonded Vaults • Worldwide Insured Dispatch to All Locations
              </p>
            </div>

            <div className="bg-white border border-[#28211a] rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-zinc-600 leading-relaxed font-light">
              <section className="space-y-2">
                <h2 className="font-serif font-bold text-lg text-black flex items-center gap-2">
                  <Globe className="w-4 h-4 text-amber-500" />
                  1. Delivery Destinations &amp; Transit Times
                </h2>
                <p>
                  Our primary facilities and vaults are based in Europe. We sell and ship to all locations worldwide, including Germany, France, the Netherlands, Italy, Spain, Ireland, Scandinavia, the United Kingdom, Switzerland, North America, Asia-Pacific, and global destinations. Transit averages 1–3 business days in Western Europe and 3–6 business days internationally with continuous courier temperature tracking.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif font-bold text-lg text-black flex items-center gap-2">
                  <Box className="w-4 h-4 text-amber-500" />
                  2. Bottle Packaging & Breakage Protection
                </h2>
                <p>
                  Every bottle is packed in custom molded shock-absorbing pulp or inflatable air-cushion chambers, designed to withstand drops and prevent thermal shock. Original presentation tubes, wooden cases, and decanter certificates are packaged securely alongside the bottles.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif font-bold text-lg text-black flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  3. 100% Transit Insurance
                </h2>
                <p>
                  All shipments are fully insured against loss, theft, and accidental transit damage. In the rare event of bottle breakage, we dispatch an immediate replacement or issue a full refund upon receipt of courier verification photos.
                </p>
              </section>
            </div>
          </main>
        </div>

        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <SearchOverlay />
        <AgeVerificationModal />
      </div>
    </CartProvider>
  );
}
