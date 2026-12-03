'use client';

import React, { useState, useEffect } from 'react';
import { Truck, ShieldCheck, Tag, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

const ANNOUNCEMENTS_EN = [
  {
    icon: <ShieldCheck className="w-4 h-4 text-white shrink-0" />,
    text: 'Primary Location: Europe Bonded Vaults • Worldwide Insured Delivery to All Locations',
    highlight: 'Europe to Worldwide'
  },
  {
    icon: <Truck className="w-4 h-4 text-white shrink-0" />,
    text: 'Accepted Modes: Bank Transfer, Wire Transfer, USDT & PayPal (Details Provided Upon Order)',
    highlight: '4 Payment Modes'
  },
  {
    icon: <Tag className="w-4 h-4 text-white shrink-0" />,
    text: 'Save 10% on Rare Single Casks & Allocations this month',
    highlight: 'Use Code: EUWHISKEY10'
  },
  {
    icon: <Award className="w-4 h-4 text-white shrink-0" />,
    text: 'Cask Club Loyalty: Earn 10 points per €1 spent on all rare single malts',
    highlight: 'Join Free'
  }
];

const ANNOUNCEMENTS_ES = [
  {
    icon: <ShieldCheck className="w-4 h-4 text-white shrink-0" />,
    text: 'Bodega Europea • Envío Asegurado 24–48h a España (Península y Baleares) y Todo el Mundo',
    highlight: 'Europa y España'
  },
  {
    icon: <Truck className="w-4 h-4 text-white shrink-0" />,
    text: 'Formas de Pago: Transferencia Bancaria, Wire Transfer, USDT y PayPal (Datos al Confirmar Pedido)',
    highlight: '4 Métodos de Pago'
  },
  {
    icon: <Tag className="w-4 h-4 text-white shrink-0" />,
    text: 'Ahorra un 10 % en Ediciones Limitadas y Single Casks este mes',
    highlight: 'Código: EUWHISKEY10'
  },
  {
    icon: <Award className="w-4 h-4 text-white shrink-0" />,
    text: 'Club Cask: Acumula 10 puntos por cada 1 € en whiskies de colección',
    highlight: 'Únete Gratis'
  }
];

export default function AnnouncementBar() {
  const { isEs } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const announcements = isEs ? ANNOUNCEMENTS_ES : ANNOUNCEMENTS_EN;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS_EN.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  const current = announcements[currentIndex];

  return (
    <div className="bg-black text-white border-b border-zinc-800 text-xs py-2 px-4 relative z-40 select-none">
      <div className="w-full px-2 sm:px-4 lg:px-8 xl:px-10 flex items-center justify-between">
        <button 
          onClick={handlePrev}
          aria-label={isEs ? 'Anuncio anterior' : 'Previous announcement'}
          className="text-zinc-400 hover:text-white transition-colors p-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center gap-2 text-center transition-all duration-300 font-medium">
          {current.icon}
          <span className="text-zinc-100">{current.text}</span>
          <span className="bg-white text-black font-mono text-[11px] font-bold px-2 py-0.5 rounded-sm hidden sm:inline-block ml-1 shadow-xs">
            {current.highlight}
          </span>
        </div>

        <button 
          onClick={handleNext}
          aria-label={isEs ? 'Siguiente anuncio' : 'Next announcement'}
          className="text-zinc-400 hover:text-white transition-colors p-1"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
