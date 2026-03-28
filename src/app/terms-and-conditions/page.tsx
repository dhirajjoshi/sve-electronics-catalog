import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsAndConditionsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16 flex-grow bg-surface">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <header className="mb-20 border-b border-outline-variant pb-12">
            <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-on-surface mb-6 uppercase">
              Terms & Conditions
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-light leading-relaxed max-w-3xl">
              Legal framework and usage guidelines for the Siddhi Vinayak Enterprise digital catalog.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Hinglish Version */}
            <section className="space-y-12 border-l-2 border-primary/20 pl-8">
              <h2 className="font-headline text-xs font-bold uppercase tracking-[0.3em] text-primary mb-8">
                Hinglish / Hindi (Transliterated)
              </h2>
              
              <div className="space-y-8">
                <p className="text-on-surface-variant font-medium leading-relaxed">
                  Siddhi Vinayak Enterprise (SVE) ki website use karne ke liye dhanyawad. Is site ko access karke aap niche diye gaye terms ko maante hain.
                </p>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">1. Use of the Website</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Yeh website sirf electronic products (Home Appliances, TVs, Kitchen Appliances) ko browse karne aur unki jankari lene ke liye hai. Iska use kisi bhi illegal activity ke liye mana hai.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">2. Product Information and Accuracy</h3>
                  <div className="space-y-4 text-on-surface-variant leading-relaxed">
                    <p>Hum koshish karte hain ki TVs, Washing Machines, aur baaki appliances ki specs aur prices accurate hon. Halaki, kyunki ye ek static catalog hai:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Specifications brand updates ke hisaab se badal sakti hain.</li>
                      <li>Hum kisi bhi technical error ya typing mistake ke liye responsible nahi hain.</li>
                      <li>SVE ke paas bina notice ke product list ya details change karne ka haq hai.</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">3. No E-commerce Transactions</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Yeh ek static catalog website hai. Is website ke zariye direct purchase, payment, ya checkout possible nahi hai. Kisi bhi item ko kharidne ke liye aapko hamare store par aana hoga ya offline contact karna hoga.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">4. Intellectual Property</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Website ka design, "SVE" logo, aur content Siddhi Vinayak Enterprise ki property hai. Iska unauthorized copy-paste karna mana hai.
                  </p>
                </div>

                <div className="space-y-4 border-t border-outline-variant/10 pt-8">
                  <h3 className="font-headline text-xl font-bold text-on-surface">5. Limitation of Liability</h3>
                  <p className="text-on-surface-variant leading-relaxed italic">
                    SVE kisi bhi aise nuksaan ke liye zimmedar nahi hoga jo is website ko use karne ya na kar paane ki wajah se ho.
                  </p>
                </div>
              </div>
            </section>

            {/* English Version */}
            <section className="space-y-12">
              <h2 className="font-headline text-xs font-bold uppercase tracking-[0.3em] text-outline mb-8">
                English (Formal)
              </h2>
              
              <div className="space-y-8">
                <p className="text-on-surface-variant leading-relaxed">
                  By accessing the SVE (Siddhi Vinayak Enterprise) website, you agree to comply with and be bound by the following terms and conditions.
                </p>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">1. Use of the Website</h3>
                  <div className="space-y-4 text-on-surface-variant leading-relaxed border-b border-primary/10 pb-4">
                    <p>This website is a static digital catalog designed to showcase our range of Home Appliances and Entertainment systems.</p>
                    <p>Users are prohibited from using the site for any fraudulent or unlawful activities.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">2. Product Accuracy & Information</h3>
                  <div className="space-y-4 text-on-surface-variant leading-relaxed">
                    <p>We strive to ensure that all information regarding TVs, Washing Machines, and other appliances is accurate and up-to-date.</p>
                    <p><strong className="text-on-surface">Disclaimer:</strong> Product specifications, features, and availability are subject to change without prior notice as per manufacturer updates. The high-fidelity images generated for this site are for representational purposes.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">3. No Online Transactions</h3>
                  <div className="space-y-4 text-on-surface-variant leading-relaxed">
                    <p><strong className="text-on-surface">Static Nature:</strong> This website does not support online payments, cart functionality, or checkout processes.</p>
                    <p>All purchases must be finalized offline or by visiting our physical store in <span className="font-bold text-primary">Ambaji</span>.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">4. Intellectual Property</h3>
                  <div className="space-y-4 text-on-surface-variant leading-relaxed">
                    <p>The website architecture, design elements, and brand name <strong className="text-on-surface">"SVE"</strong> are protected by intellectual property laws.</p>
                    <p>The codebase is built with strict engineering standards to ensure stability and performance.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
