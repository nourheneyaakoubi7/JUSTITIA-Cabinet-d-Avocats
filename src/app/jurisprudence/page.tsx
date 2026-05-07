"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// On définit une interface pour que TypeScript comprenne la structure de vos données
interface Victory {
  id: number;
  ref: string;
  title: string;
  type: string;
  date: string;
  image: string;
  context: string;
  outcome: string;
  size: string;
  accent: string;
}

const victories: Victory[] = [
  { 
    id: 1,
    ref: "2026.04", 
    title: "Responsabilité Civile & IA", 
    type: "Analyse Doctrinale", 
    date: "Avril 2026",
    image: "/images/justice_fig2.jpg",
    context: "Une étude approfondie sur les nouveaux régimes de responsabilité liés aux algorithmes prédictifs.",
    outcome: "Définition d'un cadre contractuel type pour les entreprises tech.",
    size: "md:col-span-2",
    accent: "border-amber-700/20"
  },
  { 
    id: 2,
    ref: "2026.03", 
    title: "Cassation : Bail Commercial", 
    type: "Arrêt de Principe", 
    date: "Mars 2026",
    image: "/images/work.jpg",
    context: "Litige concernant la révision triennale du loyer en période de crise.",
    outcome: "Fixation d'une nouvelle jurisprudence sur l'imprévision.",
    size: "md:col-span-1",
    accent: "border-slate-200"
  },
  { 
    id: 3,
    ref: "2025.12", 
    title: "Conformité RGPD Bancaire", 
    type: "Audit & Mise en Norme", 
    date: "Déc 2025",
    image: "/images/justice_fig.jpg",
    context: "Audit global de la structure de données d'un groupe bancaire panafricain.",
    outcome: "Zéro faille détectée lors du contrôle régulateur.",
    size: "md:col-span-1",
    accent: "border-slate-200"
  },
  { 
    id: 4,
    ref: "2025.10", 
    title: "Défense Pénale Financière", 
    type: "Procès d'Envergure", 
    date: "Oct 2025",
    image: "/images/justice_fig1.jpg",
    context: "Défense d'un dirigeant poursuivi pour abus de biens sociaux.",
    outcome: "Non-lieu total obtenu suite à la démonstration de l'absence d'intention.",
    size: "md:col-span-2",
    accent: "border-amber-700/20"
  }
];

export default function Jurisprudence() {
  // Correction TypeScript : On précise que l'état peut être soit null, soit un objet de type Victory
  const [selectedCase, setSelectedCase] = useState<Victory | null>(null);
  const [hoveredImage, setHoveredImage] = useState(victories[0].image);

  return (
    <main className="bg-[#FBFBFB] min-h-screen pt-40 pb-20 relative text-[#0F172A] overflow-hidden">
      
      {/* --- BACKGROUND ANIMÉ DYNAMIQUE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 0.07, 
              scale: 1.15,
              transition: { 
                opacity: { duration: 1.5 },
                scale: { duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }
              }
            }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="absolute inset-0 grayscale"
          >
            <Image src={hoveredImage} alt="" fill className="object-cover" priority />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFB]/0 via-[#FBFBFB]/40 to-[#FBFBFB]" />
      </div>

      {/* LIGNES DE STRUCTURE */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute left-[10%] top-0 w-px h-full bg-slate-200/40" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-slate-200/40" />
        <div className="absolute right-[10%] top-0 w-px h-full bg-slate-200/40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        
        <header className="mb-32 relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6 mb-8"
          >
            <div className="h-[1px] w-20 bg-amber-700" />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-700">Archives de la Cour</span>
          </motion.div>

          <h1 className="text-7xl md:text-[10rem] font-serif tracking-tighter leading-[0.8] text-[#0F172A] mb-12">
            Juris<span className="italic text-slate-200 block md:inline md:ml-4">Prudence.</span>
          </h1>

          <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-t border-slate-200 pt-12">
            <p className="text-xs uppercase tracking-[0.3em] leading-relaxed text-slate-400 max-w-md">
              Une sélection rigoureuse des décisions et analyses doctrinales qui forgent l'identité juridique de notre cabinet.
            </p>
            <div className="flex items-baseline gap-2">
                <span className="text-5xl font-serif text-amber-700">04</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">Dossiers Publiés</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-slate-200">
          {victories.map((v, i) => (
            <motion.article
              key={v.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedCase(v)}
              onMouseEnter={() => setHoveredImage(v.image)}
              className={`${v.size} group relative bg-white/80 backdrop-blur-sm border-r border-b border-slate-200 p-12 hover:bg-[#0F172A] transition-all duration-1000 cursor-pointer flex flex-col justify-between min-h-[500px] overflow-hidden`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 grayscale scale-110 group-hover:scale-100">
                <Image src={v.image} alt="" fill className="object-cover" />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-16">
                  <span className="text-[9px] font-mono text-amber-700 group-hover:text-amber-500 tracking-tighter uppercase font-bold">
                    Ref_ {v.ref}
                  </span>
                  <div className="h-8 w-[1px] bg-amber-700/30 group-hover:bg-amber-500/50" />
                </div>
                
                <h3 className="text-4xl font-serif mb-8 leading-tight text-[#0F172A] group-hover:text-white transition-colors duration-500">
                  {v.title}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-300 leading-loose">
                  {v.type}
                </p>
              </div>

              <div className="relative z-10 flex justify-between items-end mt-12">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-300 group-hover:text-amber-700 transition-colors">
                  Explorer le dossier
                </span>
                <div className="w-12 h-12 rounded-full border border-slate-200 group-hover:border-amber-700 flex items-center justify-center group-hover:bg-amber-700 transition-all duration-500">
                    <span className="text-xl font-light text-slate-300 group-hover:text-white">+</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCase && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#0F172A]/95 backdrop-blur-xl p-4 md:p-12"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-[#FBFBFB] w-full max-w-6xl h-full md:h-[85vh] flex flex-col md:flex-row relative overflow-hidden shadow-2xl"
            >
               <button 
                onClick={() => setSelectedCase(null)}
                className="absolute top-8 right-8 z-50 text-[#0F172A] hover:rotate-90 transition-transform duration-500"
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>

              <div className="w-full md:w-1/2 relative bg-black">
                <Image src={selectedCase.image} alt="" fill className="object-cover opacity-70 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent opacity-60" />
              </div>

              <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <span className="text-amber-700 text-[10px] font-bold uppercase tracking-[0.5em]">Dossier Archivé</span>
                    <h2 className="text-5xl md:text-6xl font-serif text-[#0F172A] leading-none">{selectedCase.title}</h2>
                  </div>

                  <div className="space-y-12 pt-12 border-t border-slate-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 mb-4 font-bold">Contexte</p>
                            <p className="text-sm leading-relaxed text-slate-600 font-light italic">"{selectedCase.context}"</p>
                        </div>
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 mb-4 font-bold">Résultat obtenu</p>
                            <p className="text-sm leading-relaxed text-[#0F172A] font-medium">{selectedCase.outcome}</p>
                        </div>
                    </div>
                  </div>
                </div>

                <div className="mt-20 flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-slate-400">Date d'édition</span>
                      <span className="text-lg font-serif italic">{selectedCase.date}</span>
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}