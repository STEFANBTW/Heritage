import React from 'react';

const Study = () => {
  return (
    <div className="bg-[#f8f6f6] dark:bg-[#1a1614] text-slate-900 dark:text-[#f4edea] font-['Manrope'] antialiased">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <section 
          className="relative h-screen w-full flex items-end pb-32 px-10 md:px-20 lg:px-40 bg-cover bg-center bg-no-repeat" 
          style={{backgroundImage: "linear-gradient(to top, rgba(26, 22, 20, 0.9) 0%, rgba(26, 22, 20, 0.2) 50%, rgba(26, 22, 20, 0.6) 100%), url('https://images.unsplash.com/photo-1505409627970-843228e5d780?auto=format&fit=crop&q=80&w=2000')"}}
        >
          <div className="max-w-4xl flex flex-col gap-6 z-10">
            <div className="inline-flex items-center gap-2 text-[#c5a059] font-semibold tracking-widest uppercase text-sm mb-2">
              <span className="w-8 h-[1px] bg-[#c5a059]"></span>
              The Executive Study
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-[-0.02em] text-[#f4edea] drop-shadow-lg font-['Playfair_Display']">
              Commanding <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4edea] to-[#c5a059]">Presence.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#a6958f] max-w-2xl mt-4 font-medium italic">
              Where profound decisions are made. A sanctuary of power, crafted from ancient walnut, hand-burnished leather, and quiet, unyielding design.
            </p>
            <div className="mt-8 flex gap-6">
              <button className="flex items-center justify-center rounded-lg h-14 px-8 bg-[#c5a059] text-[#1a1614] text-base font-bold tracking-wide hover:bg-[#c5a059]/90 transition-colors">
                Explore the Collection
              </button>
              <button className="flex items-center justify-center rounded-lg h-14 px-8 border border-[#2a2422] bg-[#1a1614]/50 backdrop-blur text-[#f4edea] text-base font-bold tracking-wide hover:bg-[#2a2422] transition-colors">
                View Lookbook
              </button>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
            <span className="text-xs uppercase tracking-widest text-[#a6958f]">Scroll</span>
            <span className="material-symbols-outlined text-[#a6958f]">arrow_downward</span>
          </div>
        </section>
        <section className="py-32 px-10 md:px-20 lg:px-40 max-w-[1600px] mx-auto w-full">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1 flex flex-col gap-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.02em] font-['Playfair_Display'] italic">
                The Power of <span className="text-[#c5a059]">Stillness</span>
              </h2>
              <p className="text-lg text-[#a6958f] leading-relaxed">
                Designed for absolute focus and refined comfort, our executive study environments are tailored to those who shape the world from within their private sanctums.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="flex flex-col gap-4 border-l border-[#c5a059]/30 pl-6">
                  <h3 className="text-xl font-bold text-[#f4edea] font-['Playfair_Display']">Leather Artifacts</h3>
                  <p className="text-[#a6958f] text-sm leading-relaxed">Hand-stitched leather desk accessories that age with grace.</p>
                </div>
                <div className="flex flex-col gap-4 border-l border-[#c5a059]/30 pl-6">
                  <h3 className="text-xl font-bold text-[#f4edea] font-['Playfair_Display']">Ergonomic Mastery</h3>
                  <p className="text-[#a6958f] text-sm leading-relaxed">The ultimate executive chair, blending lumbar support with a classic silhouette.</p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 gap-4 h-[600px]">
                <div className="col-span-1 row-span-2 rounded-xl bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&q=80&w=1000')"}}></div>
                <div className="col-span-1 row-span-1 rounded-xl bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1000')"}}></div>
                <div className="col-span-1 row-span-1 rounded-xl bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')"}}></div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative h-screen w-full bg-black overflow-hidden group">
          <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{backgroundImage: "url('https://images.unsplash.com/photo-1505409627970-843228e5d780?auto=format&fit=crop&q=80&w=2000')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1614]/80 via-transparent to-transparent"></div>
          <div className="absolute top-12 left-12 md:left-24 z-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#f4edea] font-['Playfair_Display'] mb-4">Shop the Room</h2>
            <p className="text-[#a6958f] max-w-sm">Interact with the elements that define this curated environment.</p>
          </div>
          <div className="absolute top-[55%] left-[45%] shop-hotspot z-30">
            <div className="w-4 h-4 rounded-full bg-[#c5a059] hotspot-glow cursor-pointer border border-white/20"></div>
            <div className="product-popover absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-[#2a2422]/95 backdrop-blur-xl border border-[#c5a059]/20 p-5 rounded-lg opacity-0 invisible transition-all duration-500 translate-y-2">
              <img alt="Live Edge Desk" className="w-full h-32 object-cover rounded mb-4" src="https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&q=80&w=1000"/>
              <h4 className="text-[#f4edea] font-bold font-['Playfair_Display'] mb-1 text-lg">Live-Edge Walnut Desk</h4>
              <p className="text-[#c5a059] font-semibold mb-3">$14,500</p>
              <button className="w-full py-2 bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 text-xs font-bold uppercase tracking-widest transition-colors rounded">View Details</button>
            </div>
          </div>
          <div className="absolute top-[65%] left-[30%] shop-hotspot z-30">
            <div className="w-4 h-4 rounded-full bg-[#c5a059] hotspot-glow cursor-pointer border border-white/20"></div>
            <div className="product-popover absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-[#2a2422]/95 backdrop-blur-xl border border-[#c5a059]/20 p-5 rounded-lg opacity-0 invisible transition-all duration-500 translate-y-2">
              <img alt="Executive Chair" className="w-full h-32 object-cover rounded mb-4" src="https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000"/>
              <h4 className="text-[#f4edea] font-bold font-['Playfair_Display'] mb-1 text-lg">The Commander Chair</h4>
              <p className="text-[#c5a059] font-semibold mb-3">$4,200</p>
              <button className="w-full py-2 bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 text-xs font-bold uppercase tracking-widest transition-colors rounded">View Details</button>
            </div>
          </div>
          <div className="absolute top-[40%] left-[75%] shop-hotspot z-30">
            <div className="w-4 h-4 rounded-full bg-[#c5a059] hotspot-glow cursor-pointer border border-white/20"></div>
            <div className="product-popover absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-[#2a2422]/95 backdrop-blur-xl border border-[#c5a059]/20 p-5 rounded-lg opacity-0 invisible transition-all duration-500 -translate-y-2">
              <img alt="Floor Lamp" className="w-full h-32 object-cover rounded mb-4" src="https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000"/>
              <h4 className="text-[#f4edea] font-bold font-['Playfair_Display'] mb-1 text-lg">Articulated Brass Lamp</h4>
              <p className="text-[#c5a059] font-semibold mb-3">$1,850</p>
              <button className="w-full py-2 bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 text-xs font-bold uppercase tracking-widest transition-colors rounded">View Details</button>
            </div>
          </div>
          <div className="absolute top-[75%] left-[65%] shop-hotspot z-30">
            <div className="w-4 h-4 rounded-full bg-[#c5a059] hotspot-glow cursor-pointer border border-white/20"></div>
            <div className="product-popover absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-[#2a2422]/95 backdrop-blur-xl border border-[#c5a059]/20 p-5 rounded-lg opacity-0 invisible transition-all duration-500 translate-y-2">
              <img alt="Velvet Chairs" className="w-full h-32 object-cover rounded mb-4" src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&q=80&w=1000"/>
              <h4 className="text-[#f4edea] font-bold font-['Playfair_Display'] mb-1 text-lg">Midnight Velvet Club Chair</h4>
              <p className="text-[#c5a059] font-semibold mb-3">$3,400</p>
              <button className="w-full py-2 bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 text-xs font-bold uppercase tracking-widest transition-colors rounded">View Details</button>
            </div>
          </div>
        </section>
        <section className="relative h-[150vh] w-full bg-[#2a2422] flex flex-col justify-center items-center py-40 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-cover bg-center opacity-40" style={{backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000')", backgroundAttachment: "fixed"}}></div>
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1a1614] via-transparent to-[#1a1614]"></div>
          <div className="relative z-10 flex flex-col items-center text-center px-10 max-w-4xl gap-10">
            <span className="material-symbols-outlined text-5xl text-[#c5a059]">menu_book</span>
            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-[-0.02em] font-['Playfair_Display'] italic">Curated <br/>Knowledge</h2>
            <p className="text-xl text-[#a6958f] max-w-2xl font-medium">Floor-to-ceiling modular shelving integrated flawlessly into the architecture of the room.</p>
          </div>
          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-10 mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1a1614]/80 backdrop-blur p-8 rounded-xl border border-[#c5a059]/10 flex flex-col gap-4">
              <span className="material-symbols-outlined text-3xl text-[#c5a059]">architecture</span>
              <h3 className="text-2xl font-bold font-['Playfair_Display']">Modular Framework</h3>
              <p className="text-[#a6958f]">Customizable shelving units designed to adapt to your growing collection.</p>
            </div>
            <div className="bg-[#1a1614]/80 backdrop-blur p-8 rounded-xl border border-[#c5a059]/10 flex flex-col gap-4 translate-y-8">
              <span className="material-symbols-outlined text-3xl text-[#c5a059]">hardware</span>
              <h3 className="text-2xl font-bold font-['Playfair_Display']">The Brass Ladder</h3>
              <p className="text-[#a6958f]">Engineered with precision bearings and solid brass rails.</p>
            </div>
            <div className="bg-[#1a1614]/80 backdrop-blur p-8 rounded-xl border border-[#c5a059]/10 flex flex-col gap-4">
              <span className="material-symbols-outlined text-3xl text-[#c5a059]">lightbulb</span>
              <h3 className="text-2xl font-bold font-['Playfair_Display']">Integrated Illumination</h3>
              <p className="text-[#a6958f]">Concealed LED strips wash the spines of your books in warm light.</p>
            </div>
          </div>
        </section>
        <section className="py-32 px-10 md:px-20 lg:px-40 max-w-[1600px] mx-auto w-full bg-[#1a1614]">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.02em] mb-6 font-['Playfair_Display'] italic">Materiality &amp; Focus</h2>
            <p className="text-lg text-[#a6958f] max-w-2xl mx-auto">An obsession with texture. Materials that develop a rich patina over a lifetime of use.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1000')"}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614] via-[#1a1614]/20 to-transparent opacity-80"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-[#f4edea] mb-2 font-['Playfair_Display']">Aged Walnut</h3>
                <p className="text-[#a6958f] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">Sustainably sourced, kiln-dried, and finished with natural oils.</p>
              </div>
            </div>
            <div className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer md:-translate-y-8">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')"}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614] via-[#1a1614]/20 to-transparent opacity-80"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-[#f4edea] mb-2 font-['Playfair_Display']">Burnished Brass</h3>
                <p className="text-[#a6958f] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">Custom-cast hardware that provides a warm, metallic contrast.</p>
              </div>
            </div>
            <div className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://images.unsplash.com/photo-1617364852223-75f57e78dc96?auto=format&fit=crop&q=80&w=1000')"}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614] via-[#1a1614]/20 to-transparent opacity-80"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-[#f4edea] mb-2 font-['Playfair_Display']">Textured Linen</h3>
                <p className="text-[#a6958f] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">Acoustically dampening wall coverings that maintain silence.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="relative py-32 border-t border-[#c5a059]/10 bg-[#1a1614]">
          <div className="absolute inset-0 w-1/2 bg-[#2a2422] hidden lg:block"></div>
          <div className="relative max-w-[1600px] mx-auto px-10 md:px-20 lg:px-40 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 flex flex-col gap-8 z-10 lg:pr-10">
              <div className="inline-flex items-center gap-2 text-[#c5a059] font-semibold tracking-widest uppercase text-sm mb-2">
                <span className="w-8 h-[1px] bg-[#c5a059]"></span>
                Seating Arrangements
              </div>
              <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.02em] font-['Playfair_Display'] italic">
                The Private <br/>Gallery
              </h2>
              <p className="text-lg text-[#a6958f] leading-relaxed italic">
                A sanctuary within a sanctuary. The seating area features twin velvet club chairs facing a minimalist marble fireplace.
              </p>
              <ul className="flex flex-col gap-6 mt-6">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#c5a059] mt-1">check_circle</span>
                  <div>
                    <h4 className="text-[#f4edea] font-bold text-lg font-['Playfair_Display']">Velvet Club Chairs</h4>
                    <p className="text-[#a6958f] text-sm mt-1">Deep, encompassing comfort upholstered in midnight velvet.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#c5a059] mt-1">check_circle</span>
                  <div>
                    <h4 className="text-[#f4edea] font-bold text-lg font-['Playfair_Display']">Monolithic Hearth</h4>
                    <p className="text-[#a6958f] text-sm mt-1">A seamless slab of Nero Marquina marble framing the subtle flames.</p>
                  </div>
                </li>
              </ul>
              <button className="mt-8 self-start flex items-center gap-2 border-b-2 border-[#c5a059] pb-1 text-[#c5a059] hover:text-white hover:border-white transition-colors font-bold tracking-wide uppercase text-sm">
                View the Gallery Collection <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="lg:w-1/2 w-full z-10">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&q=80&w=1000')"}}></div>
                <div className="absolute inset-4 border border-[#c5a059]/20 rounded-xl pointer-events-none"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <style>{`
        .serif-font {
            font-family: 'Playfair Display', serif;
        }
        .hotspot-glow {
            box-shadow: 0 0 15px rgba(197, 160, 89, 0.5);
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.2); opacity: 1; }
            100% { transform: scale(1); opacity: 0.8; }
        }
        .shop-hotspot:hover .product-popover {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default Study;
