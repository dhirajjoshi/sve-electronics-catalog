import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PRODUCTS, getProductById } from "@/data/catalog";
import CompareModal from "@/components/CompareModal";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-20 text-center">
        <h1 className="text-4xl font-headline font-bold mb-8 text-slate-900">Product Not Found</h1>
        <Link href="/" className="px-8 py-3 bg-primary text-white rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">Return Home</Link>
      </div>
    );
  }

  const { name, brand, series, description, image, specs, highlights, category } = product;

  // Find related products from the same category
  const relatedProducts = PRODUCTS.filter(p => p.category === category && p.id !== id).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="pt-20 pb-12 flex-grow bg-white">
        {/* Professional Product Hero */}
        <section className="max-w-[1440px] mx-auto px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: Imagery Showcase */}
          <div className="space-y-10">
            <div className="aspect-square bg-slate-50 flex items-center justify-center overflow-hidden rounded-[2.5rem] group shadow-sm hover:shadow-2xl transition-all duration-700">
              <img
                alt={name}
                className="w-full h-full object-contain p-16 group-hover:scale-105 transition-transform duration-1000"
                src={image}
              />
            </div>
            {product.altImages && (
              <div className="grid grid-cols-4 gap-6">
                {product.altImages.map((img, i) => (
                  <div key={i} className="aspect-square bg-slate-50 rounded-2xl cursor-pointer overflow-hidden hover:ring-2 ring-primary/30 transition-all">
                    <img alt={`View ${i}`} className="w-full h-full object-cover" src={img} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Technical Details & Inquiry */}
          <div className="flex flex-col justify-center py-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="px-4 py-1.5 rounded-full bg-slate-100 text-primary font-black text-[10px] uppercase tracking-[0.2em]">
                {brand} Signature
              </span>
              <span className="text-slate-300 font-light uppercase tracking-widest text-[10px]">{series}</span>
            </div>
            
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              {name}
            </h1>
            
            <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl">
              {description}
            </p>

            <div className="flex flex-wrap gap-6 mb-12">
              <a href="tel:+919898673399" className="px-12 py-5 bg-slate-900 text-white rounded-full font-bold text-xs uppercase tracking-[0.25em] hover:bg-primary transition-all duration-500 hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/10 flex items-center gap-4">
                <span className="material-symbols-outlined text-sm">call</span>
                Secure Professional Inquiry
              </a>
              <CompareModal currentProduct={product} relatedProducts={relatedProducts} />
            </div>

            {/* Spec Highlights Cluster */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 pt-12 border-t border-slate-100">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-primary/40"></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 opacity-80">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications Matrix */}
        <section className="bg-slate-50 py-16 border-y border-slate-100">
          <div className="max-w-[1440px] mx-auto px-12 lg:px-20">
            <h2 className="font-headline text-2xl font-bold text-slate-900 mb-10 tracking-tight">Technical Architecture</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
              {Object.entries(specs).map(([specCategory, list]) => (
                <div key={specCategory} className="space-y-10 group">
                  <div className="flex items-center gap-6">
                     <div className="p-4 bg-white rounded-2xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <span className="material-symbols-outlined text-3xl">
                        {specCategory.includes('display') || specCategory.includes('screen') ? 'tv' : 
                         specCategory.includes('performance') || specCategory.includes('power') ? 'bolt' : 
                         specCategory.includes('connectivity') || specCategory.includes('smart') ? 'wifi_protected_setup' : 'settings_suggest'}
                      </span>
                     </div>
                     <h3 className="font-headline text-xl font-bold tracking-tight text-slate-800 capitalize">{specCategory}</h3>
                  </div>
                  <ul className="space-y-4 pl-16">
                    {list.map((item, i) => (
                      <li key={i} className="text-slate-500 text-sm font-light border-l-2 border-slate-100 pl-6 group-hover:border-primary/20 transition-colors">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ecosystem Upsell */}
        {relatedProducts.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-12 lg:px-20 py-16">
            <div className="flex justify-between items-end mb-10">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-slate-900">Ecosystem Synergy</h2>
              <Link className="text-primary font-bold text-[10px] uppercase tracking-[0.25em] hover:opacity-70 transition-opacity" href={`/category/${category}`}>
                Explore {category}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group cursor-pointer">
                  <div className="aspect-square bg-slate-50 mb-8 overflow-hidden rounded-[2.5rem] flex items-center justify-center p-12 transition-all duration-700 group-hover:bg-white group-hover:shadow-2xl">
                    <img
                      alt={p.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000"
                      src={p.image}
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="font-headline text-[10px] uppercase tracking-widest text-primary font-black">{p.brand}</p>
                    <h4 className="font-headline text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{p.name}</h4>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium">{p.series}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
