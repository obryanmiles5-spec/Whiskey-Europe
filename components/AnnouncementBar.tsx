'use client';

import React, { useState, useEffect } from 'react';
import { Truck, ShieldCheck, Tag, ChevronLeft, ChevronRight, Award } from 'lucide-react';

const ANNOUNCEMENTS = [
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

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  const current = ANNOUNCEMENTS[currentIndex];

  return (
    <div className="bg-black text-white border-b border-zinc-800 text-xs py-2 px-4 relative z-40 select-none">
      <div className="w-full px-2 sm:px-4 lg:px-8 xl:px-10 flex items-center justify-between">
        <button 
          onClick={handlePrev}
          aria-label="Previous announcement"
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
          aria-label="Next announcement"
          className="text-zinc-400 hover:text-white transition-colors p-1"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
