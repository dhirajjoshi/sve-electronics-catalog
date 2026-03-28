"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getBestSellers } from "@/data/catalog";

const HERO_SLIDES = [
  {
    id: "samsung-tv",
    subtitle: "Pinnacle of Display Technology",
    description: "Experience the next evolution of visual brilliance. Our flagship OLED series redefined.",
    image: "/assets/products/samsung-tv.png",
    link: "/product/samsung-s95h-oled",
    theme: "bg-blue-50/20"
  },
  {
    id: "lg-washer",
    subtitle: "The Future of Fabric Care",
    description: "Intelligent washing that understands your lifestyle. AI-driven precision for your home.",
    image: "/assets/products/lg-washer.png",
    link: "/product/lg-9kg-ai-dd",
    theme: "bg-slate-50/20"
  },
  {
    id: "whirlpool-fridge",
    subtitle: "Elite Preservation Systems",
    description: "Smarter cooling architecture for lasting freshness and uncompromising efficiency.",
    image: "/assets/products/whirlpool-fridge.png",
    link: "/product/whirlpool-570l-sxs",
    theme: "bg-zinc-100/20"
  },
  {
    id: "daikin-ac",
    subtitle: "Atmospheric Mastery",
    description: "Advanced climate solutions engineered for absolute comfort in any environment.",
    image: "/assets/products/daikin-ac.png",
    link: "/product/daikin-premium-1-5t",
    theme: "bg-sky-50/20"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const bestSellers = getBestSellers();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-16 flex-grow bg-white">
        {/* Silent Showroom Hero */}
        <div className="relative overflow-hidden mb-8 h-[80vh] min-h-[600px] max-h-[800px] bg-slate-50">
          {HERO_SLIDES.map((slide, index) => (
            <section 
              key={slide.id}
              className={`absolute w-full h-full flex items-center justify-center transition-opacity duration-1000 ease-in-out px-12 py-20 ${slide.theme} ${currentSlide === index ? 'opacity-100 z-20' : 'opacity-0 z-10 pointer-events-none'}`}
            >
              {/* Subtle Ambient Gradients */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 via-transparent to-white/30 z-10 pointer-events-none"></div>
              
              <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-20 relative z-20">
                {/* Left: Text Content */}
                <div className="space-y-6">
                  <span className="font-headline text-primary tracking-[0.4em] uppercase text-[10px] mb-8 block font-black">
                    {slide.subtitle}
                  </span>
                  <p className="text-slate-500 text-xl md:text-2xl max-w-lg mb-16 font-light leading-relaxed tracking-tight">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-10">
                    <Link href={slide.link} className="bg-slate-900 text-white px-12 py-5 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary transition-all duration-500 hover:scale-105 active:scale-95 shadow-2xl shadow-slate-900/10 z-30">
                      View Collection
                    </Link>
                    <div className="flex gap-4">
                      {HERO_SLIDES.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentSlide(i)}
                          className={`h-1.5 rounded-full transition-all duration-700 cursor-pointer z-30 ${currentSlide === i ? "w-12 bg-primary" : "w-3 bg-slate-200 hover:bg-slate-400"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Product Image */}
                <div className="flex justify-center md:justify-end">
                  <img
                    alt="Product Showcase"
                    className={`w-full max-w-[650px] h-auto object-contain drop-shadow-2xl brightness-105 transition-transform duration-1000 ${currentSlide === index ? 'translate-x-0 scale-100' : 'translate-x-12 scale-95'}`}
                    src={slide.image}
                  />
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Premium Categories Grid */}
        <section className="max-w-[1440px] mx-auto px-12 py-12 bg-white relative z-30">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-8">
            <div className="max-w-xl">
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">Curated Engineering</h2>
              <p className="text-slate-400 text-lg font-light">Global leaders in precision electronics, selected for the discerning home.</p>
            </div>
            <Link className="text-primary font-bold text-xs uppercase tracking-[0.25em] border-b border-primary/20 pb-2 hover:border-primary transition-all flex-shrink-0" href="/category/all">
              Browse All Catalog
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* TVs */}
            <Link href="/category/tvs" className="relative group overflow-hidden rounded-[2rem] bg-slate-50 aspect-square md:aspect-auto cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700">
              <img alt="Smart TVs" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80" src="/assets/products/haier-tv.png" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="font-headline text-xl font-bold mb-2 tracking-tighter">Cinema</h3>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
              </div>
            </Link>

            {/* Washers */}
            <Link href="/category/washing-machines" className="relative group overflow-hidden rounded-[2rem] bg-slate-50 aspect-square md:aspect-auto cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700">
              <img alt="Washing Machines" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60" src="/assets/products/ifb-washer.png" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="font-headline text-xl font-bold mb-2">Garment</h3>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
              </div>
            </Link>

            {/* Fridges */}
            <Link href="/category/refrigerators" className="relative group overflow-hidden rounded-[2rem] bg-slate-50 aspect-square md:aspect-auto cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700">
              <img alt="Refrigerators" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60" src="/assets/products/haier-fridge.png" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="font-headline text-xl font-bold mb-2">Cooling</h3>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
              </div>
            </Link>

            {/* Kitchen */}
            <Link href="/category/kitchen" className="relative group overflow-hidden rounded-[2rem] bg-slate-50 aspect-square md:aspect-auto cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700">
              <img alt="Kitchen Utility" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60 p-10 bg-slate-100" src="/assets/products/bajaj-mixer.png" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="font-headline text-xl font-bold mb-2">Utility</h3>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Signature Selections Grid */}
        <section className="bg-slate-50 py-12 relative z-30">
          <div className="max-w-[1440px] mx-auto px-12">
            <h2 className="font-headline text-3xl font-bold text-slate-900 mb-8 tracking-tight">Signature Selections</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
              {bestSellers.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`} className="group cursor-pointer">
                  <div className="aspect-[4/5] bg-white rounded-3xl p-12 mb-8 relative overflow-hidden transition-all duration-700 hover:shadow-xl hover:-translate-y-2">
                    <img
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                      src={product.image}
                    />
                  </div>
                  <p className="font-headline text-[10px] uppercase tracking-[0.2em] text-primary font-black mb-2">{product.brand}</p>
                  <h4 className="font-headline text-lg font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors">{product.name}</h4>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">{product.series}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Professional Support CTA */}
        <section className="max-w-[1440px] mx-auto px-12 py-16 relative z-30">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-16 flex flex-col items-center text-center overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">Precision in Every Service</h2>
            <p className="text-slate-400 text-lg max-w-2xl mb-12 font-light leading-relaxed">
              Explore the pinnacle of electronics at our flagship experience center. Professional inquiries welcome for whole-home deployments.
            </p>
            <div className="flex flex-col md:flex-row gap-8 w-full max-w-md">
              <input
                className="flex-grow bg-white/5 border border-white/10 outline-none rounded-full px-10 py-5 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 text-sm"
                placeholder="Business Email"
                type="email"
              />
              <button className="bg-white text-slate-900 px-12 py-5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all z-10 cursor-pointer">Join Catalog</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
