import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Building2, CreditCard } from 'lucide-react';
import { ES_CATEGORIES } from '@/lib/es-categories';

interface EsSiloNavProps {
  activeSlug?: string;
}

export default function EsSiloNav({ activeSlug }: EsSiloNavProps) {
  return (
    <div className="border-b border-zinc-200 bg-zinc-50">
      {/* Spain Trust & Logistics Bar (Clean unboxed typography, zero pill clutter) */}
      <div className="border-b border-zinc-200 bg-zinc-950 text-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-[11px] tracking-wide">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Truck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              Envío 24–48h Península y Baleares (Seguro Anti-Rotura)
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              100 % Auténtico · Cero Aduanas · IVA Incluido
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              B2C y Mayorista HoReCa (Factura IVA)
            </span>
            <span aria-hidden="true" className="hidden md:inline text-zinc-600">·</span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              Bizum · Visa/Mastercard · PayPal · Transferencia
            </span>
          </div>
        </div>
      </div>

      {/* Silo Sub-Navigation (Clean typographic underlines) */}
      <nav
        aria-label="Categorías Whiskey Europe España"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-6 py-3 text-xs font-semibold whitespace-nowrap">
          <Link
            href="/es"
            className={`pb-1 border-b-2 transition-colors ${
              activeSlug === 'home'
                ? 'border-black text-black font-bold'
                : 'border-transparent text-zinc-600 hover:text-black hover:border-zinc-400'
            }`}
          >
            España (Inicio)
          </Link>

          {ES_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/es/${cat.slug}`}
              className={`pb-1 border-b-2 transition-colors ${
                activeSlug === cat.slug
                  ? 'border-amber-600 text-black font-bold'
                  : 'border-transparent text-zinc-600 hover:text-black hover:border-zinc-400'
              }`}
            >
              {cat.navLabel}
            </Link>
          ))}

          <Link
            href="/es/blog"
            className={`pb-1 border-b-2 transition-colors ${
              activeSlug === 'blog'
                ? 'border-amber-600 text-black font-bold'
                : 'border-transparent text-zinc-600 hover:text-black hover:border-zinc-400'
            }`}
          >
            Guías de Compra
          </Link>
        </div>
      </nav>
    </div>
  );
}
