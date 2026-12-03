'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { WHISKEY_COLLECTION, Whiskey, JAPANESE_BRANDS, matchesWhiskeySearch } from '@/lib/whiskeys';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';
import { Star, Eye, ShoppingBag, SlidersHorizontal, ArrowUpDown, Wine, RotateCcw, CheckCircle2, Sparkles, ShieldCheck, Globe, Search, X } from 'lucide-react';

const SHOP_CATEGORIES = [
  'All',
  'Japanese',
  'Balvenie',
  'Hennessy',
  'Macallan',
  'Old and Rare',
  'Port Ellen',
  'Bourbon',
  "Ballantine's",
];

function getMatchedCategory(param: string | null): string {
  if (!param) return 'All';
  const clean = param.toLowerCase().trim();
  if (clean === 'all') return 'All';
  if (clean.includes('japan') || clean === 'japanese') return 'Japanese';
  if (clean.includes('balvenie')) return 'Balvenie';
  if (clean.includes('hennessy')) return 'Hennessy';
  if (clean.includes('macallan')) return 'Macallan';
  if (clean.includes('port ellen') || clean.includes('port hellen') || clean.includes('ellen') || clean.includes('hellen')) return 'Port Ellen';
  if (clean.includes('bourbon') || clean.includes('rye')) return 'Bourbon';
  if (clean.includes('ballantine')) return "Ballantine's";
  if (clean.includes('old') || clean.includes('rare')) return 'Old and Rare';
  
  const direct = SHOP_CATEGORIES.find((c) => c.toLowerCase() === clean);
  return direct || 'All';
}

