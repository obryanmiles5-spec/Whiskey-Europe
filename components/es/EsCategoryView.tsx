'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Eye,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Wine,
  BookOpen,
  ShieldCheck,
  Truck,
  Building2,
} from 'lucide-react';
import { EsCategorySilo } from '@/lib/es-types';
import { WHISKEY_COLLECTION, Whiskey } from '@/lib/whiskeys';
import { useCart } from '@/lib/cart-context';
import { ES_CATEGORIES } from '@/lib/es-categories';

interface EsCategoryViewProps {
  category: EsCategorySilo;
}

function getMatchingBottles(filter: string): Whiskey[] {
  const lower = filter.toLowerCase();
  const matched = WHISKEY_COLLECTION.filter((w) => {
    if (lower === 'bourbon') {
      return (
        w.category === 'Bourbon' ||
        w.type.toLowerCase().includes('bourbon') ||
        w.country === 'United States'
      );
    }
    if (lower === 'japanese') {
      return w.category === 'Japanese' || w.country === 'Japan';
    }
    if (lower === 'macallan') {
      return (
        w.category === 'Macallan' ||
        w.distillery.toLowerCase().includes('macallan') ||
        w.name.toLowerCase().includes('macallan')
      );
    }
    if (lower === "ballantine's") {
      return (
        w.category === 'Ballantines' ||
        w.category === "Ballantine's" ||
        w.distillery.toLowerCase().includes('ballantine') ||
        w.name.toLowerCase().includes('ballantine')
      );
    }
    if (lower === 'old and rare') {
      return w.category === 'Old and Rare' || w.isRare;
    }
    if (lower === 'hennessy') {
      return (
        w.category === 'Hennessy' ||
        w.distillery.toLowerCase().includes('hennessy') ||
        w.name.toLowerCase().includes('hennessy')
      );
    }
    return false;
  });

  return matched.slice(0, 8);
}

