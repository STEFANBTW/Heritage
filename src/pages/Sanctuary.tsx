import React from 'react';

const Sanctuary = () => {
  return (
    <div className="bg-[#0b0c10] text-slate-100 font-['Manrope'] min-h-screen antialiased selection:bg-[#d4af37]/30 selection:text-white">
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          data-alt="High-key silk-canopied bed facing floor-to-ceiling windows overlooking a misty forest" 
          style={{backgroundImage: "url('https://images.unsplash.com/photo-1505693416388-b0346efee535?auto=format&fit=crop&q=80&w=2000')"}}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0b0c10]"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-5xl px-6 mt-20">
          <div className="flex items-center gap-4 mb-2">
            <span className="w-12 h-[1px] bg-[#d4af37]/60"></span>
            <h2 className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#d4af37]/80 font-medium">Master Suite Collection</h2>
            <span className="w-12 h-[1px] bg-[#d4af37]/60"></span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tighter leading-none text-white drop-shadow-2xl">The Sanctuary</h1>
          <p className="text-lg md:text-2xl font-light max-w-2xl mt-6 text-white/80 drop-shadow-md">A haven of nocturnal tranquility wrapped in obsidian and soft gold, designed for the ultimate restorative experience.</p>
          <button className="mt-12 bg-[#d4af37]/80 backdrop-blur-md text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#d4af37] transition-all duration-300 shadow-2xl hover:shadow-[#d4af37]/30 hover:-translate-y-1">Explore the Suite</button>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll to discover</span>
          <span className="material-symbols-outlined animate-bounce">keyboard_arrow_down</span>
        </div>
      </section>
      <section className="py-32 md:py-48 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <div className="flex-1 space-y-8 lg:pr-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold">Chapter I</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-[1.1]">The Art of <br/>the Evening</h2>
            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">End your day bathed in soft, warm accent light. Every detail, from the bespoke vanity to the dedicated nightcap alcove, is crafted to elevate your evening rituals into moments of pure serenity.</p>
            <div className="pt-8">
              <button className="flex items-center gap-3 text-white border-b border-white/50 pb-1 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors uppercase tracking-widest text-sm font-medium">
                View Evening Amenities <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="flex-1 w-full grid grid-cols-2 gap-4 md:gap-8">
            <div className="space-y-4 md:space-y-8 mt-12 lg:mt-24">
              <div 
                className="w-full aspect-[4/5] bg-cover bg-center rounded-xl shadow-2xl relative overflow-hidden" 
                data-alt="Bespoke vanity table with mirror bathed in morning light" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1000')"}}
              >
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
              </div>
              <div 
                className="w-full aspect-square bg-cover bg-center rounded-xl shadow-xl relative overflow-hidden" 
                data-alt="Minimalist morning coffee station with espresso maker" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')"}}
              >
                <div className="absolute inset-0 bg-black/50 mix-blend-multiply"></div>
              </div>
            </div>
            <div className="space-y-4 md:space-y-8">
              <div 
                className="w-full aspect-square bg-cover bg-center rounded-xl shadow-xl relative overflow-hidden" 
                data-alt="Comfortable chaise lounge beside a bright window" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&q=80&w=1000')"}}
              >
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
              </div>
              <div className="w-full aspect-[4/5] bg-[#151821] rounded-xl flex items-center justify-center p-8 lg:p-12 text-center border border-white/10 shadow-2xl">
                <div className="space-y-6">
                  <span className="material-symbols-outlined text-[#d4af37] text-4xl">bedtime</span>
                  <p className="text-xl md:text-2xl text-slate-200 font-light italic leading-relaxed">"A quiet corner for reflection as the world goes to sleep."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0f111a] py-32 md:py-48 relative border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold mb-4 block">Chapter II</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">The Dressing Suite</h2>
            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">An expansive sanctuary dedicated to your wardrobe. Featuring a central island with glass tops to showcase bespoke accessories under warm focused light, and velvet-lined drawers that glide with a silent touch.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start relative">
            <div className="lg:col-span-7 lg:sticky lg:top-32">
              <div 
                className="w-full aspect-[4/3] md:aspect-[16/10] bg-cover bg-center rounded-2xl shadow-2xl relative overflow-hidden border border-white/10" 
                data-alt="Expansive walk-in closet island with glass display tops" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=2000')"}}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="text-sm text-[#d4af37] uppercase tracking-widest font-medium opacity-90 mb-1">Master Dressing</p>
                  <p className="text-2xl font-light">The Central Island</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-24 lg:pb-32 lg:mt-[20vh]">
              <div className="flex flex-col gap-8 group">
                <div 
                  className="w-full aspect-square bg-cover bg-center rounded-xl shadow-2xl overflow-hidden relative border border-white/5" 
                  data-alt="Velvet-lined luxury jewelry drawer" 
                  style={{backgroundImage: "url('https://images.unsplash.com/photo-1617364852223-75f57e78dc96?auto=format&fit=crop&q=80&w=1000')"}}
                >
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500"></div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-light text-white mb-4">Midnight Velvet Protection</h3>
                  <p className="text-slate-400 font-light leading-relaxed text-lg">Luxurious soft-close cabinetry protects your most treasured pieces in individual, deep-hued velvet-lined compartments, ensuring preservation and elegance.</p>
                </div>
              </div>
              <div className="flex flex-col gap-8 group">
                <div 
                  className="w-full aspect-square bg-cover bg-center rounded-xl shadow-2xl overflow-hidden relative border border-white/5" 
                  data-alt="Bespoke glass top display for accessories" 
                  style={{backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')"}}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-light text-white mb-4">Illuminated Display</h3>
                  <p className="text-slate-400 font-light leading-relaxed text-lg">Integrated warm gold lighting under glass countertops creates a boutique-like experience within your own private nocturnal quarters.</p>
                </div>
              </div>
              <div className="flex flex-col gap-8 group">
                <div 
                  className="w-full aspect-square bg-cover bg-center rounded-xl shadow-2xl overflow-hidden relative border border-white/5" 
                  data-alt="Floor-to-ceiling bespoke wardrobe cabinetry" 
                  style={{backgroundImage: "url('https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1000')"}}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-light text-white mb-4">Architectural Millwork</h3>
                  <p className="text-slate-400 font-light leading-relaxed text-lg">Floor-to-ceiling custom cabinetry crafted from sustainably sourced dark oak, finished with a subtle charcoal wash to maintain the suite's dramatic intimacy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-32 md:py-48 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold mb-4 block">Chapter III</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">Tactile Comfort</h2>
            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">Experience the profound difference of heritage materials. We source only the finest Mongolian cashmere, high-thread-count dark Egyptian cotton linens, and sustainably harvested deep woods.</p>
          </div>
          <button className="flex items-center gap-2 text-[#d4af37] font-bold hover:text-white transition-colors uppercase tracking-widest text-sm pb-2">
            Material Library <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl mb-6 aspect-square shadow-2xl border border-white/5 relative">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                data-alt="Macro shot of crisp high-thread-count white linen" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-black/30 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-50"></div>
            </div>
            <h3 className="text-2xl font-light text-white mb-2">1000-Thread Linens</h3>
            <p className="text-slate-400 font-light leading-relaxed">Crisp, breathable, and woven for exceptional longevity and nocturnal comfort.</p>
          </div>
          <div className="group cursor-pointer md:mt-16">
            <div className="overflow-hidden rounded-xl mb-6 aspect-square shadow-2xl border border-white/5 relative">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                data-alt="Macro detail of soft grey cashmere throw texture" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1617364852223-75f57e78dc96?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-black/40 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60"></div>
            </div>
            <h3 className="text-2xl font-light text-white mb-2">Mongolian Cashmere</h3>
            <p className="text-slate-400 font-light leading-relaxed">Unrivaled softness and warmth for evening relaxation and tactile indulgence.</p>
          </div>
          <div className="group cursor-pointer md:mt-32">
            <div className="overflow-hidden rounded-xl mb-6 aspect-square shadow-2xl border border-white/5 relative">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                data-alt="Macro shot of smooth wood grain cabinetry with soft lighting" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-black/50 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-70"></div>
            </div>
            <h3 className="text-2xl font-light text-white mb-2">Heritage Woodwork</h3>
            <p className="text-slate-400 font-light leading-relaxed">Hand-finished dark surfaces with seamless, soft-close mechanics and hidden joints.</p>
          </div>
        </div>
      </section>
      <section className="relative min-h-screen flex items-center bg-[#050608]">
        <div className="absolute inset-0 w-full h-full">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            data-alt="Low-light master bedroom with warm ambient lighting glowing from the bed frame" 
            style={{backgroundImage: "url('https://images.unsplash.com/photo-1505693416388-b0346efee535?auto=format&fit=crop&q=80&w=2000')"}}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[#050608]/60 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-12 py-32 flex flex-col items-center text-center">
          <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold mb-8">Chapter IV</span>
          <span className="material-symbols-outlined text-5xl md:text-6xl text-[#d4af37] mb-6 drop-shadow-[0_0_20px_rgba(197,160,89,0.6)]">nights_stay</span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white mb-8">Evening Rituals</h2>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed mb-16">In the deep night, the suite truly shines. Integrated, warm gold ambient lighting softly illuminates from the architectural bed frame, creating a cocoon of dark luxury designed to gently guide you toward restful sleep.</p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-[#d4af37] hover:bg-white hover:text-[#0b0c10] text-[#0b0c10] px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_25px_rgba(197,160,89,0.4)]">Commission a Suite</button>
            <button className="bg-transparent border border-white/30 text-white hover:bg-white/10 px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-colors">Download Lookbook</button>
          </div>
        </div>
      </section>
      <style>{`
        html { scroll-behavior: smooth; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Sanctuary;
