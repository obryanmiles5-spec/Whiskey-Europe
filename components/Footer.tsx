'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Send } from 'lucide-react';
import { subscribeNewsletterAction } from '@/app/actions/send-email';
import { useLanguage } from '@/lib/language-context';
import BrandLogo from '@/components/BrandLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Footer() {
  const { isEs } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubmitting(true);
    try {
      const res = await subscribeNewsletterAction(newsletterEmail);
      if (res.success) {
        setNewsletterStatus(
          isEs
            ? `¡Listo! Vale de bienvenida enviado a ${newsletterEmail}. Código: ${res.voucherCode}`
            : `Success! Welcome voucher sent to ${newsletterEmail}. Code: ${res.voucherCode}`
        );
        setNewsletterEmail('');
      } else {
        setNewsletterStatus(res.message);
      }
    } catch {
      setNewsletterStatus(
        isEs
          ? '¡Gracias por unirte a Whiskey Europe! Revisa tu bandeja de entrada.'
          : 'Thank you for joining Whiskey Europe! Check your email inbox.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-black border-t-2 border-black text-zinc-400 text-xs pt-16 pb-12" id="contact">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 space-y-12">
        
        {/* Top Newsletter Banner */}
        <div className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-white font-mono text-[11px] font-black uppercase tracking-wider block">
              {isEs ? 'ALERTAS DE ASIGNACIÓN EXCLUSIVA Y VALE DE 15 €' : 'EXCLUSIVE ALLOCATION ALERTS & €15 VOUCHER'}
            </span>
            <h3 className="font-serif font-black text-xl sm:text-2xl text-white">
              {isEs ? 'Únete al Club Whiskey Europe' : 'Join the Whiskey Europe Club'}
            </h3>
            <p className="text-xs text-zinc-400 font-medium">
              {isEs
                ? 'Accede antes que nadie a lanzamientos limitados de barrica e invitaciones de cata.'
                : 'Get early access to limited distillery cask drops and sommelier tasting invitations.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder={isEs ? 'Introduce tu correo (ej. usuario@dominio.es)' : 'Enter your email (e.g. user@domain.com)'}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full sm:w-72 bg-black border border-zinc-700 rounded-lg px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white shadow-xs"
              />
              <Mail className="w-4 h-4 text-zinc-400 absolute right-3 top-3.5" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-white hover:bg-zinc-200 text-black font-black text-xs px-6 py-3 rounded-lg shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 uppercase tracking-wider border border-white"
            >
              <span>
                {isSubmitting
                  ? isEs ? 'Enviando...' : 'Joining...'
                  : isEs ? 'Conseguir Vale 15 €' : 'Get €15 Voucher'}
              </span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {newsletterStatus && (
          <p className="text-center text-xs text-black font-mono font-bold bg-white p-3 rounded-lg border-2 border-white animate-fadeIn">
            {newsletterStatus}
          </p>
        )}

        {/* Global Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href={isEs ? '/es' : '/'} className="inline-block">
              <BrandLogo size="lg" variant="dark" />
            </Link>

            <p className="text-xs text-zinc-400 font-medium leading-relaxed max-w-sm">
              {isEs
                ? 'La boutique online europea líder en single malts de colección, asignaciones de barrica y destilados artesanales. Con sede en Europa y envío asegurado a España y a todo el mundo.'
                : 'Europe’s premier online boutique dedicated to rare single malts, collectible cask allocations, and artisanal spirits. Based in Europe, with bonded climate-controlled delivery to all locations worldwide.'}
            </p>

            <div className="pt-1">
              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-zinc-400 block mb-1">
                {isEs ? 'Métodos de Pago Aceptados' : 'Accepted Modes of Payment'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-300 font-mono">
                <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded">
                  {isEs ? 'Transferencia Bancaria' : 'Bank Transfer'}
                </span>
                <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded">Wire Transfer</span>
                <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded">USDT</span>
                <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded">PayPal</span>
              </div>
              <p className="text-[9px] text-zinc-500 mt-1 italic">
                {isEs ? 'Los datos de pago se facilitan al confirmar cada pedido.' : 'Payment details provided upon new orders.'}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <LanguageSwitcher variant="footer" />
            </div>

            <p className="text-xs text-zinc-500 font-semibold leading-relaxed max-w-sm">
              {isEs
                ? '© 2026 Whiskey Europe (whiskeyeurope.org). Todos los derechos reservados. Disfruta con responsabilidad.'
                : '© 2026 Whiskey Europe (whiskeyeurope.org). All rights reserved. Please drink responsibly.'}
            </p>
          </div>

          {/* Col 2: Collections Sitemap */}
          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-white uppercase tracking-wider">
              {isEs ? 'Colecciones Exclusivas' : 'Rare Collections'}
            </h4>
            <ul className="space-y-2 text-zinc-400 font-medium">
              <li><Link href="/rare-whiskey-index" className="hover:text-white transition-colors font-bold text-white flex items-center gap-1">★ {isEs ? 'Índice de Whiskies Raros' : 'Rare Whiskey & Spirits Index'}</Link></li>
              <li><Link href={isEs ? '/es/ballantines' : "/shop?category=Ballantine%27s"} className="hover:text-white transition-colors">Ballantine&apos;s Heritage 21-40Y</Link></li>
              <li><Link href="/shop?category=Balvenie" className="hover:text-white transition-colors">{isEs ? 'Barricas Balvenie' : 'Balvenie Cask Allocations'}</Link></li>
              <li><Link href={isEs ? '/es/bourbon' : '/shop?category=Bourbon'} className="hover:text-white transition-colors">{isEs ? 'Bourbon y Rye' : 'Bourbon & Rye Allocations'}</Link></li>
              <li><Link href={isEs ? '/es/hennessy' : '/shop?category=Hennessy'} className="hover:text-white transition-colors">{isEs ? 'Coñac Hennessy' : 'Hennessy Cognac Allocations'}</Link></li>
            </ul>
          </div>

          {/* Col 3: Editorial & Blog */}
          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-white uppercase tracking-wider">
              {isEs ? 'Guías y Revista' : 'Journal & Guides'}
            </h4>
            <ul className="space-y-2 text-zinc-400 font-medium">
              <li><Link href={isEs ? '/es/blog' : '/blog'} className="hover:text-white font-bold text-white transition-colors flex items-center gap-1">{isEs ? 'Todas las Guías en Español' : 'All Journal Articles'}</Link></li>
              <li><Link href="/blog/guide-to-investing-in-rare-islay-malts-2026" className="hover:text-white transition-colors">{isEs ? 'Guía de Inversión en Whisky' : 'Whisky Investing Guide'}</Link></li>
              <li><Link href="/blog/decoding-tasting-notes-peat-sherry-and-oak" className="hover:text-white transition-colors">{isEs ? 'Notas de Cata' : 'Tasting Masterclasses'}</Link></li>
              <li><Link href="/blog/uncorking-continental-europe-nordic-and-french-whiskies" className="hover:text-white transition-colors">{isEs ? 'Destilerías Destacadas' : 'Distillery Spotlights'}</Link></li>
              <li><Link href="/blog/understanding-eu-alcohol-import-regulations-and-shipping" className="hover:text-white transition-colors">{isEs ? 'Impuestos y Envíos UE' : 'EU Tax & Regulations'}</Link></li>
              <li><Link href="/#distillery-map" className="hover:text-white transition-colors">{isEs ? 'Mapa de Destilerías' : 'Terroir & Distillery Map'}</Link></li>
            </ul>
          </div>

          {/* Col 4: Legal & Policies */}
          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-white uppercase tracking-wider">
              {isEs ? 'Legal y Políticas' : 'Legal & Policies'}
            </h4>
            <ul className="space-y-2 text-zinc-400 font-medium">
              <li><Link href="/terms" className="hover:text-white transition-colors">{isEs ? 'Términos de Servicio' : 'Terms of Service'}</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">{isEs ? 'Privacidad y RGPD' : 'Privacy & GDPR Policy'}</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors">{isEs ? 'Política de Envíos UE' : 'EU Shipping Policy'}</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">{isEs ? 'Devoluciones y Reembolsos' : 'Returns & Refunds'}</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">{isEs ? 'Política de Cookies' : 'Cookie Policy'}</Link></li>
              <li className="pt-1 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                {isEs ? 'Solo mayores de 18 años' : 'Strict 18+ Age Required'}
              </li>
            </ul>
          </div>

        </div>

        {/* Spain SEO Silo Strip */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-serif font-black text-xs text-white uppercase tracking-wider">
              Whiskey Europe España (ES) · Envío 24–48h Península y Baleares
            </h4>
            <p className="text-[11px] text-zinc-500">
              Tienda en español con IVA incluido, cero aduanas y facturación B2B para hostelería.
            </p>
          </div>
          <nav aria-label="Categorías en Español" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-300 font-medium">
            <Link href="/es" className="text-white font-bold hover:text-amber-400 transition-colors">España Hub</Link>
            <Link href="/es/bourbon" className="hover:text-white transition-colors">Bourbon</Link>
            <Link href="/es/whisky-japones" className="hover:text-white transition-colors">Whisky Japonés</Link>
            <Link href="/es/macallan" className="hover:text-white transition-colors">Macallan</Link>
            <Link href="/es/ballantines" className="hover:text-white transition-colors">Ballantine&apos;s</Link>
            <Link href="/es/rare-old-whisky" className="hover:text-white transition-colors">Rare &amp; Old</Link>
            <Link href="/es/hennessy" className="hover:text-white transition-colors">Hennessy</Link>
            <Link href="/es/blog" className="hover:text-white transition-colors">Guías de Compra</Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}