export default function EsCategoryView({ category }: EsCategoryViewProps) {
  const { addToCart, setQuickViewWhiskey } = useCart();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [activeTemplateIdx, setActiveTemplateIdx] = useState<number>(0);

  const bottles = getMatchingBottles(category.shopCategoryFilter);
  const activeTemplate = category.productTemplates[activeTemplateIdx] || category.productTemplates[0];
  const siblingCategories = ES_CATEGORIES.filter((c) => c.slug !== category.slug);

  const handleAdd = (bottle: Whiskey) => {
    addToCart(bottle, 1);
    setAddedId(bottle.id);
    setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
        <Link href="/" className="hover:text-black transition-colors">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/es" className="hover:text-black transition-colors">
          España
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-black font-semibold">{category.navLabel}</span>
      </nav>

      {/* Editorial Hero */}
      <header className="border-b border-zinc-200 pb-10 space-y-5 max-w-4xl">
        <p className="text-xs uppercase tracking-[0.18em] text-amber-700 font-semibold">
          {category.eyebrow}
        </p>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-black tracking-tight leading-[1.12]">
          {category.h1}
        </h1>

        <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
          {category.heroIntro}
        </p>

        {/* Quiet inline trust signals & section jump links */}
        <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600">
          <a href="#catalogo-vivo" className="font-semibold text-black underline underline-offset-4 hover:text-amber-700">
            Ver botellas disponibles ({bottles.length})
          </a>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <a href="#comparativa-precios" className="hover:text-black transition-colors">
            Tabla de precios EUR
          </a>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <a href="#fichas-producto" className="hover:text-black transition-colors">
            Fichas de cata
          </a>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <a href="#preguntas-frecuentes" className="hover:text-black transition-colors">
            Preguntas frecuentes
          </a>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <Link
            href={`/shop?category=${encodeURIComponent(category.shopCategoryFilter)}`}
            className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:text-black transition-colors"
          >
            <span>Abrir catálogo completo en tienda</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Live Curated Bottles Grid from WHISKEY_COLLECTION */}
      <section id="catalogo-vivo" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200 pb-4">
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
              Botellas Seleccionadas con Envío 24–48h en España
            </h2>
            <p className="text-sm text-zinc-600">
              Precios directos en EUR con IVA incluido · Stock verificado en bodega climatizada europea
            </p>
          </div>
          <Link
            href={`/shop?category=${encodeURIComponent(category.shopCategoryFilter)}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black border-b-2 border-black pb-0.5 hover:text-amber-700 hover:border-amber-700 transition-colors self-start sm:self-auto"
          >
            <span>Explorar toda la colección</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bottles.map((bottle) => {
            const isAdded = addedId === bottle.id;
            return (
              <article
                key={bottle.id}
                className="bg-zinc-950 text-white border border-zinc-800 rounded-xl p-4 flex flex-col justify-between group hover:border-amber-500/70 transition-colors"
              >
                <div>
                  <div className="relative h-60 w-full rounded-lg overflow-hidden bg-white mb-4">
                    {bottle.image ? (
                      <Image
                        src={bottle.image}
                        alt={`Comprar ${bottle.name} al mejor precio en España - Whiskey Europe`}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-amber-500">
                        <Wine className="w-8 h-8" />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setQuickViewWhiskey(bottle)}
                      className="absolute inset-x-3 bottom-3 bg-white/95 hover:bg-amber-500 text-black font-semibold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Vista Rápida</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-amber-400 font-medium mb-1">
                    {bottle.distillery} · {bottle.volumeMl}ml · {bottle.abv}%
                  </p>

                  <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-300 transition-colors line-clamp-2 min-h-[3rem]">
                    <Link href={`/shop/${bottle.slug || bottle.id}`} className="hover:underline">
                      {bottle.name}
                    </Link>
                  </h3>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-800 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif font-bold text-lg text-white tabular-nums">
                      €{bottle.price.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[11px] text-zinc-400">IVA incl. · 24–48h</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(bottle)}
                    className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 hover:bg-amber-500 text-black'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Añadido al Carrito</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Añadir al Carrito</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* High-Converting Spanish Editorial SEO Copy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-zinc-200 pt-12">
        <div className="lg:col-span-8 space-y-10">
          {category.editorialSections.map((sec) => (
            <div key={sec.id} id={sec.id} className="space-y-4">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-zinc-800 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Sticky Spain Commercial & HoReCa Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-24">
            <div className="space-y-1 border-b border-zinc-200 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-800">
                Ventajas Whiskey Europe España
              </p>
              <h3 className="font-serif font-bold text-xl text-black">
                Compra Particular (B2C) y Hostelería (B2B)
              </h3>
            </div>

            <div className="space-y-4 text-xs text-zinc-700 leading-relaxed">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-black">Entrega 24–48h Península y Baleares</p>
                  <p>Embalaje certificado anti-rotura, seguro integral y cero demoras aduaneras.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-black">100 % Auténtico · Impuestos Pagados</p>
                  <p>Precios finales en euros (EUR) con IVA incluido y trazabilidad de lote verificada.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-black">Suministro B2B HoReCa y Distribuidores</p>
                  <p>Facturas con desglose de IVA para bares, hoteles, restaurantes y tiendas en España.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                Guía de Compra Recomendada
              </p>
              <Link
                href={`/es/blog/${category.relatedGuideSlug}`}
                className="flex items-center justify-between gap-3 p-3.5 bg-white border border-zinc-300 hover:border-black rounded-lg transition-colors group"
              >
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-xs font-bold text-black group-hover:text-amber-800 leading-snug">
                    {category.relatedGuideTitle}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-black shrink-0" />
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {/* Editorial Comparison Table */}
      <section id="comparativa-precios" className="space-y-4 border-t border-zinc-200 pt-12">
        <div className="space-y-1">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
            {category.comparisonHeading}
          </h2>
          <p className="text-sm text-zinc-600">{category.comparisonSubtitle}</p>
        </div>

        <div className="overflow-x-auto border border-zinc-200 rounded-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="py-3.5 px-4 font-semibold">Expresión / Referencia</th>
                <th className="py-3.5 px-4 font-semibold">Estilo / Origen</th>
                <th className="py-3.5 px-4 font-semibold">Edad / Grado</th>
                <th className="py-3.5 px-4 font-semibold">Formatos</th>
                <th className="py-3.5 px-4 font-semibold">Precio España (EUR)</th>
                <th className="py-3.5 px-4 font-semibold">Perfil de Cata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 bg-white">
              {category.comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-black">{row.expression}</td>
                  <td className="py-3.5 px-4 text-zinc-700">{row.originOrStyle}</td>
                  <td className="py-3.5 px-4 text-zinc-700">{row.ageOrGrade}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-zinc-700">{row.volumes}</td>
                  <td className="py-3.5 px-4 font-semibold text-amber-800 tabular-nums whitespace-nowrap">
                    {row.priceRangeEur}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-700">{row.tastingProfile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Structured Spanish Product Page Template Showcase */}
      <section id="fichas-producto" className="space-y-6 border-t border-zinc-200 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-amber-800 font-semibold">
              Plantillas de Producto Optimizadas para Google España
            </p>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
              Fichas Técnicas y Notas de Cata Destacadas
            </h2>
          </div>

          {category.productTemplates.length > 1 && (
            <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg self-start">
              {category.productTemplates.map((tpl, idx) => (
                <button
                  key={tpl.skuName}
                  type="button"
                  onClick={() => setActiveTemplateIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTemplateIdx === idx
                      ? 'bg-white text-black shadow-xs'
                      : 'text-zinc-600 hover:text-black'
                  }`}
                >
                  {tpl.skuName}
                </button>
              ))}
            </div>
          )}
        </div>

        {activeTemplate && (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 relative aspect-[4/5] w-full rounded-lg overflow-hidden bg-white border border-zinc-200">
              <Image
                src={activeTemplate.imageSrc}
                alt={activeTemplate.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2 border-b border-zinc-200 pb-4">
                <p className="text-xs text-zinc-500">
                  {activeTemplate.origin} · {activeTemplate.abv} · Formatos: {activeTemplate.volumeOptions}
                </p>
                <h3 className="font-serif font-bold text-2xl text-black leading-snug">
                  {activeTemplate.h1}
                </h3>
                <p className="text-sm text-zinc-600">{activeTemplate.subtitle}</p>
                <p className="text-lg font-serif font-bold text-amber-800 pt-1 tabular-nums">
                  {activeTemplate.indicativePrice}
                </p>
              </div>

              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                {activeTemplate.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-white border border-zinc-200 rounded-lg p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Nariz</p>
                  <p className="text-xs text-zinc-700 leading-relaxed">{activeTemplate.tastingNotes.nose}</p>
                </div>
                <div className="bg-white border border-zinc-200 rounded-lg p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Boca</p>
                  <p className="text-xs text-zinc-700 leading-relaxed">{activeTemplate.tastingNotes.palate}</p>
                </div>
                <div className="bg-white border border-zinc-200 rounded-lg p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Final</p>
                  <p className="text-xs text-zinc-700 leading-relaxed">{activeTemplate.tastingNotes.finish}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-200">
                <p className="text-xs text-zinc-600">{activeTemplate.b2cB2bNote}</p>
                <Link
                  href={`/shop?category=${encodeURIComponent(category.shopCategoryFilter)}`}
                  className="inline-flex items-center justify-center gap-2 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors shrink-0"
                >
                  <span>Consultar Stock en Tienda</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Visible Commercial FAQ Accordion (Synced with FAQPage JSON-LD) */}
      <section id="preguntas-frecuentes" className="space-y-6 border-t border-zinc-200 pt-12 max-w-4xl">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-amber-800 font-semibold">
            Preguntas Frecuentes · Respuestas de Sumiller
          </p>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
            Dudas Habituales sobre {category.navLabel} en España
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {category.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left font-serif font-bold text-base sm:text-lg text-black hover:text-amber-800 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-black' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-zinc-700 leading-relaxed pr-6">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Silo Internal Linking */}
      <section className="border-t border-zinc-200 pt-10 space-y-4">
        <h2 className="font-serif font-bold text-xl text-black">
          Explorar Otras Categorías de Destilados en España
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {siblingCategories.map((sib) => (
            <Link
              key={sib.slug}
              href={`/es/${sib.slug}`}
              className="p-4 bg-zinc-50 hover:bg-white border border-zinc-200 hover:border-black rounded-lg transition-colors space-y-1 group"
            >
              <p className="font-serif font-bold text-base text-black group-hover:text-amber-800">
                {sib.navLabel}
              </p>
              <p className="text-xs text-zinc-600 line-clamp-2">{sib.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
