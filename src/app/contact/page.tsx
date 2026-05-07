"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ContactPage() {
  const [formData, setFormData] = useState({ nomComplet: "", telephone: "", email: "", objet: "", message: "" });
  
  // Image spécifique pour la page contact (ex: bureau ou architecture minimaliste)
  const contactBgImage = "/images/work.jpg"; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (response.ok) alert("Votre demande a été transmise au secrétariat du cabinet.");
  };

  return (
    <main className="min-h-screen pt-40 bg-[#FBFBFB] pb-20 relative overflow-hidden text-[#0F172A]">
      
      {/* --- BACKGROUND ANIMÉ (KEN BURNS EFFECT) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ 
            scale: 1.15,
            transition: { 
              duration: 30, 
              ease: "linear", 
              repeat: Infinity, 
              repeatType: "reverse" 
            }
          }}
          className="relative w-full h-full grayscale opacity-[0.06]"
        >
          <Image 
            src={contactBgImage} 
            alt="" 
            fill 
            className="object-cover"
            priority 
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFB]/0 via-[#FBFBFB]/20 to-[#FBFBFB]" />
      </div>

      {/* LIGNES DE STRUCTURE SIGNATURE */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute left-[10%] top-0 w-px h-full bg-slate-200/40" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-slate-200/40" />
        <div className="absolute right-[10%] top-0 w-px h-full bg-slate-200/40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        
        {/* HEADER MONUMENTAL */}
        <header className="mb-24 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-6 mb-8"
          >
            <div className="h-[1px] w-20 bg-amber-700" />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-700">Contact & Secrétariat</span>
          </motion.div>

          <h1 className="text-7xl md:text-[9rem] font-serif tracking-tighter leading-[0.8] mb-12">
            Prendre <br /> <span className="italic text-slate-200 block md:inline md:ml-4 text-6xl md:text-[8rem]">Contact.</span>
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-24 items-start">
          
          {/* SECTION FORMULAIRE ÉPURÉE */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-12">
              <h2 className="text-2xl font-serif mb-4">Demande de consultation</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 leading-relaxed font-medium">
                Veuillez remplir ce formulaire. Un collaborateur du cabinet vous recontactera sous 24h pour confirmer le rendez-vous.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400 group-focus-within:text-amber-700 transition-colors">Nom et Prénom</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-slate-200 py-4 focus:border-amber-700 outline-none text-sm tracking-widest transition-all" 
                  required 
                  onChange={(e) => setFormData({...formData, nomComplet: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative group">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400 group-focus-within:text-amber-700 transition-colors">Téléphone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-slate-200 py-4 focus:border-amber-700 outline-none text-sm tracking-widest" 
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                  />
                </div>
                <div className="relative group">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400 group-focus-within:text-amber-700 transition-colors">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-slate-200 py-4 focus:border-amber-700 outline-none text-sm tracking-widest" 
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400 group-focus-within:text-amber-700 transition-colors">Exposé du litige</label>
                <textarea 
                  rows={4} 
                  className="w-full bg-transparent border-b border-slate-200 py-4 focus:border-amber-700 outline-none text-sm tracking-widest resize-none" 
                  required 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit" 
                className="group relative flex items-center justify-between w-full border border-[#0F172A] p-6 hover:bg-[#0F172A] transition-all duration-700"
              >
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#0F172A] group-hover:text-white">Envoyer la demande</span>
                <span className="text-xl font-light text-amber-700 group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </form>
          </motion.div>

          {/* SECTION INFOS & CARTE */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="w-full lg:w-1/2 space-y-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <span className="text-amber-700 font-bold text-[9px] uppercase tracking-[0.3em] block mb-4">Adresse</span>
                <p className="text-sm font-serif leading-relaxed italic text-slate-600">
                  Avenue de la Justice, <br />
                  75008 Paris, France
                </p>
              </div>
              <div>
                <span className="text-amber-700 font-bold text-[9px] uppercase tracking-[0.3em] block mb-4">Contact Direct</span>
                <p className="text-sm font-serif leading-relaxed italic text-slate-600">
                  contact@justitia-law.fr <br />
                  +33 (0)1 40 00 00 00
                </p>
              </div>
            </div>

            <div className="relative h-[450px] w-full grayscale contrast-125 opacity-70 hover:opacity-100 transition-opacity duration-1000 border border-slate-200 group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.142047744348!2d2.3015!3d48.8738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUyJzI1LjciTiAywrAxOCcwNS40IkU!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[20px] border-[#FBFBFB] group-hover:border-[10px] transition-all duration-700" />
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}