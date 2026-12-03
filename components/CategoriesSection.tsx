'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Sparkles, Flame, Wine, Award, Globe, Compass } from 'lucide-react';
import { WHISKEY_COLLECTION } from '@/lib/whiskeys';
import { useLanguage } from '@/lib/language-context';

export interface Category {
  id: string;
  title: string;
  titleEs: string;
  subtitle: string;
  subtitleEs: string;
  image: string;
  icon: React.ReactNode;
  tag: string;
  tagEs: string;
  esHref?: string;
}

const CATEGORIES: Category[] = [
  {
    id: 'Japanese',
    title: 'Japanese Whiskies',
    titleEs: 'Whisky Japonés',
    subtitle: 'Chichibu, Hakushu, Hibiki, Karuizawa & Yamazaki',
    subtitleEs: 'Chichibu, Hakushu, Hibiki, Karuizawa y Yamazaki',
    image: 'https://lh3.googleusercontent.com/d/1V-8ZnKh63DPMGjXoPO89b_SVFg9CH_Vy',
    icon: <Globe className="w-4 h-4 text-black" />,
    tag: '5 Iconic Houses',
    tagEs: '5 Casas Icónicas',
    esHref: '/es/whisky-japones'
  },
  {
    id: 'Balvenie',
    title: 'Balvenie Casks',
    titleEs: 'Barricas Balvenie',
    subtitle: 'PortWood & Caribbean Rum Finishes',
    subtitleEs: 'Acabados PortWood y Ron Caribeño',
    image: 'https://lh3.googleusercontent.com/d/11ImUr9gk2vSnFBSdH_vYFaSLQbEIW_eU',
    icon: <Wine className="w-4 h-4 text-black" />,
    tag: 'Speyside Craft',
    tagEs: 'Artesanía Speyside'
  },
  {
    id: 'Macallan',
    title: 'The Macallan',
    titleEs: 'The Macallan',
    subtitle: 'Sherry Oak 18 Year & Rare Cask Releases',
    subtitleEs: 'Sherry Oak 18 Años y Ediciones Rare Cask',
    image: 'https://lh3.googleusercontent.com/d/1xMKFTuCZRwv5rJw6HptO8BcZJOy11w5M',
    icon: <Sparkles className="w-4 h-4 text-black" />,
    tag: 'Sherry Oak Icon',
    tagEs: 'Icono Sherry Oak',
    esHref: '/es/macallan'
  },
  {
    id: 'Hennessy',
    title: 'Hennessy Cognac',
    titleEs: 'Coñac Hennessy',
    subtitle: 'XO Extra Old & Paradis Reserve',
    subtitleEs: 'XO Extra Old y Paradis Reserve',
    image: 'https://lh3.googleusercontent.com/d/1tl5HxBwhTBOAJE-nRkJ2fi111JJjfZz9',
    icon: <Award className="w-4 h-4 text-black" />,
    tag: 'French Heritage',
    tagEs: 'Herencia Francesa',
    esHref: '/es/hennessy'
  },
  {
    id: 'Old and Rare',
    title: 'Old and Rare',
    titleEs: 'Old & Rare',
    subtitle: 'Clés des Ducs 1930, Hermitage 1890 & Hine 250',
    subtitleEs: 'Clés des Ducs 1930, Hermitage 1890 y Hine 250',
    image: 'https://lh3.googleusercontent.com/d/1delgvRWGGz32J-mr8kvjikZTXb0kacHq',
    icon: <Sparkles className="w-4 h-4 text-black" />,
    tag: 'Collector Choice',
    tagEs: 'Coleccionistas',
    esHref: '/es/rare-old-whisky'
  },
  {
    id: 'Port Ellen',
    title: 'Port Ellen',
    titleEs: 'Port Ellen',
    subtitle: 'Lost Distillery Islay Single Casks 39-40 Yrs',
    subtitleEs: 'Destilería Fantasma Islay Single Casks 39-40 Años',
    image: 'https://lh3.googleusercontent.com/d/1THlfo9EWbT8mA4eAlIfhsINT-T5USH4y',
    icon: <Compass className="w-4 h-4 text-black" />,
    tag: 'Ghost Distillery',
    tagEs: 'Destilería Fantasma'
  },
  {
    id: 'Bourbon',
    title: 'Bourbon & Rye',
    titleEs: 'Bourbon y Rye',
    subtitle: 'Pappy Van Winkle 15, Blanton’s & WhistlePig',
    subtitleEs: 'Pappy Van Winkle 15, Blanton’s y WhistlePig',
    image: 'https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6',
    icon: <Flame className="w-4 h-4 text-black" />,
    tag: 'Kentucky & Vermont',
    tagEs: 'Kentucky y Vermont',
    esHref: '/es/bourbon'
  },
  {
    id: "Ballantine's",
    title: "Ballantine's Heritage",
    titleEs: "Ballantine's Heritage",
    subtitle: '30 Year Old Masterpiece & 21 Year Old Reserve',
    subtitleEs: 'Obra Maestra 30 Años y Reserva 21 Años',
    image: 'https://lh3.googleusercontent.com/d/1VR7swVn2F86xZnIk7q6dyiyRAzDhMpkU',
    icon: <Award className="w-4 h-4 text-black" />,
    tag: 'Blended Masterpiece',
    tagEs: 'Maestro Mezclador',
    esHref: '/es/ballantines'
  }
];

