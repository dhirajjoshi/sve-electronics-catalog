"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, Category } from "../types/catalog";

interface CategoryContentProps {
  category: Category;
  initialProducts: Product[];
}

export default function CategoryContent({ category, initialProducts }: CategoryContentProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);
  
  const filteredProducts = initialProducts.filter(p => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
    
    const specMatch = selectedSpecs.length === 0 || selectedSpecs.every(spec => {
       const lowerSpec = spec.toLowerCase();
       const inVariants = p.variants?.some(v => v.toLowerCase().includes(lowerSpec));
       const inSpecs = Object.values(p.specs || {}).flat().some(s => s.toLowerCase().includes(lowerSpec));
       const inHighlights = p.highlights?.some(h => h.toLowerCase().includes(lowerSpec));
       const inName = p.name.toLowerCase().includes(lowerSpec);
       
       return inVariants || inSpecs || inHighlights || inName;
    });

    return brandMatch && specMatch;
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleSpec = (spec: string) => {
    setSelectedSpecs(prev => 
      prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]
    );
  };

  return (
    <section className="max-w-[1440px] mx-auto px-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-8 mb-8 lg:mb-0">
          <div className="space-y-8">
            {/* Brands Filter */}
            {category.brands && category.brands.length > 0 && (
              <div>
                <h3 className="font-headline text-xs font-black uppercase tracking-[0.25em] text-primary mb-6">Refine By Brand</h3>
                <div className="space-y-4">
                  {category.brands.map(brand => (
                    <label key={brand} className="flex items-center group cursor-pointer">
                      <input 
                        type="checkbox"
                        className="rounded border-slate-200 text-primary focus:ring-primary/20 w-4 h-4 cursor-pointer"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                      />
                      <span className="ml-4 text-slate-500 text-sm font-medium group-hover:text-slate-900 transition-colors uppercase tracking-widest">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications Filter */}
            {category.filterOptions && category.filterOptions.length > 0 && (
              <div>
                <h3 className="font-headline text-xs font-black uppercase tracking-[0.25em] text-primary mb-6">Specifications</h3>
                <div className="space-y-4">
                  {category.filterOptions.map(filter => (
                    <div key={filter.label} className="mb-6">
                      <p className="text-[10px] uppercase font-bold text-slate-400 mb-3">{filter.label}</p>
                      <div className="space-y-2">
                        {filter.options.map(opt => (
                          <label key={opt} className="flex items-center group cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                            <input 
                              type="checkbox" 
                              className="rounded border-slate-200 text-primary focus:ring-primary/20 w-3.5 h-3.5 cursor-pointer" 
                              checked={selectedSpecs.includes(opt)}
                              onChange={() => toggleSpec(opt)}
                            />
                            <span className="ml-3 text-xs text-slate-600 font-medium">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-8 pb-4 border-b border-slate-100">
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400">
              {filteredProducts.length} Results Found
            </span>
            <div className="flex items-center gap-2 group cursor-pointer">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 border-b border-black pb-1">Sort: Recommended</span>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-12">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group cursor-pointer">
                  <Link href={`/product/${product.id}`}>
                    <div className="aspect-[4/5] bg-slate-50 rounded-2xl overflow-hidden mb-6 flex items-center justify-center p-10 transition-all duration-700 group-hover:bg-white group-hover:shadow-2xl">
                      <img
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-1000 group-hover:scale-105"
                        src={product.image}
                      />
                    </div>
                    <div className="space-y-3">
                      <p className="font-headline text-[10px] uppercase tracking-[0.2em] text-primary font-black">{product.brand}</p>
                      <h3 className="font-headline text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{product.name}</h3>
                      <p className="text-slate-400 text-xs font-light leading-relaxed line-clamp-2">{product.description}</p>
                      <div className="pt-4 flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 group-hover:translate-x-1 transition-transform">Inquire Now</span>
                        <span className="material-symbols-outlined text-sm text-primary">east</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-slate-50 rounded-3xl">
              <span className="material-symbols-outlined text-4xl text-slate-300 mb-4">search_off</span>
              <p className="text-slate-500 font-light">No products match the selected criteria.</p>
              <button 
                onClick={() => { setSelectedBrands([]); setSelectedSpecs([]); }}
                className="mt-6 px-6 py-2 border border-slate-200 rounded-full text-xs font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-100"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="mt-12 pt-6 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-400">Page 1 of 1</span>
            <div className="flex gap-4">
               <button className="px-8 py-3 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all">Next</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
