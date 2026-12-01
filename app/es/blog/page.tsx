import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import EsSiloNav from '@/components/es/EsSiloNav';
import { ES_BUYER_GUIDES } from '@/lib/es-guides';
import { ES_CATEGORIES } from '@/lib/es-categories';

const BASE_URL = 'https://www.whiskeyeurope.org';
const PAGE_URL = `${BASE_URL}/es/blog`;
const PAGE_TITLE = 'Guías de Compra de Whisky, Bourbon y Coñac | España';
const PAGE_DESCRIPTION =
  'Guías expertas en España: Bourbon vs Whiskey, mejor whisky japonés y Hibiki, inversión en The Macallan y comparativa Hennessy VS, VSOP y XO.';

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      'es-ES': PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Whiskey Europe',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function EsBlogHubPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    inLanguage: 'es-ES',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ES_BUYER_GUIDES.map((guide, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: guide.h1,
        url: `${BASE_URL}/es/blog/${guide.slug}`,
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'España',
        item: `${BASE_URL}/es`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Guías de Compra',
        item: PAGE_URL,
      },
    ],
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div lang="es-ES" className="min-h-screen bg-white text-black flex flex-col justify-between">
        <div>
          <Header />
          <EsSiloNav activeSlug="blog" />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
              <Link href="/" className="hover:text-black transition-colors">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/es" className="hover:text-black transition-colors">
                España
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-black font-semibold">Guías de Compra</span>
            </nav>

            {/* Header */}
            <header className="space-y-4 border-b border-zinc-200 pb-8 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
                Editorial Comercial · Whiskey Europe España
              </p>
              <h1 className="font-serif font-bold text-3xl sm:text-5xl text-black tracking-tight leading-[1.1]">
                Guías de Compra de Whisky, Bourbon y Coñac en España
              </h1>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
                Comparativas técnicas, orientación de precios en euros (€), consejos de autenticidad y selección de botellas para aficionados, coleccionistas y profesionales de la hostelería en España.
              </p>
            </header>

            {/* 4 Pillar Buyer Guides Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ES_BUYER_GUIDES.map((guide) => (
                <article
                  key={guide.slug}
                  className="group border border-zinc-200 hover:border-black rounded-xl overflow-hidden bg-white flex flex-col transition-all"
                >
                  <Link href={`/es/blog/${guide.slug}`} className="relative h-56 w-full bg-zinc-100 block overflow-hidden">
                    <Image
                      src={guide.heroImage}
                      alt={guide.heroImageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
                        <span className="font-semibold text-amber-800">{guide.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          {guide.readTime}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.publishedDate}</span>
                      </div>
                      <h2 className="font-serif font-bold text-2xl text-black group-hover:text-amber-800 leading-snug">
                        <Link href={`/es/blog/${guide.slug}`}>{guide.h1}</Link>
                      </h2>
                      <p className="text-sm text-zinc-700 leading-relaxed">{guide.heroSummary}</p>
                    </div>
                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                      <Link
                        href={`/es/${guide.relatedCategorySlug}`}
                        className="text-xs font-semibold text-zinc-600 hover:text-black"
                      >
                        {guide.relatedCategoryLabel}
                      </Link>
                      <Link
                        href={`/es/blog/${guide.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-amber-800"
                      >
                        <span>Leer guía</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            {/* Cross-link to all 6 category silos */}
            <section className="border-t border-zinc-200 pt-10 space-y-4">
              <h2 className="font-serif font-bold text-2xl text-black">
                Categorías Comerciales Relacionadas en España
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ES_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={cat.urlPath}
                    className="p-4 border border-zinc-200 hover:border-black rounded-lg flex items-center justify-between text-sm font-bold text-black hover:text-amber-800 transition-colors"
                  >
                    <span>{cat.navLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          </main>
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
