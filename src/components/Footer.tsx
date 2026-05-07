"use client";
import { FaLinkedinIn } from 'react-icons/fa';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-32 pb-12 relative overflow-hidden">
      {/* Filigrane en fond de footer */}
      <span className="absolute -bottom-10 -left-10 text-[15vw] font-serif italic opacity-[0.03] pointer-events-none select-none">
        Excellence
      </span>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          
          <div className="col-span-1 md:col-span-1 border-l border-white/10 pl-8">
            <h4 className="text-xl font-serif tracking-[0.2em] mb-8 uppercase">Justitia</h4>
            <p className="text-slate-400 text-[11px] font-light leading-relaxed uppercase tracking-widest">
              Inscrit au Barreau de Tunis.<br/>Rigueur • Confidentialité
            </p>
          </div>

          <div>
            <h5 className="text-[9px] uppercase tracking-[0.4em] font-bold text-amber-600 mb-10 text-opacity-80">Navigation</h5>
            <ul className="text-[10px] space-y-5 text-slate-300 font-bold uppercase tracking-widest">
              <li><Link href="/qui-sommes-nous" className="hover:text-amber-500 transition">Le Cabinet</Link></li>
              <li><Link href="/services" className="hover:text-amber-500 transition">Expertises</Link></li>
              <li><Link href="/jurisprudence" className="hover:text-amber-500 transition">Jurisprudence</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[9px] uppercase tracking-[0.4em] font-bold text-amber-600 mb-10 text-opacity-80">Bureau Tunis</h5>
            <div className="text-[11px] text-slate-400 font-light leading-loose tracking-widest uppercase">
              <p>Immeuble Platinum,</p>
              <p>Berges du Lac 1, Tunis</p>
              <p className="mt-4 text-white">+216 71 000 000</p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <a href="#" className="w-14 h-14 border border-white/10 flex items-center justify-center hover:border-amber-700 transition-all duration-500 group">
              <FaLinkedinIn size={16} className="group-hover:text-amber-700" />
            </a>
            <p className="mt-6 text-[9px] text-slate-500 uppercase tracking-widest text-right">Suivre notre actualité juridique</p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[8px] tracking-[0.5em] opacity-30 uppercase">© 2026 JUSTITIA — Heritage & Law</p>
          <div className="flex gap-10 text-[8px] uppercase tracking-[0.4em] opacity-30">
            <Link href="/mentions-legales" className="hover:opacity-100 transition">Mentions</Link>
            <Link href="/politique" className="hover:opacity-100 transition">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}