export default function CategoriesSection() {
  const { isEs } = useLanguage();

  const getCategoryCount = (catId: string) => {
    const count = WHISKEY_COLLECTION.filter((w) => {
      if (catId === 'Japanese') return w.category === 'Japanese' || w.country === 'Japan';
      if (catId === 'Balvenie') return w.category === 'Balvenie' || w.distillery.toLowerCase().includes('balvenie');
      if (catId === 'Hennessy') return w.category === 'Hennessy' || w.distillery.toLowerCase().includes('hennessy');
      if (catId === 'Macallan') return w.category === 'Macallan' || w.distillery.toLowerCase().includes('macallan');
      if (catId === 'Old and Rare') return w.category === 'Old and Rare';
      if (catId === 'Port Ellen') return w.category === 'Port Ellen' || w.distillery.toLowerCase().includes('port ellen');
      if (catId === 'Bourbon') return w.category === 'Bourbon' || w.type.toLowerCase().includes('bourbon');
      if (catId === "Ballantine's") return w.category === 'Ballantines' || w.category === "Ballantine's" || w.distillery.toLowerCase().includes('ballantine');
      return false;
    }).length;
    return isEs ? `${count} Botellas` : `${count} Products`;
  };

  return (
    <section className="py-16 bg-zinc-50 border-b border-black/10" id="categories">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-black font-mono text-xs uppercase tracking-widest mb-1.5 flex items-center gap-1.5 font-bold">
              <span>{isEs ? 'EXPLORAR POR CATEGORÍA' : 'EXPLORE BY CATEGORY'}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-black">
              {isEs ? 'Categorías de Bodega Seleccionadas' : 'Curated Cellar Categories'}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 font-medium max-w-md">
            {isEs
              ? 'Asignaciones seleccionadas a mano: ediciones japonesas raras, single malts de Speyside, destilerías fantasma y bourbons de pequeños lotes.'
              : 'Hand-selected allocations categorized by Japanese rare bottlings, Speyside single malts, ghost distilleries, and small-batch bourbons.'}
          </p>
        </div>

        {/* Categories Grid - 8 Curated Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={isEs && cat.esHref ? cat.esHref : `/shop?category=${encodeURIComponent(cat.id)}`}
              className="group relative h-[250px] rounded-xl overflow-hidden bg-black border-2 border-black hover:border-black cursor-pointer shadow-md hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 transform hover:-translate-y-1 block"
            >
              {/* Image Background */}
              <Image
                src={cat.image}
                alt={isEs ? cat.titleEs : cat.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-85"
                referrerPolicy="no-referrer"
              />
              
              {/* Gradient Overlay for high-contrast legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white text-black text-[11px] font-bold border border-black shadow-xs">
                  {cat.icon}
                  <span>{isEs ? cat.tagEs : cat.tag}</span>
                </span>
                <span className="text-[11px] font-mono text-white bg-black/90 px-2 py-0.5 rounded font-bold border border-white/20">
                  {getCategoryCount(cat.id)}
                </span>
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
                <h3 className="font-serif font-black text-xl text-white group-hover:text-zinc-200 transition-colors flex items-center justify-between">
                  <span>{isEs ? cat.titleEs : cat.title}</span>
                  <ChevronRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                </h3>
                <p className="text-xs text-zinc-300 font-medium line-clamp-1">
                  {isEs ? cat.subtitleEs : cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
