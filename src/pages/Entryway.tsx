import React from 'react';

const Entryway = () => {
  return (
    <div className="bg-[#fcfbf9] font-['Inter'] text-[#1f1c18] min-h-[500vh] overflow-x-hidden">
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            data-alt="Double-height foyer with sculptural console" 
            style={{backgroundImage: "linear-gradient(rgba(252, 251, 249, 0.3), rgba(252, 251, 249, 0.6)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000')"}}
          ></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4 flex flex-col items-center gap-6">
          <span className="text-[#8a6d3b] font-bold tracking-[0.2em] uppercase text-sm">Collection III</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter text-[#1f1c18]">
            The Grand Entryway
          </h1>
          <p className="text-lg md:text-xl text-slate-700 max-w-2xl font-light">
            A double-height foyer collection featuring sculptural console tables and massive circular ottomans under custom chandeliers.
          </p>
          <button className="mt-8 bg-[#8a6d3b] hover:bg-[#8a6d3b]/90 text-white text-base font-bold h-14 px-8 rounded-full transition-colors flex items-center gap-2">
            <span>Discover the Collection</span>
            <span className="material-symbols-outlined text-xl">arrow_downward</span>
          </button>
        </div>
      </section>
      <section className="py-32 px-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The First Impression</h2>
            <p className="text-lg text-slate-600">Grand mirrors and statement seating create an immediate sense of arrival, setting the tone for the entire estate.</p>
          </div>
          <button className="border border-[#8a6d3b] text-[#8a6d3b] hover:bg-[#8a6d3b] hover:text-white px-6 py-3 rounded-lg font-medium transition-colors">
            View All Mirrors
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 shadow-lg shadow-slate-200">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                data-alt="Tall grand mirror in entryway" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-[#8a6d3b] font-bold flex items-center gap-2">View Details <span className="material-symbols-outlined text-sm">arrow_forward</span></span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">Aurelia Grand Mirror</h3>
            <p className="text-slate-500">Reflecting grandeur and light.</p>
          </div>
          <div className="group cursor-pointer mt-0 md:mt-12">
            <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 shadow-lg shadow-slate-200">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                data-alt="Plush velvet statement chair" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-[#8a6d3b] font-bold flex items-center gap-2">View Details <span className="material-symbols-outlined text-sm">arrow_forward</span></span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">Verona Statement Seating</h3>
            <p className="text-slate-500">Welcoming guests with plush luxury.</p>
          </div>
          <div className="group cursor-pointer mt-0 md:mt-24">
            <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 shadow-lg shadow-slate-200">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                data-alt="Sculptural dark wood console table" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=1000')"}}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-[#8a6d3b] font-bold flex items-center gap-2">View Details <span className="material-symbols-outlined text-sm">arrow_forward</span></span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">Obsidian Console</h3>
            <p className="text-slate-500">Sculptural forms to anchor the room.</p>
          </div>
        </div>
      </section>
      <section className="py-32 bg-white border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden aspect-square shadow-2xl shadow-slate-300/50">
              <div 
                className="w-full h-full bg-cover bg-center" 
                data-alt="Grand staircase with elegant furniture anchoring the space" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000')"}}
              ></div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[#8a6d3b] font-bold tracking-widest uppercase text-sm mb-4 block">Spatial Design</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Architectural Framing</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our pieces are designed not just to fill space, but to converse with the architecture. Grand staircases and sweeping doorways demand furniture that can anchor these large transitions without being overwhelmed.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#8a6d3b] text-3xl mt-1">architecture</span>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Proportional Harmony</h4>
                    <p className="text-slate-500">Scaled perfectly for double-height ceilings and expansive floor plans.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#8a6d3b] text-3xl mt-1">stairs</span>
                  <div>
                    <h4 class="text-xl font-bold mb-2">Transitional Anchors</h4>
                    <p class="text-slate-500">Strategic placement to guide flow between the entryway and main living spaces.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Entryway;
