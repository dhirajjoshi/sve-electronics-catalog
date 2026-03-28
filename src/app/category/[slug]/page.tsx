import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/catalog";
import CategoryContent from "@/components/CategoryContent";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  let category;
  let categoryProducts;

  if (slug === "all") {
    const allBrands = Array.from(new Set(PRODUCTS.map(p => p.brand)));
    
    // Deduplicate filter options across all categories
    const allFilters = PRODUCT_CATEGORIES.flatMap(c => c.filterOptions).reduce((acc, curr) => {
      if (!acc.find(item => item.label === curr.label)) {
        acc.push(curr);
      }
      return acc;
    }, [] as { label: string, options: string[] }[]);

    category = {
      id: "all",
      title: "Complete Catalog",
      slug: "all",
      description: "Explore our entire curated collection of premium home appliances and digital electronics.",
      brands: allBrands,
      filterOptions: allFilters
    };
    categoryProducts = PRODUCTS;
  } else {
    category = PRODUCT_CATEGORIES.find(c => c.slug === slug);
    if (!category) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-20 text-center">
          <h1 className="text-4xl font-headline font-bold mb-8">Category Not Found</h1>
          <Link href="/" className="text-primary hover:underline font-bold tracking-widest uppercase text-xs">Return to Home</Link>
        </div>
      );
    }
    categoryProducts = PRODUCTS.filter(p => p.category === slug);
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-12 flex-grow bg-white">
        {/* Professional Category Header */}
        <header className="max-w-[1440px] mx-auto px-12 mb-8">
          <div className="max-w-3xl">
             <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-slate-900 mb-6 capitalize">{category.title}</h1>
             <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
               {category.description}
             </p>
          </div>
        </header>

        {/* Stateful Grid & Filters */}
        <CategoryContent category={category} initialProducts={categoryProducts} />
      </main>
      <Footer />
    </>
  );
}
