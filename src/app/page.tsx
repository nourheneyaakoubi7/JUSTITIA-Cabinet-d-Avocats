"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[#FBFBFB] min-h-screen relative overflow-hidden">
      
      {/* --- BACKGROUND DESIGN ELEMENTS --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[10%] top-0 w-px h-full bg-slate-200 opacity-40" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-slate-200 opacity-20 hidden md:block" />
        <span className="absolute top-[20%] -left-20 text-[25vw] font-serif italic opacity-[0.02] select-none">Heritage</span>
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center px-6 md:px-20 pt-20">
        
        {/* PHOTO ANIMÉE EN ARRIÈRE-PLAN DU TITRE (ZOOM EFFECT) */}
        <div className="absolute left-0 top-0 w-full md:w-[60%] h-full z-0 opacity-10 md:opacity-20 pointer-events-none">
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.15 }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              repeatType: "reverse", 
              ease: "linear" 
            }}
            className="relative w-full h-full grayscale"
          >
            <Image 
              src="/images/justice_fig.jpg" 
              alt="" 
              fill 
              className="object-cover"
              priority 
            />
          </motion.div>
          {/* Dégradé pour fondre l'image dans le beige du site */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FBFBFB]/0 via-[#FBFBFB]/50 to-[#FBFBFB]" />
        </div>

        <div className="grid md:grid-cols-2 gap-20 items-center w-full max-w-7xl mx-auto relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-amber-700 font-bold tracking-[0.6em] text-[10px] uppercase block mb-8">Barreau de Tunis • Established 2003</span>
            <h1 className="text-6xl md:text-8xl font-serif text-[#0F172A] leading-[0.9] mb-10">
              Défendre <br/> l'essentiel. <br/>
              <span className="italic font-light text-slate-400/60">Assurer l'avenir.</span>
            </h1>
            <p className="text-slate-500 text-lg max-w-md font-light leading-relaxed mb-12 border-l border-amber-700/20 pl-8 bg-[#FBFBFB]/40 backdrop-blur-sm md:bg-transparent">
              Cabinet d'excellence dédié au droit des affaires. Nous transformons les défis complexes en leviers stratégiques.
            </p>
            <div className="flex flex-wrap gap-8">
              <Link href="/contact" className="bg-[#0F172A] text-white px-12 py-6 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-amber-800 transition-all shadow-2xl">
                Consultation
              </Link>
              <Link href="/services" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-[#0F172A]">
                <span>Expertises</span>
                <div className="h-[1px] w-8 bg-amber-700 group-hover:w-16 transition-all" />
              </Link>
            </div>
          </motion.div>

          {/* IMAGE SECONDAIRE (À DROITE) */}
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative h-[70vh] w-full hidden md:block grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl overflow-hidden group"
          >
            <Image src="/images/justice_fig2.jpg" alt="Heritage" fill className="object-cover transition-transform duration-[3s] group-hover:scale-110" />
            <div className="absolute inset-0 border-[20px] border-white/10" />
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-32 bg-[#0F172A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {[
            { n: "22", t: "Ans de Barreau" },
            { n: "1.2k+", t: "Dossiers Plaidés" },
            { n: "98%", t: "Taux de Réussite" },
            { n: "14", t: "Avocats Associés" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              className="space-y-4"
            >
              <div className="text-5xl font-serif text-amber-600">{stat.n}</div>
              <div className="text-[8px] uppercase tracking-[0.4em] text-slate-400 font-bold leading-relaxed">{stat.t}</div>
              <div className="h-px w-8 bg-white/10" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHIE SECTION */}
      <section className="py-40 px-6 md:px-20 bg-white relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-20 items-center">
          <div className="md:col-span-5 h-[600px] relative shadow-2xl grayscale">
             <Image src="/images/Amal_Clooney_AVOCAT.jpg" alt="Expertise" fill className="object-cover" />
             <div className="absolute -bottom-10 -right-10 bg-amber-700 w-40 h-40 flex items-center justify-center p-8 text-white">
                <p className="text-[10px] uppercase tracking-widest font-bold leading-tight">L'excellence comme seul standard.</p>
             </div>
          </div>
          
          <div className="md:col-span-7 space-y-12">
            <span className="text-amber-700 font-bold tracking-[0.5em] text-[10px] uppercase block">Notre Philosophie</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#0F172A] leading-tight">Une vision moderne du droit, ancrée dans la tradition.</h2>
            <p className="text-slate-500 font-light text-xl leading-relaxed italic border-l-2 border-slate-100 pl-10">
              "La loi n'est pas une contrainte, c'est l'architecture qui permet à vos ambitions de s'élever en toute sécurité."
            </p>
            <Link href="/qui-sommes-nous" className="inline-block border-b border-amber-700 pb-2 text-[10px] uppercase tracking-[0.4em] font-bold text-[#0F172A] hover:text-amber-700 transition-colors">
              Découvrir nos valeurs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}