"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 w-full pt-16 pb-8 px-12 mt-16 font-body border-t border-slate-900 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-[1440px] mx-auto relative z-10">
        {/* Brand Architecture */}
        <div className="md:col-span-12 lg:col-span-6">
          <div className="text-4xl md:text-5xl font-black font-headline text-white mb-6 tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-500">
            SVE
          </div>
          <p className="text-slate-400 mb-8 leading-relaxed text-sm font-light max-w-sm">
            Defining the next era of consumer electronics through uncompromising design and precision engineering.
          </p>
          <div className="space-y-4 flex items-start">
            <a href="tel:+919898673399" className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-slate-900 transition-all duration-300">
              <span className="material-symbols-outlined text-[14px]">call</span>
              <span>Direct Professional Inquiry</span>
            </a>
          </div>
        </div>

        {/* Global Inventory Links */}
        <div className="md:col-span-6 lg:col-span-3">
          <h5 className="font-headline font-black text-white mb-6 tracking-[0.3em] uppercase text-[10px] opacity-70">Inventory</h5>
          <ul className="space-y-3 text-xs font-light tracking-wide flex flex-col items-start">
            <li><Link href="/category/tvs" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Smart Entertainment</span>
            </Link></li>
            <li><Link href="/category/washing-machines" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Laundry Systems</span>
            </Link></li>
            <li><Link href="/category/refrigerators" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Cooling Architecture</span>
            </Link></li>
            <li><Link href="/category/air-conditioners" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Climate Solutions</span>
            </Link></li>
            <li><Link href="/category/kitchen" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Kitchen & Utility</span>
            </Link></li>
          </ul>
        </div>

        {/* Support & Legal */}
        <div className="md:col-span-6 lg:col-span-3">
          <h5 className="font-headline font-black text-white mb-6 tracking-[0.3em] uppercase text-[10px] opacity-70">Corporate</h5>
          <ul className="space-y-3 text-xs font-light tracking-wide flex flex-col items-start">
            <li><Link href="/privacy-policy" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Privacy Experience</span>
            </Link></li>
            <li><Link href="/terms-and-conditions" className="text-slate-400 hover:text-white transition-colors relative group block py-1 pl-4">
               <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white opacity-0 group-hover:opacity-100 transition-all"></span>
              <span className="relative z-10">Terms of Service</span>
            </Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-12 pt-6 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <p className="text-slate-500 text-[10px] font-medium tracking-[0.2em] uppercase">© 2026 Siddhi Vinayak Enterprise. All rights reserved.</p>
        <div className="flex items-center space-x-4 text-slate-500">
          <span className="material-symbols-outlined text-[14px]">location_on</span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-black">Ambaji, Gujarat, IND</span>
        </div>
      </div>
    </footer>
  );
}
