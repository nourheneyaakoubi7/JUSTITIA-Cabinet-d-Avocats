"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// 1. Définition de l'interface pour TypeScript
interface ServiceItem {
  title: string;
  detail: string;
}

interface Service {
  id: string;
  number: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  items: ServiceItem[];
}

const services: Service[] = [
  {
    id: "penal",
    number: "01",
    category: "Droit Pénal",
    tagline: "Défense Liberté & Honneur",
    description: "Une assistance rigoureuse à tous les stades de la procédure pénale, de la garde à vue au jugement.",
    image: "/images/justice_fig.jpg",
    accent: "bg-amber-700",
    items: [
      { title: "Droit pénal des affaires", detail: "Abus de biens sociaux, corruption, blanchiment." },
      { title: "Défense criminelle", detail: "Assises, délits graves, atteintes aux personnes." }
    ]
  },
  {
    id: "affaires",
    number: "02",
    category: "Droit des Affaires",
    tagline: "Stratégie & Croissance",
    description: "Conseil et contentieux pour les entreprises nationales et internationales.",
    image: "/images/work.jpg",
    accent: "bg-slate-800",
    items: [
      { title: "Droit des sociétés", detail: "Fusion-acquisition, levée de fonds, restructuration." },
      { title: "Propriété intellectuelle", detail: "Protection de marque, brevets, droit d'auteur." }
    ]
  },
  {
    id: "civil",
    number: "03",
    category: "Droit Civil",
    tagline: "Patrimoine & Famille",
    description: "Protection de vos intérêts privés et gestion de vos litiges civils complexes.",
    image: "/images/justice_fig1.jpg",
    accent: "bg-amber-900",
    items: [
      { title: "Successions", detail: "Partages complexes, héritages, libéralités." },
      { title: "Responsabilité civile", detail: "Réparation du dommage, préjudice corporel." }
    ]
  }
];

export default function ServicesPage() {
  // 2. Correction de l'état avec l'interface
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [hoveredImage, setHoveredImage] = useState(services[0].image);

  return (
    <main className="min-h-screen pt-40 bg-[#FBFBFB] pb-20 relative overflow-hidden text-[#0F172A]">
      
      {/* BACKGROUND CINÉMATIQUE DYNAMIQUE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredImage}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 0.05, 
              transition: { duration: 1.5 } 
            }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 grayscale scale-110"
          >
            <Image src={hoveredImage} alt="" fill className="object-cover" priority />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <header className="mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-6 mb-8">
            <div className="h-[1px] w-20 bg-amber-700" />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-700">Expertises du Cabinet</span>
          </motion.div>
          <h1 className="text-7xl md:text-[9rem] font-serif tracking-tighter leading-[0.8]">
            Nos <br /> <span className="italic text-slate-200 ml-4">Services.</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              onClick={() => setSelectedService(service)}
              onMouseEnter={() => setHoveredImage(service.image)}
              className="group relative bg-white border border-slate-100 p-10 md:p-14 shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer overflow-hidden min-h-[450px] flex flex-col justify-between"
            >
              <div className="relative z-10">
                <span className="text-4xl font-serif text-slate-100 group-hover:text-amber-700/20 transition-colors duration-500 block mb-6">{service.number}</span>
                <h3 className="text-3xl font-serif mb-4 group-hover:translate-x-2 transition-transform duration-500">{service.category}</h3>
                <p className="text-[10px] uppercase tracking-widest text-amber-700 font-bold mb-6">{service.tagline}</p>
                <p className="text-sm text-slate-500 leading-relaxed font-light">{service.description}</p>
              </div>
              
              <div className="mt-12 flex items-center justify-between relative z-10">
                <span className="text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">Détails de l'expertise</span>
                <div className={`w-10 h-10 rounded-full ${service.accent} flex items-center justify-center text-white text-xl font-light group-hover:scale-110 transition-transform`}>+</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL DE SERVICE */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/90 backdrop-blur-md p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white max-w-4xl w-full p-12 md:p-20 relative overflow-hidden"
            >
              <button onClick={() => setSelectedService(null)} className="absolute top-8 right-8 text-slate-400 hover:text-amber-700 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
              <span className="text-amber-700 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Expertise {selectedService.number}</span>
              <h2 className="text-5xl font-serif mb-12">{selectedService.category}</h2>
              <div className="grid md:grid-cols-2 gap-12">
                {selectedService.items.map((item, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed italic">{item.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}