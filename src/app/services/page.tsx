"use client";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const detailedServices = [
  {
    id: "prive",
    number: "01",
    category: "Droit Privé",
    tagline: "Protection & Transmission",
    description: "Nous sécurisons vos actifs les plus précieux et orchestrons la pérennité de votre héritage familial à travers les générations.",
    image: "/images/justice_fig.jpg", // Image associée
    accent: "bg-amber-700/10",
    items: [
      { title: "Successions complexes", detail: "Expertise en transmissions internationales et mandats à effet posthume." },
      { title: "Ingénierie Patrimoniale", detail: "Optimisation fiscale des structures de détention et holdings familiales." },
      { title: "Litiges Stratégiques", detail: "Résolution de conflits à forts enjeux réputationnels et financiers." }
    ]
  },
  {
    id: "entreprises",
    number: "02",
    category: "Entreprises",
    tagline: "Croissance & Gouvernance",
    description: "Un bouclier juridique et un levier stratégique pour les dirigeants naviguant dans des environnements réglementaires complexes.",
    image: "/images/work.jpg", // Image associée
    accent: "bg-slate-800/5",
    items: [
      { title: "M&A & Restructuration", detail: "Accompagnement chirurgical lors de fusions, acquisitions et cessions d'actifs." },
      { title: "Gouvernance de Direction", detail: "Audit des responsabilités des dirigeants et mise en conformité des boards." },
      { title: "Risk Management", detail: "Anticipation des risques pénaux et mise en place de protocoles de crise." }
    ]
  },
  {
    id: "digital",
    number: "03",
    category: "Digital & IA",
    tagline: "Innovation & Souveraineté",
    description: "Pionniers du droit des technologies, nous transformons les zones grises de l'IA et du Web3 en avantages compétitifs sécurisés.",
    image: "/images/justice_fig2.jpg", // Image associée
    accent: "bg-blue-900/5",
    items: [
      { title: "Data Privacy & RGPD", detail: "Gouvernance de la donnée et défense face aux autorités de régulation." },
      { title: "Cyber-Résilience", detail: "Assistance immédiate en cas de faille et gestion des contentieux informatiques." },
      { title: "Algorithmic Law", detail: "Encadrement juridique des déploiements d'IA et propriété intellectuelle numérique." }
    ]
  }
];

