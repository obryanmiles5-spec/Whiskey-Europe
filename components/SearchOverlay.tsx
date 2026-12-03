'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X, Filter, Wine, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';
import { WHISKEY_COLLECTION, matchesWhiskeySearch } from '@/lib/whiskeys';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, addToCart } = useCart();
  const { isEs } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const router = useRouter();

  if (!isSearchOpen) return null;

  const handleGoToShop = () => {
    setIsSearchOpen(false);
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/shop');
    }
  };

  const filtered = WHISKEY_COLLECTION.filter((w) => {
    const matchesSearch = matchesWhiskeySearch(w, searchQuery);

    const matchesRegion =
      selectedRegion === 'All' ||
      w.region.toLowerCase().includes(selectedRegion.toLowerCase()) ||
      (w.country && w.country.toLowerCase().includes(selectedRegion.toLowerCase()));

    const matchesType =
      selectedType === 'All' ||
      w.type.toLowerCase().includes(selectedType.toLowerCase()) ||
      (selectedType === 'Single Malt' && w.type.toLowerCase().includes('single malt')) ||
      (selectedType === 'Rare Allocation' && (w.isRare || w.price >= 2000 || w.age >= 25)) ||
      (selectedType === 'Cask Strength' && (w.type.toLowerCase().includes('cask strength') || w.name.toLowerCase().includes('cask strength') || w.abv >= 52));

    return matchesSearch && matchesRegion && matchesType;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md p-4 sm:p-8 animate-fadeIn">
      <div className="max-w-5xl mx-auto bg-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative text-black my-8">
        
        {/* Header Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleGoToShop();
          }}
          className="flex items-center justify-between border-b-2 border-black pb-4 mb-6"
        >
          <div className="flex items-center gap-3 flex-1 mr-4">
            <Search className="w-6 h-6 text-black shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder={
                isEs
                  ? 'Buscar botella, destilería, japonés, Yamazaki, Karuizawa, Macallan, Hennessy...'
                  : 'Search bottle name, distillery, Japanese, Yamazaki, Karuizawa, Sherry, age...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-lg sm:text-xl text-black font-bold placeholder-zinc-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-mono font-bold text-zinc-500 hover:text-black px-2 py-1 bg-zinc-100 rounded hover:bg-zinc-200"
              >
                {isEs ? 'Limpiar' : 'Clear'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-black hover:bg-zinc-800 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
            >
              <span>{isEs ? 'Buscar en Tienda' : 'Search in Shop'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="p-2 text-black hover:bg-zinc-100 rounded-full cursor-pointer"
              aria-label={isEs ? 'Cerrar búsqueda' : 'Close Search'}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </form>

        {/* Filter Quick Controls */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-700 mb-6 pb-4 border-b border-zinc-200">
          <span className="flex items-center gap-1 font-bold text-black uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" /> {isEs ? 'Filtrar Resultados:' : 'Filter Results:'}
          </span>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="bg-zinc-50 border-2 border-black rounded px-3 py-1.5 text-black font-semibold focus:outline-none cursor-pointer"
          >
            <option value="All">{isEs ? 'Todas las Regiones' : 'All Regions / Terroirs'}</option>
            <option value="Japan">{isEs ? 'Japón (Mizunara / Honshu)' : 'Japan (Mizunara / Honshu)'}</option>
            <option value="Speyside">{isEs ? 'Speyside (Escocia)' : 'Speyside (Scotland)'}</option>
            <option value="Highlands">{isEs ? 'Highlands (Escocia)' : 'Highlands (Scotland)'}</option>
            <option value="Islay">{isEs ? 'Islay (Escocia)' : 'Islay (Scotland)'}</option>
            <option value="Cognac">{isEs ? 'Coñac (Francia)' : 'Cognac (France)'}</option>
            <option value="Kentucky">{isEs ? 'Kentucky (Bourbon / EE. UU.)' : 'Kentucky (Bourbon / USA)'}</option>
            <option value="Ireland">{isEs ? 'Irlanda' : 'Ireland'}</option>
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-zinc-50 border-2 border-black rounded px-3 py-1.5 text-black font-semibold focus:outline-none cursor-pointer"
          >
            <option value="All">{isEs ? 'Todos los Destilados' : 'All Spirits Types'}</option>
            <option value="Single Malt">Single Malt</option>
            <option value="Rare Allocation">{isEs ? 'Edición Rara / Colección' : 'Rare Vintage / Allocation'}</option>
            <option value="Cask Strength">Cask Strength</option>
          </select>

          <div className="ml-auto flex items-center gap-3">
            <span className="font-mono font-bold text-black">
              {isEs ? `${filtered.length} Botellas Encontradas` : `Found ${filtered.length} Allocations`}
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={handleGoToShop}
                className="text-xs font-bold text-black underline underline-offset-4 hover:text-amber-700 cursor-pointer"
              >
                {isEs ? 'Ver todo en Tienda →' : 'View all in Shop →'}
              </button>
            )}
          </div>
        </div>

        {/* Search Results Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Search className="w-12 h-12 text-zinc-400 mx-auto" />
            <h3 className="font-serif font-black text-lg text-black">
              {isEs ? 'No se encontraron botellas' : 'No Bottlings Found'}
            </h3>
            <p className="text-xs text-zinc-600 font-medium">
              {isEs
                ? 'Prueba buscando "Yamazaki", "Hibiki", "Karuizawa", "Balvenie", "Hennessy" o "Sherry".'
                : 'Try searching for "Yamazaki", "Hibiki", "Karuizawa", "Balvenie", "Hennessy", or "Sherry".'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-2 no-scrollbar">
            {filtered.map((w) => (
              <div
                key={w.id}
                className="bg-white border-2 border-black hover:border-black p-3 rounded-xl flex gap-3 relative group transition-all shadow-xs hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border border-zinc-300">
                  {w.image ? (
                    <Image
                      src={w.image}
                      alt={w.name}
                      fill
                      unoptimized
                      sizes="80px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 text-black p-1">
                      <Wine className="w-6 h-6" />
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-600 font-mono font-bold">
                      {w.region} • {w.age > 0 ? `${w.age} ${isEs ? 'Años' : 'Yrs'}` : isEs ? 'Añejo Raro' : 'Aged Rare'}
                    </span>
                    <Link
                      href={`/shop/${w.slug || w.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="font-serif font-bold text-sm text-black hover:underline cursor-pointer line-clamp-1 block"
                    >
                      {w.name}
                    </Link>
                    <p className="text-[11px] text-zinc-500 font-medium truncate">{w.distillery}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-serif font-black text-black text-sm">
                      €{w.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() => {
                        addToCart(w, 1);
                        setIsSearchOpen(false);
                      }}
                      className="bg-black hover:bg-zinc-800 text-white font-black text-[11px] px-3 py-1 rounded uppercase tracking-wider cursor-pointer border border-black"
                    >
                      {isEs ? 'Añadir' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
