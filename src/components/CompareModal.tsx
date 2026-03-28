"use client";

import { useState } from "react";
import { Product } from "../types/catalog";
import Link from "next/link";

interface CompareModalProps {
  currentProduct: Product;
  relatedProducts: Product[];
}

export default function CompareModal({ currentProduct, relatedProducts }: CompareModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [compareTarget, setCompareTarget] = useState<Product | null>(null);

  if (relatedProducts.length === 0) {
    return (
      <button disabled className="px-12 py-5 bg-white text-slate-300 border border-slate-100 rounded-full font-bold text-xs uppercase tracking-[0.25em] cursor-not-allowed">
        No Variants Available
      </button>
    );
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="px-12 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-xs uppercase tracking-[0.25em] hover:bg-slate-50 transition-all shadow-sm"
      >
        Compare Variants
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-12">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          
          <div className="bg-white rounded-[2.5rem] w-full max-w-5xl max-h-full overflow-y-auto relative z-10 shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-300">
            <div className="sticky top-0 bg-white/90 backdrop-blur border-b border-slate-100 p-8 flex justify-between items-center z-20">
              <h2 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
                {!compareTarget ? "Select Variant to Compare" : "Architecture Comparison"}
              </h2>
              <button 
                onClick={() => { setIsOpen(false); setCompareTarget(null); }} 
                className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-8">
              {!compareTarget ? (
                // Step 1: Select a variant
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {relatedProducts.map(p => (
                    <div 
                      key={p.id} 
                      onClick={() => setCompareTarget(p)}
                      className="border border-slate-100 rounded-3xl p-8 cursor-pointer hover:border-primary/40 hover:shadow-xl transition-all group text-center bg-white"
                    >
                      <div className="aspect-square bg-slate-50 rounded-2xl mb-6 flex items-center justify-center p-8 overflow-hidden">
                        <img alt={p.name} src={p.image} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" />
                      </div>
                      <p className="font-headline text-[10px] text-primary uppercase font-black tracking-widest mb-2">{p.brand}</p>
                      <h4 className="font-headline text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{p.name}</h4>
                    </div>
                  ))}
                </div>
              ) : (
                // Step 2: Comparison View
                <div>
                  <button 
                    onClick={() => setCompareTarget(null)} 
                    className="text-[10px] font-black uppercase tracking-widest text-primary mb-12 flex items-center gap-2 hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Change Variant
                  </button>

                  <div className="grid grid-cols-2 gap-12 mb-16 relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 -translate-x-1/2"></div>
                    {/* Current */}
                    <div className="text-center px-6">
                      <div className="h-64 mb-8 bg-slate-50 rounded-3xl p-10 flex items-center justify-center">
                         <img src={currentProduct.image} className="h-full object-contain mx-auto" alt={currentProduct.name} />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">{currentProduct.brand}</p>
                      <h3 className="font-headline text-2xl font-bold text-slate-900">{currentProduct.name}</h3>
                    </div>
                    {/* Target */}
                    <div className="text-center px-6">
                      <div className="h-64 mb-8 bg-slate-50 rounded-3xl p-10 flex items-center justify-center">
                         <img src={compareTarget.image} className="h-full object-contain mx-auto" alt={compareTarget.name} />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">{compareTarget.brand}</p>
                      <h3 className="font-headline text-2xl font-bold text-slate-900">{compareTarget.name}</h3>
                    </div>
                  </div>

                  {/* Spec table */}
                  <div className="space-y-6">
                    {Array.from(new Set([...Object.keys(currentProduct.specs || {}), ...Object.keys(compareTarget.specs || {})])).map(cat => (
                      <div key={cat} className="border border-slate-100 rounded-[2rem] overflow-hidden">
                        <div className="bg-slate-50 py-4 px-8 border-b border-slate-100">
                          <h4 className="font-headline font-bold text-slate-900 capitalize text-sm tracking-tight">{cat}</h4>
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-slate-100">
                          {/* Current Specs */}
                          <div className="p-8 break-words">
                            <ul className="space-y-4">
                              {(currentProduct.specs?.[cat] || ["Not specified"]).map((s, i) => (
                                <li key={i} className="text-sm font-light text-slate-600 flex items-start gap-4">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0" />
                                  <span className="leading-relaxed">{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          {/* Compare Specs */}
                          <div className="p-8 break-words">
                            <ul className="space-y-4">
                              {(compareTarget.specs?.[cat] || ["Not specified"]).map((s, i) => (
                                <li key={i} className="text-sm font-light text-slate-600 flex items-start gap-4">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0" />
                                  <span className="leading-relaxed">{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