export default function ServicesDetail() {
  const [selectedService, setSelectedService] = useState(null);
  const [hoveredImage, setHoveredImage] = useState(detailedServices[0].image); // Image par défaut
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <main className="bg-[#FBFBFB] min-h-screen relative text-[#0F172A] overflow-x-hidden">
      
      {/* --- BACKGROUND DYNAMIQUE (ANIMATED PHOTO ZOOM) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* AnimatePresence pour le Cross-Fade fluide entre les images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredImage} // Force le re-render et l'animation lors du changement d'image
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 0.1, // Opacité très basse pour la lisibilité du titre
              scale: 1.15, 
              transition: { 
                opacity: { duration: 1.5 }, // Cross-fade lent
                scale: { duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" } // Ken Burns lent
              } 
            }}
            exit={{ opacity: 0, scale: 1.1, transition: { duration: 1.5 } }}
            className="absolute inset-0 grayscale"
          >
            <Image 
              src={hoveredImage} 
              alt="" 
              fill 
              className="object-cover" 
              priority 
            />
          </motion.div>
        </AnimatePresence>

        {/* Masque dégradé pour fondre l'image dans le beige du site */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FBFBFB]/0 via-[#FBFBFB]/80 to-[#FBFBFB]" />
        
        {/* Lignes de structure décoratives (Grid Lines) */}
        <div className="absolute left-[10%] top-0 w-px h-full bg-slate-200 opacity-40" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-slate-200 opacity-20 hidden md:block" />
      </div>

      {/* --- TEXTE DÉCORATIF DE FOND --- */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.03] z-0">
        <h2 className="text-[25vw] font-serif whitespace-nowrap -ml-20">ARCHILEX • JUSTICE • PRESTIGE</h2>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-60 pb-32 px-6 md:px-20 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div style={{ y: y1 }} className="relative">
            <span className="text-amber-700 font-bold tracking-[0.5em] text-[11px] uppercase block mb-8">
               Expertise Institutionnelle
            </span>
            <h1 className="text-6xl md:text-[120px] font-serif leading-[0.85] mb-12">
              Pôles <br />
              <span className="italic text-slate-300 ml-[0.5em]">& Services.</span>
            </h1>
            <div className="max-w-xl md:ml-auto">
              <p className="text-slate-500 text-lg leading-relaxed font-light">
                Chaque dossier est une architecture unique. Nos départements spécialisés fusionnent rigueur académique et audace stratégique pour défendre l'essentiel.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- GRILLE DE SERVICES AMÉLIORÉE (AVEC LOGIQUE DE SURVOL) --- */}
      <section className="relative z-10 px-6 md:px-20 pb-40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {detailedServices.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              onClick={() => setSelectedService(service)}
              // Logique de survol pour changer l'image de fond
              onMouseEnter={() => setHoveredImage(service.image)}
              className="group relative bg-white border border-slate-100 p-10 md:p-14 shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer overflow-hidden"
            >
              {/* Overlay d'accentuation */}
              <div className={`absolute inset-0 ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-16">
                  <span className="font-mono text-xs text-slate-300 group-hover:text-amber-700 transition-colors">
                    [{service.number}]
                  </span>
                  <div className="w-10 h-10 border border-slate-100 flex items-center justify-center rounded-full group-hover:rotate-45 transition-transform duration-500">
                    <span className="text-lg">→</span>
                  </div>
                </div>

                <h3 className="text-amber-700 font-serif text-3xl mb-2">{service.category}</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-8">{service.tagline}</p>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-10 line-clamp-3">
                  {service.description}
                </p>

                <ul className="space-y-4">
                  {service.items.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-300 group-hover:text-[#0F172A] transition-colors">
                      <div className="w-1 h-1 bg-amber-700" />
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ligne de décoration animée */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- SECTION DE RÉASSURANCE (CTA) --- */}
      <section className="bg-[#0F172A] py-32 px-6 md:px-20 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 italic">Une question spécifique ?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12">Nos associés se tiennent à votre disposition pour une consultation préliminaire sous 24h.</p>
          <button className="px-12 py-5 border border-amber-700 text-amber-600 uppercase tracking-widest text-xs font-bold hover:bg-amber-700 hover:text-white transition-all">
            Contacter le secrétariat
          </button>
        </div>
        {/* Décoration fond section sombre */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-700/10 blur-[120px]" />
      </section>

      {/* --- MODALE SLIDE-IN (POP-UP) --- */}
      <AnimatePresence>
        {selectedService && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-[#0F172A]/95 backdrop-blur-md z-[100] cursor-crosshair"
            />

            <motion.div 
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 150 }}
              className="fixed top-0 right-0 h-full w-full md:w-[70%] bg-white z-[101] shadow-2xl flex flex-col md:flex-row"
            >
              {/* Image avec Overlay */}
              <div className="w-full md:w-1/2 h-[40vh] md:h-full relative overflow-hidden">
                <Image src={selectedService.image} alt={selectedService.category} fill className="object-cover scale-110 hover:scale-100 transition-transform duration-[2s]" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r" />
              </div>

              {/* Contenu */}
              <div className="w-full md:w-1/2 p-10 md:p-20 overflow-y-auto">
                <button onClick={() => setSelectedService(null)} className="mb-12 flex items-center gap-4 text-slate-400 hover:text-amber-700 transition-all uppercase text-[10px] tracking-[0.4em] font-bold">
                  <span>← Retour</span>
                </button>

                <span className="text-amber-700 font-mono text-sm block mb-4 italic">Pôle d'excellence {selectedService.number}</span>
                <h2 className="text-5xl md:text-7xl font-serif mb-8 text-[#0F172A]">{selectedService.category}</h2>
                <p className="text-slate-500 text-lg mb-16 leading-relaxed font-light">{selectedService.description}</p>

                <div className="space-y-12">
                  {selectedService.items.map((item, idx) => (
                    <motion.div 
                      key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + (idx * 0.1) }}
                      className="border-l-2 border-slate-100 pl-8 hover:border-amber-700 transition-colors"
                    >
                      <h4 className="text-amber-700 font-serif text-2xl mb-3">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-20 pt-10 border-t border-slate-100">
                   <button className="w-full py-6 bg-[#0F172A] text-white text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-amber-700 transition-all">
                     Prendre consultation
                   </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}