export default function ShopClient() {
  const { addToCart, setQuickViewWhiskey } = useCart();
  const { isEs } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const categories = SHOP_CATEGORIES;

  const categoryParam = searchParams.get('category');
  const brandParam = searchParams.get('brand');
  const queryParam = searchParams.get('q') || searchParams.get('search') || '';

  const selectedCategory = useMemo(() => getMatchedCategory(categoryParam), [categoryParam]);
  const selectedBrand = useMemo(() => brandParam || 'All', [brandParam]);

  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [minAge, setMinAge] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'age'>('featured');
  const [searchQuery, setSearchQuery] = useState<string>(queryParam);
  const [prevQueryParam, setPrevQueryParam] = useState<string>(queryParam);
  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam);
    setSearchQuery(queryParam);
  }
  const [addedBottleId, setAddedBottleId] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleCategoryChange = (cat: string) => {
    const newUrl = cat === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(cat)}`;
    router.replace(newUrl, { scroll: false });
  };

  const handleBrandChange = (brand: string) => {
    const newUrl = brand === 'All'
      ? '/shop?category=Japanese'
      : `/shop?category=Japanese&brand=${encodeURIComponent(brand)}`;
    router.replace(newUrl, { scroll: false });
  };

  const regions = [
    'All',
    'Speyside',
    'Highlands',
    'Islay',
    'Saitama / Japan',
    'Yamanashi / Japan',
    'Osaka / Japan',
    'Nagano / Japan',
    'Cognac',
    'Kentucky',
    'County Cork',
  ];

  const getCategoryProductCount = (cat: string) => {
    if (cat === 'All') return WHISKEY_COLLECTION.length;
    return WHISKEY_COLLECTION.filter((w) => {
      if (cat === 'Balvenie') return w.category === 'Balvenie' || w.distillery.toLowerCase().includes('balvenie') || w.name.toLowerCase().includes('balvenie');
      if (cat === 'Japanese') return w.category === 'Japanese' || w.country === 'Japan' || w.name.toLowerCase().includes('japanese');
      if (cat === 'Hennessy') return w.category === 'Hennessy' || w.distillery.toLowerCase().includes('hennessy');
      if (cat === 'Macallan') return w.category === 'Macallan' || w.distillery.toLowerCase().includes('macallan');
      if (cat === 'Old and Rare') return w.category === 'Old and Rare';
      if (cat === 'Port Ellen') return w.category === 'Port Ellen' || w.distillery.toLowerCase().includes('port ellen');
      if (cat === 'Bourbon') return w.category === 'Bourbon' || w.type.toLowerCase().includes('bourbon');
      if (cat === "Ballantine's") return w.category === 'Ballantines' || w.category === "Ballantine's" || w.distillery.toLowerCase().includes('ballantine');
      return false;
    }).length;
  };

  const getJapaneseBrandCount = (brandName: string) => {
    if (brandName === 'All') {
      return WHISKEY_COLLECTION.filter((w) => w.category === 'Japanese' || w.country === 'Japan').length;
    }
    return WHISKEY_COLLECTION.filter((w) => {
      const isJapanese = w.category === 'Japanese' || w.country === 'Japan';
      const matchesBrand = w.brand?.toLowerCase() === brandName.toLowerCase() ||
        w.name.toLowerCase().includes(brandName.toLowerCase()) ||
        w.distillery.toLowerCase().includes(brandName.toLowerCase());
      return isJapanese && matchesBrand;
    }).length;
  };

  const isSearchActive = Boolean(searchQuery && searchQuery.trim().length > 0);

  const filteredBottles = WHISKEY_COLLECTION.filter((w) => {
    // 1. Search Query check using fuzzy token, alias, and descriptor matching
    const matchesSearch = isSearchActive ? matchesWhiskeySearch(w, searchQuery) : true;
    if (!matchesSearch) return false;

    // 2. Category & Brand filter:
    // When a search query is active, search across the entire cellar allocations catalog
    // so that every product the user searches for returns immediately without being hidden.
    let matchesCategory = true;
    if (!isSearchActive) {
      if (selectedCategory === 'All') {
        matchesCategory = true;
      } else if (selectedCategory === 'Japanese') {
        matchesCategory = w.category === 'Japanese' || w.country === 'Japan' || w.name.toLowerCase().includes('japanese') || w.type.toLowerCase().includes('japanese');
        if (matchesCategory && selectedBrand !== 'All') {
          const brandMatch = (w.brand && w.brand.toLowerCase() === selectedBrand.toLowerCase()) ||
            w.name.toLowerCase().includes(selectedBrand.toLowerCase()) ||
            w.distillery.toLowerCase().includes(selectedBrand.toLowerCase());
          matchesCategory = Boolean(brandMatch);
        }
      } else if (selectedCategory === 'Balvenie' || selectedCategory === 'Balvenie Casks') {
        matchesCategory = w.category === 'Balvenie' || w.distillery.toLowerCase().includes('balvenie') || w.name.toLowerCase().includes('balvenie');
      } else if (selectedCategory === 'Hennessy') {
        matchesCategory = w.category === 'Hennessy' || w.distillery.toLowerCase().includes('hennessy') || w.name.toLowerCase().includes('hennessy');
      } else if (selectedCategory === 'Macallan') {
        matchesCategory = w.category === 'Macallan' || w.distillery.toLowerCase().includes('macallan') || w.name.toLowerCase().includes('macallan');
      } else if (selectedCategory === 'Old and Rare') {
        matchesCategory = w.category === 'Old and Rare';
      } else if (selectedCategory === 'Port Ellen') {
        matchesCategory = w.category === 'Port Ellen' || w.distillery.toLowerCase().includes('port ellen') || w.name.toLowerCase().includes('port ellen');
      } else if (selectedCategory === 'Bourbon') {
        matchesCategory = w.category === 'Bourbon' || w.type.toLowerCase().includes('bourbon') || w.country === 'United States';
      } else if (selectedCategory === "Ballantine's" || selectedCategory === "Ballantines") {
        matchesCategory = w.category === 'Ballantines' || w.category === "Ballantine's" || w.distillery.toLowerCase().includes('ballantine') || w.name.toLowerCase().includes('ballantine');
      }
    }

    const matchesRegion =
      isSearchActive ||
      selectedRegion === 'All' ||
      w.region.toLowerCase().includes(selectedRegion.toLowerCase().split(' ')[0]) ||
      (w.country && w.country.toLowerCase().includes(selectedRegion.toLowerCase().split(' ')[0]));

    const matchesPrice = maxPrice >= 100000 ? true : w.price <= maxPrice;
    const matchesAge = isSearchActive ? true : (w.age >= minAge);

    return matchesCategory && matchesRegion && matchesPrice && matchesAge;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'age') return b.age - a.age;
    return 0; // featured default
  });

  const handleAddToCart = (bottle: Whiskey, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(bottle, 1);
    setAddedBottleId(bottle.id);
    setTimeout(() => {
      setAddedBottleId(null);
    }, 1200);
  };

  const activeJapaneseBrandInfo = JAPANESE_BRANDS.find((b) => b.id.toLowerCase() === selectedBrand.toLowerCase());

  const getCategoryHeaderTitle = () => {
    if (selectedCategory === 'Japanese') {
      if (selectedBrand === 'Chichibu') return isEs ? "Whisky Japonés Chichibu Ichiro's Malt" : "Chichibu Ichiro's Malt Japanese Whiskies";
      if (selectedBrand === 'Hakushu') return isEs ? 'Single Malts Japoneses Hakushu' : 'Hakushu Mountain Forest Single Malts';
      if (selectedBrand === 'Hibiki') return isEs ? 'Hibiki Blended y Barricas Mizunara' : 'Hibiki Blended Decanters & Mizunara Casks';
      if (selectedBrand === 'Karuizawa') return isEs ? 'Karuizawa Single Casks de Colección' : 'Karuizawa Lost Ghost Distillery Single Casks';
      if (selectedBrand === 'Yamazaki') return isEs ? 'Yamazaki Single Malts Japoneses' : 'Yamazaki Pioneer Japanese Single Malts';
      return isEs ? 'Whisky Japonés Raro y Destilerías Maestras' : 'Japanese Rare Mizunara & Master Distilleries';
    }
    if (selectedCategory === 'All') return isEs ? 'Colección Completa de Bodega' : 'Full Cellar Collection';
    if (selectedCategory === 'Hennessy') return isEs ? 'Selección de Coñac Hennessy' : 'Hennessy Cognac Allocations';
    if (selectedCategory === 'Balvenie') return isEs ? 'Colección de Barricas The Balvenie' : 'The Balvenie Cask Collection';
    if (selectedCategory === 'Macallan') return isEs ? 'The Macallan Sherry Oak y Rare Casks' : 'The Macallan Sherry Oak & Rare Casks';
    if (selectedCategory === 'Old and Rare') return isEs ? 'Ediciones Antiguas y de Colección (Old & Rare)' : 'Old & Rare Vintage Allocations';
    if (selectedCategory === 'Port Ellen') return isEs ? 'Port Ellen Single Casks de Destilería Fantasma' : 'Port Ellen Ghost Distillery Single Casks';
    if (selectedCategory === 'Bourbon') return isEs ? 'Bourbon y Rye de Pequeños Lotes' : 'Small-Batch Bourbon & Rye Allocations';
    if (selectedCategory === "Ballantine's") return isEs ? "Ediciones Añejas Ballantine's Heritage" : "Ballantine's Heritage Aged Releases";
    return isEs ? `Colección ${selectedCategory}` : `${selectedCategory} Collection`;
  };

  return (
    <main className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#2a1f17] to-[#1c1510] border border-amber-800/50 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-amber-400 font-mono text-xs uppercase tracking-widest font-semibold">
            {isEs ? 'ASIGNACIONES DE BODEGA EUROPEA' : 'BONDED CELLAR ALLOCATIONS'}
          </span>
        </div>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-black tracking-tight">
          {getCategoryHeaderTitle()}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-light">
          {isEs
            ? 'Botellas verificadas por sumilleres, single casks y ediciones de colección. Envío asegurado y climatizado a España y toda la Unión Europea.'
            : 'Sommelier-verified bottles, single cask allocations, and collectible rare releases. Fully insured, temperature-controlled transit across all 27 EU member states.'}
        </p>

        {/* Selected Category Pill Notice */}
        {selectedCategory !== 'All' && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="text-xs text-amber-300/90 bg-amber-950/60 border border-amber-700/50 px-3 py-1 rounded-full font-mono">
              {isEs ? 'Filtrado:' : 'Filtered:'} <strong className="text-amber-300">{selectedCategory}</strong> ({filteredBottles.length} {isEs ? 'botellas' : 'bottles'})
            </span>
            <button
              onClick={() => handleCategoryChange('All')}
              className="text-xs text-zinc-600 hover:text-amber-400 underline underline-offset-4 transition-colors cursor-pointer"
            >
              {isEs ? 'Ver Todas las Categorías' : 'View All Categories'}
            </button>
          </div>
        )}
      </div>

      {/* Filter & Search Bar Toolbar */}
      <div className="bg-gradient-to-b from-[#1c1611] to-[#14100d] border border-zinc-300 p-4 sm:p-6 rounded-2xl shadow-2xl space-y-5">
        
        {/* Category Switcher Pills */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono px-1">
            <span>{isEs ? 'SELECCIONAR CATEGORÍA' : 'SELECT CATEGORY'}</span>
            <span>{categories.length - 1} {isEs ? 'Colecciones Especiales' : 'Special Collections'}</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto w-full no-scrollbar pb-1">
            {categories.map((cat) => {
              const count = getCategoryProductCount(cat);
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-black border-amber-400 shadow-lg shadow-amber-950/40 font-bold scale-[1.02]'
                      : 'bg-white text-zinc-600 hover:text-black hover:bg-white border-zinc-300'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    isSelected ? 'bg-black/25 text-black font-bold' : 'bg-white text-zinc-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* JAPANESE BRANDS SUB-NAVIGATION (Active when Japanese category is selected) */}
        {selectedCategory === 'Japanese' && (
          <div className="pt-4 border-t border-zinc-300 space-y-3">
            <div className="flex items-center justify-between text-xs px-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-mono font-bold tracking-wider uppercase text-[11px]">
                <Globe className="w-3.5 h-3.5 text-amber-500" />
                <span>JAPANESE WHISKY BRANDS & HOUSES</span>
              </div>
              <span className="text-[10px] text-zinc-600 font-mono">5 Master Brands</span>
            </div>

            {/* Brand Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full no-scrollbar pb-1">
              {/* All Japanese Brands Pill */}
              <button
                onClick={() => handleBrandChange('All')}
                className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  selectedBrand === 'All'
                    ? 'bg-amber-500 text-black border-amber-300 font-bold shadow-md shadow-amber-950/40'
                    : 'bg-white text-zinc-600 hover:text-black hover:bg-white border-zinc-300'
                }`}
              >
                <span>All Japanese Brands</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                  selectedBrand === 'All' ? 'bg-black/20 text-black font-bold' : 'bg-white text-zinc-600'
                }`}>
                  {getJapaneseBrandCount('All')}
                </span>
              </button>

              {/* 5 Distinct Japanese Brands */}
              {JAPANESE_BRANDS.map((brand) => {
                const count = getJapaneseBrandCount(brand.id);
                const isBrandSelected = selectedBrand.toLowerCase() === brand.id.toLowerCase();
                return (
                  <button
                    key={brand.id}
                    onClick={() => handleBrandChange(brand.id)}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                      isBrandSelected
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black border-amber-300 font-bold shadow-md shadow-amber-950/40 scale-[1.02]'
                        : 'bg-white text-zinc-600 hover:text-black hover:bg-white border-zinc-300'
                    }`}
                  >
                    <span>{brand.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                      isBrandSelected ? 'bg-black/20 text-black font-bold' : 'bg-white text-zinc-600'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Brand Spotlight Info Banner */}
            {activeJapaneseBrandInfo ? (
              <div className="bg-gradient-to-r from-[#211913] via-[#1a140f] to-[#120e0b] border border-amber-800/40 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-amber-300 text-sm">{activeJapaneseBrandInfo.name}</span>
                    <span className="text-[10px] text-amber-500/90 font-mono bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700/40">
                      Est. {activeJapaneseBrandInfo.established} • {activeJapaneseBrandInfo.region}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-600 font-light">
                    {activeJapaneseBrandInfo.subtitle} — {activeJapaneseBrandInfo.specialty}
                  </p>
                </div>
                <button
                  onClick={() => handleBrandChange('All')}
                  className="text-[11px] text-amber-400 hover:text-amber-300 font-mono underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  View All 5 Brands ({getJapaneseBrandCount('All')})
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 text-[11px]">
                {JAPANESE_BRANDS.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => handleBrandChange(b.id)}
                    className="p-2.5 rounded-lg bg-white border border-zinc-300 hover:border-amber-600/60 transition-all cursor-pointer group"
                  >
                    <div className="font-bold text-black group-hover:text-amber-400 flex items-center justify-between">
                      <span>{b.name}</span>
                      <span className="text-[10px] text-amber-500 font-mono">{getJapaneseBrandCount(b.id)}</span>
                    </div>
                    <div className="text-[10px] text-zinc-600 line-clamp-1 mt-0.5 font-light">
                      {b.region.split(',')[0]}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Search & Reset Bar */}
        <div className="flex flex-col gap-3 pt-4 border-t border-zinc-300">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder={
                  isEs
                    ? 'Buscar botella, destilería, japonés, Yamazaki, Karuizawa, Hibiki, Macallan...'
                    : 'Search bottle name, distillery, Japanese, Yamazaki, Karuizawa, Hibiki, Sherry, age...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-zinc-300 focus:border-amber-500 rounded-xl pl-10 pr-10 py-2.5 text-xs text-black placeholder-[#786b5e] focus:outline-none transition-colors"
                aria-label={isEs ? 'Buscar en todas las botellas de la bodega' : 'Search all cellar bottles'}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-black cursor-pointer"
                  title={isEs ? 'Limpiar búsqueda' : 'Clear Search'}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {(selectedCategory !== 'All' || selectedRegion !== 'All' || maxPrice < 100000 || minAge > 0 || searchQuery || sortBy !== 'featured' || selectedBrand !== 'All') && (
              <button
                onClick={() => {
                  handleCategoryChange('All');
                  setSelectedRegion('All');
                  setMaxPrice(100000);
                  setMinAge(0);
                  setSearchQuery('');
                  setSortBy('featured');
                }}
                className="px-4 py-2.5 bg-white hover:bg-zinc-100 border border-amber-800/40 text-amber-500 text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                title={isEs ? 'Restablecer filtros' : 'Reset All Filters'}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isEs ? 'Restablecer Filtros' : 'Reset Filters'}</span>
              </button>
            )}
          </div>

          {/* Active Search Pill Banner */}
          {isSearchActive && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#2a1e16] via-[#211711] to-[#17110c] border border-amber-700/60 px-4 py-2.5 rounded-xl text-xs shadow-inner">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-zinc-200">
                  Search results for &ldquo;<strong className="text-amber-300 font-semibold">{searchQuery}</strong>&rdquo; &mdash;{' '}
                  <span className="text-amber-400 font-mono font-bold">{filteredBottles.length}</span> {filteredBottles.length === 1 ? 'allocation' : 'allocations'} found across the entire cellar
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-amber-400 hover:text-white underline underline-offset-2 text-xs font-mono cursor-pointer shrink-0"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Detailed Filters & Sort Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-zinc-300 text-xs text-zinc-600">
          
          {/* Region Select */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider font-mono">
              {isEs ? 'Región de Origen' : 'Origin Region'}
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-white border border-zinc-300 rounded-xl p-2.5 text-black focus:outline-none focus:border-amber-500"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === 'All' ? (isEs ? 'Todas las Regiones de Europa y el Mundo' : 'All European & World Terroirs') : r}
                </option>
              ))}
            </select>
          </div>

          {/* Min Age Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="font-semibold text-zinc-300 uppercase tracking-wider font-mono">
                {isEs ? 'Maduración Mínima' : 'Minimum Aging'}
              </span>
              <span className="text-amber-400 font-mono font-bold">
                {minAge > 0 ? `${minAge}+ ${isEs ? 'Años' : 'Years'}` : isEs ? 'Cualquier Edad' : 'Any Statement'}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={1}
              value={minAge}
              onChange={(e) => setMinAge(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer bg-white"
            />
          </div>

          {/* Max Price Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="font-semibold text-zinc-300 uppercase tracking-wider font-mono">
                {isEs ? 'Precio Máximo (€)' : 'Max Allocation (€)'}
              </span>
              <span className="text-amber-400 font-mono font-bold">
                {maxPrice >= 100000
                  ? isEs ? '€100.000+ (Sin límite)' : '€100,000+ (Uncapped)'
                  : `€${maxPrice.toLocaleString()}`}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={100000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer bg-white"
            />
          </div>

          {/* Sort By */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold text-zinc-300 flex items-center gap-1 uppercase tracking-wider font-mono">
              <ArrowUpDown className="w-3 h-3 text-amber-500" /> {isEs ? 'Ordenar Botellas' : 'Sort Bottles'}
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'age')}
              className="w-full bg-white border border-zinc-300 rounded-xl p-2.5 text-black focus:outline-none focus:border-amber-500"
            >
              <option value="featured">{isEs ? 'Selección del Sumiller' : 'Featured Sommelier Picks'}</option>
              <option value="price-asc">{isEs ? 'Precio: Menor a Mayor' : 'Price: Low to High'}</option>
              <option value="price-desc">{isEs ? 'Precio: Mayor a Menor' : 'Price: High to Low'}</option>
              <option value="rating">{isEs ? 'Valoración de Sumiller' : 'Sommelier Rating'}</option>
              <option value="age">{isEs ? 'Edad / Maduración' : 'Age Statement'}</option>
            </select>
          </div>

        </div>

      </div>

      {/* Results Summary Bar */}
      <div className="flex items-center justify-between text-xs text-zinc-600 px-2 font-mono">
        <span>
          {isEs
            ? `Mostrando ${filteredBottles.length} de ${WHISKEY_COLLECTION.length} botellas en bodega`
            : `Showing ${filteredBottles.length} of ${WHISKEY_COLLECTION.length} Cellar Allocations`}
        </span>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span className="text-zinc-600 hidden sm:inline">
            {isEs ? '100 % Autenticidad Garantizada' : '100% Bonded Authenticity Guaranteed'}
          </span>
        </div>
      </div>

      {/* Products Grid - 4 per row */}
      {filteredBottles.length === 0 ? (
        <div className="text-center py-20 bg-white border border-zinc-300 rounded-2xl space-y-4 shadow-xl">
          <SlidersHorizontal className="w-12 h-12 text-amber-600/60 mx-auto" />
          <h3 className="font-serif font-bold text-xl text-black">
            {isEs ? 'Ninguna botella coincide con tu búsqueda' : 'No bottles match your specific criteria'}
          </h3>
          <p className="text-xs text-zinc-600 max-w-md mx-auto leading-relaxed">
            {isEs
              ? 'Prueba ajustando los términos de búsqueda, el rango de precio o los filtros de región.'
              : 'Try adjusting your search terms, price threshold, or region filters to explore other rare allocations.'}
          </p>
          <button
            onClick={() => {
              handleCategoryChange('All');
              setSelectedRegion('All');
              setMaxPrice(100000);
              setMinAge(0);
              setSearchQuery('');
              setSortBy('featured');
            }}
            className="mt-4 px-6 py-2.5 bg-amber-600 hover:bg-amber-500 text-black font-bold text-xs rounded-xl shadow-lg transition-colors cursor-pointer"
          >
            {isEs ? 'Mostrar Toda la Colección' : 'Show All Allocations'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-5 sm:gap-6">
          {filteredBottles.map((whiskey) => {
            const isAdded = addedBottleId === whiskey.id;

            return (
              <div
                key={whiskey.id}
                className="bg-gradient-to-b from-[#1c1611] to-[#140f0c] border border-zinc-300 hover:border-amber-500/70 rounded-2xl p-4 flex flex-col justify-between group transition-all duration-300 hover:shadow-2xl hover:shadow-amber-950/30 relative"
              >
                {/* Badge */}
                {whiskey.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-600 to-amber-700 text-black font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded shadow-lg">
                    {whiskey.badge}
                  </span>
                )}

                {/* Bottle Image with Quick View Hover Overlay */}
                <div className="relative h-64 w-full rounded-xl overflow-hidden bg-white mb-4 group-hover:scale-[1.02] transition-transform border border-zinc-300">
                  {whiskey.image && !imageErrors[whiskey.id] ? (
                    <Image
                      src={whiskey.image}
                      alt={whiskey.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover object-center"
                      referrerPolicy="no-referrer"
                      onError={() => setImageErrors((prev) => ({ ...prev, [whiskey.id]: true }))}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#221a14] via-[#17120e] to-[#0d0a08] p-4 text-center border border-zinc-300">
                      <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-3 text-amber-500">
                        <Wine className="w-7 h-7" />
                      </div>
                      <span className="font-serif font-bold text-amber-200/90 text-sm tracking-wider uppercase">
                        {whiskey.distillery}
                      </span>
                      <span className="text-[11px] text-zinc-600 font-mono mt-1">
                        {whiskey.age > 0 ? `${whiskey.age} Year Old` : 'Prestige Release'} • {whiskey.volumeMl}ml
                      </span>
                    </div>
                  )}

                  {/* Quick View Button */}
                  <button
                    onClick={() => setQuickViewWhiskey(whiskey)}
                    className="absolute inset-x-4 bottom-4 bg-white/90 hover:bg-amber-600 hover:text-black text-black font-bold text-xs py-2.5 rounded-xl border border-zinc-300 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm shadow-xl cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{isEs ? 'Vista Rápida y Notas de Cata' : 'Quick View Tasting Notes'}</span>
                  </button>
                </div>

                {/* Content Specs */}
                <div className="space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-amber-500 font-mono mb-1">
                      <span>{whiskey.distillery}</span>
                      <span>{whiskey.region}</span>
                    </div>

                    <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                      <Link href={`/shop/${whiskey.slug || whiskey.id}`} className="text-white hover:text-amber-400 hover:underline">
                        {whiskey.name}
                      </Link>
                    </h3>

                    {/* Sommelier Rating */}
                    <div className="flex items-center gap-1.5 text-xs text-amber-400 mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold">{whiskey.rating}</span>
                      <span className="text-[10px] text-zinc-400">
                        ({whiskey.reviewsCount} {isEs ? 'Reseñas Verificadas' : 'Verified Reviews'})
                      </span>
                    </div>

                    {/* Key Specs */}
                    <p className="text-[11px] text-zinc-300 mt-2 line-clamp-2 font-light leading-relaxed">
                      {whiskey.description}
                    </p>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-4 border-t border-zinc-700/60 mt-3 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-xl font-bold text-amber-400">
                          €{whiskey.price.toFixed(2)}
                        </span>
                        {whiskey.originalPrice && (
                          <span className="text-xs text-zinc-400 line-through font-mono">
                            €{whiskey.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {whiskey.volumeMl}ml • {whiskey.abv}% ABV
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(whiskey, e)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{isEs ? 'Añadido al Carrito' : 'Added to Cellar Cart'}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>{isEs ? 'Añadir al Carrito' : 'Add to Cart'}</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </main>
  );
}

