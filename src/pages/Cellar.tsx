import React from 'react';

const Cellar = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-[#f8f6f6] dark:bg-[#221013] font-['Epilogue'] text-slate-900 dark:text-slate-100">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex-1 w-full">
          {/* Hero Section (100vh approximate) */}
          <section className="min-h-[90vh] flex flex-col justify-center px-4 md:px-10 lg:px-40 py-10">
            <div className="max-w-[1200px] mx-auto w-full @container">
              <div 
                className="flex min-h-[60vh] md:min-h-[75vh] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-4 md:p-10 relative overflow-hidden" 
                data-alt="Dark subterranean wine cellar with stone table" 
                style={{backgroundImage: "linear-gradient(rgba(34, 16, 19, 0.6) 0%, rgba(34, 16, 19, 0.8) 100%), url('https://images.unsplash.com/photo-1597211833712-5e41f102b3ba?auto=format&fit=crop&q=80&w=2000')"}}
              >
                <div className="flex flex-col gap-4 text-center max-w-3xl z-10">
                  <h1 className="text-slate-100 text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-[-0.033em]">
                    The Connoisseur's Cellar
                  </h1>
                  <p className="text-slate-200 text-lg md:text-xl font-normal leading-relaxed">
                    Curated heritage pieces for the ultimate subterranean tasting room. Where legacy meets lifestyle in deep oak and aged stone.
                  </p>
                </div>
                <button className="z-10 mt-8 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 md:h-14 md:px-8 bg-[#d41132] text-white text-base md:text-lg font-bold leading-normal tracking-[0.015em] hover:bg-[#d41132]/90 transition-transform hover:scale-105">
                  <span className="truncate">Explore the Cellar</span>
                </button>
              </div>
            </div>
          </section>
          {/* Section 2: The Vintage Archive */}
          <section className="py-20 px-4 md:px-10 lg:px-40 bg-[#f8f6f6]/50 dark:bg-[#221013]/50">
            <div className="max-w-[1200px] mx-auto w-full">
              <div className="flex items-center gap-4 mb-10">
                <span className="material-symbols-outlined text-[#d41132] text-3xl">shelves</span>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em]">The Vintage Archive</h2>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">Custom climate-controlled racking systems designed to showcase and preserve your rarest bottles with architectural grace.</p>
              {/* Horizontal Scroll Container */}
              <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
                <div className="flex-none w-[85vw] md:w-[400px] snap-center flex flex-col gap-4 group">
                  <div 
                    className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl overflow-hidden relative" 
                    data-alt="Custom mahogany wine racking system" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&q=80&w=1000')"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-normal mb-1">Climate-Controlled Racking</h3>
                    <p className="text-[#d41132] text-sm font-medium leading-normal">Custom mahogany systems</p>
                  </div>
                </div>
                <div className="flex-none w-[85vw] md:w-[400px] snap-center flex flex-col gap-4 group">
                  <div 
                    className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl overflow-hidden relative" 
                    data-alt="Architectural stone archways for wine" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&q=80&w=1000')"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-normal mb-1">Display Archways</h3>
                    <p className="text-[#d41132] text-sm font-medium leading-normal">Architectural stone details</p>
                  </div>
                </div>
                <div className="flex-none w-[85vw] md:w-[400px] snap-center flex flex-col gap-4 group">
                  <div 
                    className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl overflow-hidden relative" 
                    data-alt="Secure rare bottle storage shelves" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1559619652-f6859336d6a9?auto=format&fit=crop&q=80&w=1000')"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-normal mb-1">Reserve Collection Shelving</h3>
                    <p className="text-[#d41132] text-sm font-medium leading-normal">Secure rare bottle storage</p>
                  </div>
                </div>
                <div className="flex-none w-[85vw] md:w-[400px] snap-center flex flex-col gap-4 group">
                  <div 
                    className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl overflow-hidden relative" 
                    data-alt="Magnum bottle display cradle" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=1000')"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-normal mb-1">Magnum Cradle</h3>
                    <p className="text-[#d41132] text-sm font-medium leading-normal">Highlighting exceptional formats</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Section 3: Sensory Design */}
          <section className="py-24 px-4 md:px-10 lg:px-40">
            <div className="max-w-[1200px] mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className="material-symbols-outlined text-[#d41132] text-3xl">chair</span>
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em]">Sensory Design</h2>
                </div>
                <h3 className="text-2xl font-medium mb-4">The Tasting Chair</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  Experience the perfect pour in our signature low-slung leather tasting chair. Designed not just for comfort, but to position you perfectly within the acoustics of a stone-walled room, allowing the subtle notes of conversation and decanting to resonate beautifully.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#d41132]">check_circle</span>
                    <span>Premium hand-stitched saddle leather</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#d41132]">check_circle</span>
                    <span>Ergonomic pitch for relaxed tasting posture</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#d41132]">check_circle</span>
                    <span>Acoustically dampening solid oak frame</span>
                  </li>
                </ul>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-[#d41132]/10 text-[#d41132] border border-[#d41132]/30 text-base font-bold leading-normal hover:bg-[#d41132]/20 transition-colors">
                  View Seating Collection
                </button>
              </div>
              <div 
                className="order-1 md:order-2 h-[500px] md:h-[700px] rounded-xl overflow-hidden relative" 
                data-alt="Low slung leather tasting chair" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#221013]/80 to-transparent flex items-end p-8">
                  <p className="text-white text-lg font-medium">Deep Burgandy Leather Finish</p>
                </div>
              </div>
            </div>
          </section>
          {/* Section 4: Crafting the Social Hour */}
          <section className="py-24 px-4 md:px-10 lg:px-40 bg-[#f8f6f6]/50 dark:bg-[#221013]/50">
            <div className="max-w-[1200px] mx-auto w-full">
              <div className="text-center mb-16">
                <span className="material-symbols-outlined text-[#d41132] text-4xl mb-4">groups</span>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-[-0.015em] mb-4">Crafting the Social Hour</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Where collections are shared and memories are decanted. Our integrated bar cabinets are the focal point of subterranean gatherings.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
                {/* Main Large Image */}
                <div 
                  className="md:col-span-8 rounded-xl overflow-hidden relative group h-[400px] md:h-full" 
                  data-alt="Group gathering around cellar bar" 
                  style={{backgroundImage: "url('https://images.unsplash.com/photo-1572569992823-346765d95728?auto=format&fit=crop&q=80&w=2000')", backgroundSize: "cover", backgroundPosition: "center"}}
                >
                  <div className="absolute inset-0 bg-[#221013]/40 group-hover:bg-[#221013]/20 transition-colors duration-500"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-white text-2xl font-bold mb-2">The Sommelier's Island</h3>
                    <p className="text-slate-200">Central tasting station with integrated chilling.</p>
                  </div>
                </div>
                {/* Side Stacked Images */}
                <div className="md:col-span-4 flex flex-col gap-6 h-[600px] md:h-full">
                  <div 
                    className="flex-1 rounded-xl overflow-hidden relative group" 
                    data-alt="Integrated glassware storage cabinet" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/40 group-hover:bg-[#221013]/20 transition-colors duration-500"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-xl font-bold">Glassware Integration</h3>
                    </div>
                  </div>
                  <div 
                    className="flex-1 rounded-xl overflow-hidden relative group" 
                    data-alt="Pouring wine at tasting table" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
                  >
                    <div className="absolute inset-0 bg-[#221013]/40 group-hover:bg-[#221013]/20 transition-colors duration-500"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-xl font-bold">The Art of the Pour</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Section 5: The Collector's Detail */}
          <section className="py-24 px-4 md:px-10 lg:px-40">
            <div className="max-w-[1200px] mx-auto w-full">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="material-symbols-outlined text-[#d41132] text-3xl">handyman</span>
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em]">The Collector's Detail</h2>
                  </div>
                  <p className="text-lg text-slate-600 dark:text-slate-400">Masterful craftsmanship in every joint and gauge.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col gap-4">
                  <div 
                    className="w-full aspect-square rounded-xl overflow-hidden" 
                    data-alt="Hand carved wood joinery detail" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1617364852223-75f57e78dc96?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
                  >
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Dovetail Joinery</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Traditional hand-cut joints ensuring centuries of stability in humid environments.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 mt-0 md:mt-12">
                  <div 
                    className="w-full aspect-square rounded-xl overflow-hidden" 
                    data-alt="Custom brass temperature gauge" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
                  >
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Brass Instrumentation</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Analog hygrometers and thermometers housed in aged brass bezels.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 mt-0 md:mt-24">
                  <div 
                    className="w-full aspect-square rounded-xl overflow-hidden" 
                    data-alt="Rich oak wood grain texture" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')", backgroundSize: "cover", backgroundPosition: "center"}}
                  >
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Heritage Oak Finish</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Deep, penetrating stains that highlight the natural grain while protecting the wood.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Footer Call to Action */}
          <section className="py-20 px-4 border-t border-[#d41132]/20 bg-[#f8f6f6] dark:bg-[#221013] text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Begin Your Cellar Commission</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">Speak with our design team to start conceptualizing your bespoke subterranean space.</p>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-[#d41132] text-white text-lg font-bold leading-normal tracking-[0.015em] mx-auto hover:bg-[#d41132]/90 transition-colors">
              Request Consultation
            </button>
          </section>
        </main>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Cellar;
