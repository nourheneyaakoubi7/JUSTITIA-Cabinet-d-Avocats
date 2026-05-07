"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const faqs = [
  { 
    q: "Quels sont vos honoraires ?", 
    a: "Nos honoraires sont fixés selon la complexité du dossier, soit au forfait, soit au temps passé. Une convention d'honoraires est signée dès le premier rendez-vous." 
  },
  { 
    q: "Comment se déroule la première consultation ?", 
    a: "La première consultation permet d'analyser vos pièces et de définir une stratégie juridique. Elle dure généralement 45 minutes." 
  },
  { 
    q: "Proposez-vous une assistance en urgence ?", 
    a: "Oui, notre pôle pénal et affaires dispose d'une ligne dédiée pour les gardes à vue ou saisies conservatoires 24h/7j." 
  }
];

export default function FAQ() {
  // Image spécifique pour la FAQ (évocation de bibliothèque ou de clarté)
  const faqBgImage = "/images/work.jpg"; 

  return (
    <main className="bg-[#FBFBFB] min-h-screen pt-40 pb-20 relative overflow-hidden text-[#0F172A]">
      
      {/* --- BACKGROUND ANIMÉ (KEN BURNS EFFECT) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ 
            scale: 1.15,
            transition: { 
              duration: 25, 
              ease: "linear", 
              repeat: Infinity, 
              repeatType: "reverse" 
            }
          }}
          className="relative w-full h-full grayscale opacity-[0.08]"
        >
          <Image 
            src={faqBgImage} 
            alt="" 
            fill 
            className="object-cover"
            priority 
          />
        </motion.div>
        {/* Masque pour la fusion avec le fond crème du site */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFB]/0 via-[#FBFBFB]/40 to-[#FBFBFB]" />
      </div>

      {/* Filigrane décoratif */}
      <span className="absolute top-40 right-[-5%] text-[20vw] font-serif italic opacity-[0.03] select-none pointer-events-none z-0">Aide</span>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-700 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">Support & Ressources</span>
            <h1 className="text-5xl md:text-7xl font-serif">
              Questions <br />
              <span className="italic text-slate-300">Fréquentes.</span>
            </h1>
          </motion.div>
        </header>

        {/* ACCORDÉON FAQ */}
        <div className="space-y-4">
          {faqs.map((item, i) => (
            <details key={i} className="group border-b border-slate-200 pb-6">
              <summary className="flex justify-between items-center cursor-pointer list-none outline-none">
                <h3 className="text-lg md:text-xl font-serif group-hover:text-amber-700 transition-colors">
                  {item.q}
                </h3>
                <span className="text-2xl font-light text-slate-300 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-slate-500 leading-relaxed font-light text-sm max-w-2xl"
              >
                {item.a}
              </motion.div>
            </details>
          ))}
        </div>

        {/* SECTION CTA (CONTACT) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 bg-[#0F172A] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          {/* Décoration interne à la bannière */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-700/10 blur-[80px]" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-serif mb-2">Vous ne trouvez pas de réponse ?</h3>
            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Nos juristes vous répondent personnellement.</p>
          </div>
          
          <Link href="/contact" className="relative z-10 bg-white text-[#0F172A] px-10 py-4 text-[10px] uppercase font-bold tracking-widest hover:bg-amber-700 hover:text-white transition-all shadow-xl">
            Nous Contacter
          </Link>
        </motion.div>
      </div>
    </main>
  );
}