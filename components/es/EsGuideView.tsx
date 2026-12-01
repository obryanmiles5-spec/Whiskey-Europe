'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronDown, BookOpen } from 'lucide-react';
import { EsBuyerGuide } from '@/lib/es-types';
import { ES_BUYER_GUIDES } from '@/lib/es-guides';

interface EsGuideViewProps {
  guide: EsBuyerGuide;
}

export default function EsGuideView({ guide }: EsGuideViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const otherGuides = ES_BUYER_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-black transition-colors">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/es" className="hover:text-black transition-colors">
          España
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/es/blog" className="hover:text-black transition-colors">
          Guías de Compra
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-black font-semibold line-clamp-1">{guide.h1}</span>
      </nav>

      {/* Editorial Header */}
      <header className="space-y-5 border-b border-zinc-200 pb-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-600">
          <span className="font-semibold text-amber-800">{guide.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>Actualizado {guide.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.author}</span>
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-black tracking-tight leading-[1.12]">
          {guide.h1}
        </h1>

        <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
          {guide.heroSummary}
        </p>

        <div className="relative h-64 sm:h-80 w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 mt-4">
          <Image
            src={guide.heroImage}
            alt={guide.heroImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      {/* Body Sections */}
      <article className="space-y-10">
        {guide.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="space-y-4">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black tracking-tight">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i} className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}

        {/* Comparison Matrix */}
        <section className="space-y-4 pt-4">
          <h2 className="font-serif font-bold text-2xl text-black">
            {guide.comparisonTitle}
          </h2>
          <div className="overflow-x-auto border border-zinc-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-950 text-white">
                  {guide.comparisonHeaders.map((h, i) => (
                    <th key={i} className="py-3.5 px-4 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white">
                {guide.comparisonRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-zinc-50 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3.5 px-4 ${
                          cIdx === 0 ? 'font-bold text-black' : 'text-zinc-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Commercial CTA Box */}
        <section className="bg-zinc-950 text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Whiskey Europe España · Envío 24–48h Asegurado
            </p>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
              ¿Listo para elegir tu botella en España?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300">
              IVA incluido, cero aduanas, pago con Bizum, Visa/Mastercard, PayPal o transferencia y facturas B2B.
            </p>
          </div>
          <Link
            href={`/es/${guide.relatedCategorySlug}`}
            className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors shrink-0"
          >
            <span>{guide.relatedCategoryLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* FAQs */}
        <section className="space-y-5 border-t border-zinc-200 pt-10">
          <h2 className="font-serif font-bold text-2xl text-black">
            Preguntas Frecuentes sobre esta Guía
          </h2>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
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
      </article>

      {/* Related Guides */}
      <section className="border-t border-zinc-200 pt-10 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif font-bold text-xl text-black">Otras Guías de Compra en España</h2>
          <Link
            href="/es/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-black"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Todas las guías</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {otherGuides.map((og) => (
            <Link
              key={og.slug}
              href={`/es/blog/${og.slug}`}
              className="p-5 bg-zinc-50 hover:bg-white border border-zinc-200 hover:border-black rounded-xl transition-colors space-y-2 group"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-800">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{og.readTime}</span>
              </div>
              <h3 className="font-serif font-bold text-base text-black group-hover:text-amber-800 leading-snug">
                {og.h1}
              </h3>
              <p className="text-xs text-zinc-600 line-clamp-2">{og.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
