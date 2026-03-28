import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16 flex-grow bg-surface">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <header className="mb-20 border-b border-outline-variant pb-12">
            <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-on-surface mb-6 uppercase">
              Privacy Policy
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-light leading-relaxed max-w-3xl">
              Siddhi Vinayak Enterprise (SVE) respects your privacy and is committed to being transparent about the information we collect.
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
                  Siddhi Vinayak Enterprise (SVE) ("hum", "humein", ya "hamara") aapki privacy ka samman karta hai. Yeh Privacy Policy batati hai ki jab aap hamari static website visit karte hain, toh hum kaunsi jaankari collect karte hain.
                </p>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">1. Information Collection</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Hamari website ek static catalog hai. Hum aapka koi personal data (jaise naam ya address) automatically collect nahi karte, jab tak aap humein inquiry ke liye contact nahi karte.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">2. Log Data and Cookies</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Hum minimal cookies use kar sakte hain taaki website ki performance improve ho sake. Aapka browser automatically kuch basic info share karta hai jaise IP address aur browser type, jo sirf analytics ke liye use hoti hai.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">3. Third-Party Links</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Hamari site par electronics brands (TVs, Washing Machines, etc.) ke links ho sakte hain. Unka data collection unki apni policies par depend karta hai.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">4. Contact Us</h3>
                  <p className="text-on-surface-variant leading-relaxed font-bold">
                    Agar aapke koi sawal hain, toh aap humein yahan contact kar sakte hain:
                  </p>
                  <div className="bg-surface-container-low p-6 rounded-lg border border-outline-variant/10">
                    <p className="text-on-surface font-medium">Siddhi Vinayak Enterprise (SVE)</p>
                    <p className="text-on-surface-variant">Ambaji, Gujarat, India - 385110</p>
                  </div>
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
                  Siddhi Vinayak Enterprise (SVE) ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we handle information on our static product catalog website.
                </p>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">1. Information Collection</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    As this is a static website built for browsing products, we do not automatically collect personal identification information (such as names, phone numbers, or addresses) unless you voluntarily provide it to us through direct contact or offline inquiries.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">2. Technical Data & Cookies</h3>
                  <div className="space-y-4 text-on-surface-variant">
                    <p><strong className="text-on-surface">Log Files:</strong> Like most websites, our servers may log basic information such as IP addresses and browser types for performance monitoring.</p>
                    <p><strong className="text-on-surface">Cookies:</strong> We may use minimal functional cookies to enhance the user experience and maintain the "Modern High-Tech Minimalist" interface.</p>
                    <p><strong className="text-on-surface">Analytics:</strong> We may use basic analytics to understand which product categories (e.g., TVs or Washing Machines) are most viewed.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">3. Third-Party Links</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Our catalog may contain links to official brand websites (like LG, Samsung, or Sony). We are not responsible for the privacy practices or content of these external sites.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-headline text-xl font-bold text-on-surface">4. Contact Information</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    For any privacy-related concerns, please contact us at:
                  </p>
                  <div className="bg-surface-container-low p-6 rounded-lg border border-outline-variant/10">
                    <p className="text-on-surface font-bold uppercase tracking-widest text-xs mb-2 text-primary">Official Store</p>
                    <p className="text-on-surface font-medium text-lg">Siddhi Vinayak Enterprise (SVE)</p>
                    <p className="text-on-surface-variant text-sm">Location: Ambaji, Gujarat, 385110</p>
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
