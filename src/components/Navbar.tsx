"use client";

import Link from 'next/link';
import { useState } from 'react';
import { PRODUCTS } from '@/data/catalog';

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const searchResults = searchQuery.length > 1 
    ? PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.variants?.some(v => v.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5) // Max 5 results to keep UI clean
    : [];

  return (
    <nav className="fixed top-0 w-full z-50 flex flex-col font-headline">
      {/* Top Utility Bar - Global Identity */}
      <div className="w-full bg-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 border-b border-white/5 py-2.5 px-12">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-10">
            <a href="tel:+919898673399" className="flex items-center gap-2 hover:text-white transition-colors group">
              <span className="material-symbols-outlined text-[14px]">call</span>
              <span className="opacity-60">+91 9898673399</span>
            </a>
            <div className="flex items-center gap-2 cursor-default">
              <span className="material-symbols-outlined text-[14px]">location_on</span>
              <span className="opacity-60">Ambaji, Gujarat</span>
            </div>
          </div>
          <div className="flex items-center space-x-10">
            <span className="hidden sm:inline opacity-30">SIDDHI VINAYAK ENTERPRISE</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-all opacity-60">Support</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation - Experience Architecture */}
      <div className="w-full bg-white/90 backdrop-blur-2xl border-b border-slate-100 shadow-sm">
        <div className="max-w-[1440px] mx-auto flex items-center px-12 py-5 gap-12">
          {/* Identity */}
          <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900 flex-shrink-0">
            SVE
          </Link>

          {/* Search Architecture */}
          <div className="flex-grow max-w-xl relative">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 text-lg" style={{ fontVariationSettings: "'wght' 300" }}>
              search
            </span>
            <input
              className={`w-full bg-slate-50 border rounded-full pl-16 pr-8 py-3.5 text-xs font-medium focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-slate-900 placeholder:text-slate-400 placeholder:font-light ${isSearchFocused ? 'border-primary/20 bg-white' : 'border-slate-100'}`}
              placeholder="Search premium inventory..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)} // Delay to allow click on results
            />

            {/* Live Search Dropdown */}
            {isSearchFocused && searchQuery.length > 1 && (
              <div className="absolute top-full mt-4 left-0 w-full bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                {searchResults.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    <div className="px-4 pb-2 border-b border-slate-50">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Search Results</span>
                    </div>
                    {searchResults.map((product) => (
                      <Link 
                        key={product.id} 
                        href={`/product/${product.id}`}
                        onClick={() => setSearchQuery("")}
                        className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors group"
                      >
                        <div className="w-14 h-14 bg-white border border-slate-100 rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{product.brand}</span>
                          <span className="text-sm font-bold text-slate-900">{product.name}</span>
                        </div>
                        <span className="material-symbols-outlined ml-auto text-slate-300 group-hover:text-primary transition-colors">east</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center flex flex-col items-center justify-center">
                    <span className="material-symbols-outlined text-3xl text-slate-200 mb-3">search_off</span>
                    <p className="text-xs font-medium text-slate-500">No matching products found.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Global Categories */}
          <div className="hidden lg:flex items-center space-x-10 ml-auto translate-y-[2px]">
            <Link href="/category/tvs" className="text-[10px] uppercase tracking-[0.25em] font-black text-slate-400 hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">
              TVs
            </Link>
            <Link href="/category/washing-machines" className="text-[10px] uppercase tracking-[0.25em] font-black text-slate-400 hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">
              Washers
            </Link>
            <Link href="/category/refrigerators" className="text-[10px] uppercase tracking-[0.25em] font-black text-slate-400 hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">
              Refrigerators
            </Link>
            <Link href="/category/air-conditioners" className="text-[10px] uppercase tracking-[0.25em] font-black text-slate-400 hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">
              ACs
            </Link>
            <Link href="/category/kitchen" className="text-[10px] uppercase tracking-[0.25em] font-black text-slate-400 hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">
              Kitchen
            </Link>
          </div>

          {/* Mobile UI Trigger */}
          <button className="lg:hidden text-slate-900 p-2">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
