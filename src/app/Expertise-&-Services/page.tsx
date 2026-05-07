"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const poles = [
  { 
    id: "01", 
    title: "Droit des Affaires", 
    img: "/images/work.jpg", 
    tags: ["M&A", "Fiscalité", "Startups"],
    desc: "Accompagnement stratégique pour les transactions complexes et l'optimisation fiscale internationale.",
    stats: [ { label: "Transactions", value: "350+" }, { label: "Clients", value: "80+" } ]
  },
  { 
    id: "02", 
    title: "Défense Pénale", 
    img: "/images/justice_fig1.jpg", 
    tags: ["Assises", "Pénal International"],
    desc: "Défense rigoureuse spécialisée dans la criminalité financière et les droits fondamentaux.",
    stats: [ { label: "Acquittements", value: "95%" }, { label: "Plaidoiries", value: "1.2k" } ]
  },
  { 
    id: "03", 
    title: "Technologies & IA", 
    img: "/images/justice_fig.jpg", 
    tags: ["RGPD", "Cyber", "Data"],
    desc: "Expertise dédiée à l'économie numérique, la cybersécurité et la régulation de l'IA.",
    stats: [ { label: "Audits", value: "220+" }, { label: "Conformité", value: "99%" } ]
  },
  { 
    id: "04", 
    title: "Arbitrage international", 
    img: "/images/justice_fig2.jpg", 
    tags: ["Médiation", "Conflits"],
    desc: "Résolution alternative des litiges pour garantir la confidentialité des conflits majeurs.",
    stats: [ { label: "Médiations", value: "110+" }, { label: "Succès", value: "91%" } ]
  }
];

export default function Expertises() {
  const [selectedPole, setSelectedPole] = useState<null | typeof poles[0]>(null);
  const [hoveredImage, setHoveredImage] = useState<string>(poles[0].img); // Par défaut la première image

  return (
    <main className="pt-32 bg-[#FBFBFB] min-h-screen relative overflow-hidden text-[#0F172A]">
      
      {/* --- BACKGROUND LAYER DYNAMIQUE (L'EFFET ZOOM) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 0.08, 
              scale: 1.2,
              transition: { 
                opacity: { duration: 1.2 },
                scale: { duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" }
              }
            }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            className="absolute inset-0 grayscale"
          >
            <Image src={hoveredImage} alt="" fill className="object-cover" priority />
          </motion.div>
        </AnimatePresence>
        
        {/* Dégradé pour assurer la lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFB]/20 via-transparent to-[#FBFBFB]" />

        {/* Filigrane Typographique */}
        <span className="absolute top-40 -right-20 text-[20vw] font-serif italic opacity-[0.02] select-none">
          Justitia
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 py-12">
        {/* --- HEADER SECTION --- */}
        <div className="grid md:grid-cols-2 gap-10 items-end mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-700 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">Pôles d'Excellence</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9]">
              Expertise <br/> 
              <span className="italic font-light text-slate-300 pl-12">& Services.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-400 font-light text-lg max-w-sm pb-2 hidden md:block border-l border-amber-700/20 pl-6"
          >
            Une approche multidisciplinaire pour répondre aux défis juridiques les plus complexes de l'ère moderne.
          </motion.p>
        </div>

        {/* --- LISTING DES PÔLES --- */}
        <div className="border-t border-[#0F172A]/10">
          {poles.map((pole, i) => (
            <motion.div 
              key={i}
              onMouseEnter={() => setHoveredImage(pole.img)}
              onClick={() => setSelectedPole(pole)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center justify-between py-12 border-b border-[#0F172A]/10 cursor-pointer transition-all duration-500 relative"
            >
              <div className="flex items-baseline gap-8 relative z-10">
                <span className="text-amber-700 font-serif text-lg italic opacity-40 group-hover:opacity-100 transition-all">
                  {pole.id}
                </span>
                <div className="overflow-hidden">
                  <h3 className="text-3xl md:text-5xl font-serif transition-all duration-500 group-hover:translate-x-4">
                    {pole.title}
                  </h3>
                </div>
              </div>
              
              <div className="hidden md:flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-10 group-hover:translate-x-0">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">Consulter</span>
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Le Pôle</span>
                </div>
                <div className="h-12 w-px bg-amber-700/30 group-hover:scale-y-125 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- SIDE DRAWER (Pop-up) --- */}
      <AnimatePresence>
        {selectedPole && (
          <div className="fixed inset-0 z-[200] flex items-center justify-end">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedPole(null)}
              className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 35, stiffness: 300 }}
              className="relative bg-white h-full w-full md:w-5/12 shadow-2xl flex flex-col"
            >
              {/* Le contenu du Drawer reste identique à votre version précédente pour la clarté */}
              <button 
                onClick={() => setSelectedPole(null)} 
                className="absolute top-8 right-8 z-50 text-slate-400 hover:text-amber-700 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>

              <div className="relative h-64 w-full overflow-hidden grayscale">
                <Image src={selectedPole.img} alt={selectedPole.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
              </div>

              <div className="p-10 md:p-14 space-y-10 flex-grow overflow-y-auto">
                <div className="space-y-4">
                  <span className="text-amber-700 font-bold tracking-[0.3em] text-[10px] uppercase block">Référence {selectedPole.id}</span>
                  <h2 className="text-4xl md:text-5xl font-serif leading-tight">{selectedPole.title}</h2>
                </div>
                
                <p className="text-slate-500 font-light text-lg leading-relaxed italic">
                  "{selectedPole.desc}"
                </p>

                <div className="grid grid-cols-2 gap-8 py-8 border-y border-slate-100">
                  {selectedPole.stats?.map((stat, i) => (
                    <div key={i}>
                      <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                      <p className="text-3xl font-serif text-amber-700">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-300">Compétences clés</p>
                    <div className="flex flex-wrap gap-2">
                        {selectedPole.tags.map(t => (
                            <span key={t} className="text-[9px] border border-slate-200 px-4 py-1.5 uppercase tracking-widest text-slate-500 font-medium rounded-full">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-100">
                  <button className="w-full bg-[#0F172A] text-white py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-amber-800 transition-all shadow-lg">
                    Prendre rendez-vous avec un associé
                  </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}