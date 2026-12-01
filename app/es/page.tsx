import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Building2,
  CreditCard,
  BookOpen,
  Layers,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import EsSiloNav from '@/components/es/EsSiloNav';
import { ES_CATEGORIES } from '@/lib/es-categories';
import { ES_BUYER_GUIDES } from '@/lib/es-guides';

const BASE_URL = 'https://www.whiskeyeurope.org';
const PAGE_URL = `${BASE_URL}/es`;
const PAGE_TITLE = 'Comprar Whisky, Bourbon y Coñac en España | Whiskey Europe';
const PAGE_DESCRIPTION =
  "Tienda online de whisky japonés, bourbon, Macallan, Ballantine's y Hennessy en España. Envío 24-48h asegurado, IVA incluido, Bizum y suministro B2B.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      'es-ES': PAGE_URL,
      'x-default': BASE_URL,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Whiskey Europe',
    locale: 'es_ES',
    type: 'website',
    images: [
      {
        url: 'https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6',
        width: 1200,
        height: 630,
        alt: 'Whiskey Europe España — Tienda online de whisky japonés, bourbon, Macallan y Hennessy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6'],
  },
};

export default function EsHubPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    inLanguage: 'es-ES',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Whiskey Europe',
      url: BASE_URL,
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
        item: PAGE_URL,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Categorías de Whisky, Bourbon y Coñac en España — Whiskey Europe',
    itemListElement: ES_CATEGORIES.map((cat, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: cat.h1,
      url: `${BASE_URL}${cat.urlPath}`,
    })),
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div lang="es-ES" className="min-h-screen bg-white text-black flex flex-col justify-between">
        <div>
          <Header />
          <EsSiloNav activeSlug="home" />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
            {/* Editorial Spain Hero */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-zinc-200 pb-12">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
                  Whiskey Europe España · Mercado Español (EUR €)
                </p>
                <h1 className="font-serif font-bold text-3xl sm:text-5xl text-black tracking-tight leading-[1.08]">
                  Comprar Whisky, Bourbon, Whisky Japonés y Coñac en España
                </h1>
                <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-2xl">
                  Bodega especializada para coleccionistas, particulares y hostelería HoReCa en España. Accede a precios directos en ediciones asignadas, single malts escoceses, whisky japonés de destilería, bourbon de Kentucky y coñac Hennessy con envío asegurado en 24–48 horas a Península y Baleares, sin retrasos aduaneros y con IVA incluido.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors"
                  >
                    <span>Explorar Bodega Completa</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/es/blog"
                    className="inline-flex items-center gap-2 border border-black hover:bg-zinc-100 text-black font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors"
                  >
                    <span>Guías de Compra España</span>
                    <BookOpen className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-72 sm:h-80 w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-950">
                  <Image
                    src="https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6"
                    alt="Colección de whisky japonés, bourbon, Macallan y Hennessy en Whiskey Europe España"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>

            {/* 6 Category Silo Cards */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                    Categorías Principales en España
                  </p>
                  <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
                    Explora Nuestras Colecciones por Silo
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 max-w-md">
                  Precios competitivos en euros (€), stock verificado en bodega europea y entrega rápida 24–48h en toda España.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ES_CATEGORIES.map((cat) => {
                  const leadImg =
                    cat.productTemplates[0]?.imageSrc ||
                    'https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6';
                  const leadAlt = cat.productTemplates[0]?.imageAlt || cat.h1;
                  return (
                    <Link
                      key={cat.slug}
                      href={cat.urlPath}
                      className="group border border-zinc-200 hover:border-black rounded-xl overflow-hidden bg-white flex flex-col transition-all"
                    >
                      <div className="relative h-48 w-full bg-zinc-50 overflow-hidden p-4">
                        <Image
                          src={leadImg}
                          alt={leadAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider">
                            {cat.navLabel} · {cat.urlPath}
                          </div>
                          <h3 className="font-serif font-bold text-xl text-black group-hover:text-amber-800 transition-colors leading-snug">
                            {cat.h1}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-3">
                            {cat.metaDescription}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-black">
                          <span>Ver categoría y fichas técnicas</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Spain Competitive Advantages & B2C / B2B HoReCa Trust */}
            <section className="bg-zinc-950 text-white rounded-2xl p-8 sm:p-10 space-y-8">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                  Logística, Fiscalidad y Pagos en España
                </p>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white">
                  Garantía Whiskey Europe para Particulares (B2C) y Hostelería (B2B HoReCa)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2.5 border-t border-zinc-800 pt-5">
                  <Truck className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-base text-white">
                    Envío 24–48h Asegurado
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Entrega rápida con embalaje anti-rotura de alta densidad en toda la Península y Baleares, sin demoras ni trámites de aduanas.
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-zinc-800 pt-5">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-base text-white">
                    100 % Auténtico e IVA Incluido
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Impuestos especiales liquidados y trazabilidad completa en cada botella, desde ediciones cotidianas hasta referencias de subasta.
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-zinc-800 pt-5">
                  <Building2 className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-base text-white">
                    Suministro B2B y HoReCa
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Tarifas de distribuidor y factura oficial con IVA desglosado para restaurantes, coctelerías, hoteles y tiendas especializadas en España.
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-zinc-800 pt-5">
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-base text-white">
                    Métodos de Pago Locales
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Confianza de compra en España con referencias locales de pago: Bizum, Visa/Mastercard, PayPal y transferencia bancaria SEPA.
                  </p>
                </div>
              </div>
            </section>

            {/* 4 Commercial Pillar Buyer Guides Showcase */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                    Contenido Editorial Comercial
                  </p>
                  <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
                    Guías de Compra Especializadas para España
                  </h2>
                </div>
                <Link
                  href="/es/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black hover:text-amber-800"
                >
                  <span>Ver todas las guías</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ES_BUYER_GUIDES.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/es/blog/${guide.slug}`}
                    className="group border border-zinc-200 hover:border-black rounded-xl p-6 bg-zinc-50 hover:bg-white transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-600">
                        <span className="font-semibold text-amber-800">{guide.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readTime}</span>
                      </div>
                      <h3 className="font-serif font-bold text-xl text-black group-hover:text-amber-800 leading-snug">
                        {guide.h1}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {guide.heroSummary}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-black pt-2">
                      <span>Leer guía completa</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Silo & URL Architecture Directory Table */}
            <section className="space-y-4 border-t border-zinc-200 pt-10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800">
                <Layers className="w-4 h-4" />
                <span>Arquitectura de Silos y Directorio de Categorías España</span>
              </div>
              <h2 className="font-serif font-bold text-2xl text-black">
                Mapa de URLs y Categorías de Whiskey Europe España
              </h2>
              <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-950 text-white">
                      <th className="py-3.5 px-4 font-semibold">Ruta URL</th>
                      <th className="py-3.5 px-4 font-semibold">Silo / Sección</th>
                      <th className="py-3.5 px-4 font-semibold">Título SEO</th>
                      <th className="py-3.5 px-4 font-semibold">Enfoque Comercial</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white">
                    {ES_CATEGORIES.map((cat) => (
                      <tr key={cat.slug} className="hover:bg-zinc-50 transition-colors">
                        <td className="py-3.5 px-4 font-mono text-xs text-amber-900 font-semibold whitespace-nowrap">
                          <Link href={cat.urlPath} className="hover:underline">
                            {cat.urlPath}/
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-black">{cat.navLabel}</td>
                        <td className="py-3.5 px-4 text-zinc-700">{cat.titleTag}</td>
                        <td className="py-3.5 px-4 text-zinc-600">{cat.metaDescription}</td>
                      </tr>
                    ))}
                    <tr className="hover:bg-zinc-50 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs text-amber-900 font-semibold whitespace-nowrap">
                        <Link href="/es/blog" className="hover:underline">
                          /es/blog/
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-black">Guías de Compra</td>
                      <td className="py-3.5 px-4 text-zinc-700">
                        Guías de Compra de Whisky, Bourbon y Coñac | España
                      </td>
                      <td className="py-3.5 px-4 text-zinc-600">
                        4 guías pilar comparativas (Bourbon vs Whiskey, Whisky Japonés &amp; Hibiki, Inversión Macallan, Hennessy VS/VSOP/XO).
                      </td>
                    </tr>
                  </tbody>
                </table>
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
