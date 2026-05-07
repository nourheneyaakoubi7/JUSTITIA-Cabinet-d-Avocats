export default function ZoomAlbum() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center animate-zoom grayscale"
        style={{ backgroundImage: "url('/images/justice_fig.jpg')" }} 
      />
      <div className="absolute inset-0 bg-[#0F172A]/60" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
        <span className="text-amber-600 text-[10px] uppercase tracking-[0.8em] font-bold mb-6">Cabinet d'Avocats Associés</span>
        <h1 className="text-5xl md:text-8xl font-serif tracking-tight leading-none mb-10">
          La Justice <br/> <span className="italic font-light">comme Engagement.</span>
        </h1>
        <div className="h-px w-32 bg-white/20" />
      </div>
    </section>
  );
}