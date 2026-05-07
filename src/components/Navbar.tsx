"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed w-full z-[100] bg-[#FBFBFB]/80 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-20 py-8">
        
        {/* LOGO SECTION */}
        <Link href="/" className="group flex items-center gap-4">
          <div className="h-10 w-[1px] bg-amber-700/40 group-hover:h-12 transition-all duration-500" />
          <div className="flex flex-col">
            <span className="text-2xl font-serif tracking-[0.25em] text-[#0F172A] leading-none">JUSTITIA</span>
            <span className="text-[7px] tracking-[0.6em] uppercase text-amber-700 font-bold mt-1">Cabinet d'Avocats</span>
          </div>
        </Link>

        {/* NAVIGATION LINKS - Ajout de l'Accueil */}
        <div className="hidden lg:flex items-center space-x-8 text-[10px] uppercase tracking-[0.4em] font-bold">
          {[
            { name: "Accueil", path: "/" }, // Nouveau lien Accueil
            { name: "Expertise", path: "/Expertise-&-Services" },
            { name: "Pôles", path: "/services" },
            { name: "Jurisprudence", path: "/jurisprudence" },
            { name: "FAQ", path: "/faq" } 
          ].map((link) => (
            <Link 
              key={link.path} 
              href={link.path} 
              className={`transition-colors duration-300 hover:text-amber-700 relative group ${
                pathname === link.path ? 'text-amber-700' : 'text-slate-400'
              }`}
            >
              {link.name}
              {/* Soulignement discret pour la page active */}
              {pathname === link.path && (
                <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-amber-700/30" />
              )}
            </Link>
          ))}
        </div>

        {/* BOUTON D'ACTION */}
        <Link 
          href="/contact" 
          className="hidden md:block border border-[#0F172A] text-[#0F172A] px-8 py-3 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[#0F172A] hover:text-white transition-all duration-500"
        >
          Prendre Rendez-vous
        </Link>
      </div>
    </nav>
  );
}