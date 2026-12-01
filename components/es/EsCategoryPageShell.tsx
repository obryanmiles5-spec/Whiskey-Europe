import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import { EsCategorySilo } from '@/lib/es-types';
import EsSiloNav from './EsSiloNav';
import EsCategoryView from './EsCategoryView';

interface EsCategoryPageShellProps {
  category: EsCategorySilo;
}

export default function EsCategoryPageShell({ category }: EsCategoryPageShellProps) {
  const baseUrl = 'https://www.whiskeyeurope.org';
  const pageUrl = `${baseUrl}${category.urlPath}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'España',
        item: `${baseUrl}/es`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.navLabel,
        item: pageUrl,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.h1,
    description: category.metaDescription,
    url: pageUrl,
    inLanguage: 'es-ES',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Whiskey Europe',
      url: baseUrl,
    },
  };

  const productSchemas = category.productTemplates.map((tpl) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: tpl.skuName,
    description: tpl.description,
    image: tpl.imageSrc,
    brand: {
      '@type': 'Brand',
      name: category.navLabel,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: pageUrl,
      seller: {
        '@type': 'Organization',
        name: 'Whiskey Europe',
      },
    },
  }));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: category.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {productSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div lang="es-ES" className="min-h-screen bg-white text-black flex flex-col justify-between">
        <div>
          <Header />
          <EsSiloNav activeSlug={category.slug} />
          <EsCategoryView category={category} />
        </div>

        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <SearchOverlay />
        <CheckoutModal />
        <AgeVerificationModal />
      </div>
    </CartProvider>
  );
}
