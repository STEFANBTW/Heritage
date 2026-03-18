import React from 'react';

const Dining = () => {
  return (
    <div className="bg-[#0f0f0f] text-slate-100 font-sans selection:bg-[#d44211]/30 selection:text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&display=swap');
        .font-display { font-family: 'Newsreader', serif; }
        .section-100vh { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; }
      `}</style>

      {/* HERO SECTION (From Block 2) */}
      <section className="section-100vh relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f0f0f]/20 to-[#0f0f0f] z-10"></div>
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-[10s] hover:scale-105" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=2000')" }}
          ></div>
        </div>
        <div className="relative z-20 text-center max-w-5xl px-8 flex flex-col items-center">
          <span className="text-[#d44211] text-sm font-bold tracking-[0.5em] uppercase mb-6 opacity-0 animate-[fadeIn_1s_ease-out_forwards]">Established 1924</span>
          <h1 className="text-slate-100 text-6xl md:text-8xl font-light italic mb-8 leading-tight font-display">
            Architectural <br/><span className="font-bold not-italic">Dining Environments</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Sculpting the atmosphere where gastronomy meet architectural legacy. 
            Experience the intersection of form, light, and materiality.
          </p>
          <div className="w-px h-24 bg-gradient-to-b from-[#d44211] to-transparent"></div>
        </div>
      </section>

      {/* CURATED ELEMENTS (From Block 2 - Masonry) */}
      <section className="section-100vh bg-[#0f0f0f] flex flex-col justify-center px-8 md:px-16 py-20 border-t border-[#d44211]/10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase mb-4">The Vocabulary of Space</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-display">Curated Elements</h3>
          </div>
          <p className="text-slate-400 max-w-md italic text-lg leading-relaxed font-display">
            "Architecture is the learned game, correct and magnificent, of forms assembled in the light."
          </p>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 grid-rows-2 gap-4 h-[60vh] min-h-[500px]">
          <div className="md:col-span-8 row-span-2 group overflow-hidden relative rounded-sm">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/80 to-transparent p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <h4 className="text-2xl font-bold text-white font-display">Structural Vaulting</h4>
              <p className="text-slate-200">Engineering grandeur through height and geometry.</p>
            </div>
          </div>
          <div className="md:col-span-4 row-span-1 group overflow-hidden relative rounded-sm">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <span className="text-xs tracking-widest uppercase font-bold border-b border-[#d44211] py-1">Ambient Light Control</span>
            </div>
          </div>
          <div className="md:col-span-4 row-span-1 group overflow-hidden relative rounded-sm">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1577140918692-788fa8a196b7?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <span className="text-xs tracking-widest uppercase font-bold border-b border-[#d44211] py-1">Bespoke Tablescapes</span>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROCESS (From Block 2) */}
      <section className="section-100vh bg-[#1a1a1a] flex items-center relative overflow-hidden p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-screen">
          <div className="flex flex-col justify-center px-12 md:px-24 bg-[#0f0f0f] border-r border-[#d44211]/10 py-20">
            <h2 className="text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase mb-6">The Process</h2>
            <h3 className="text-4xl md:text-6xl font-bold mb-8 leading-tight font-display">The Master Craftsman's <br/><span className="italic font-light">Atelier</span></h3>
            <div className="space-y-8 max-w-lg">
              <div className="flex gap-6 items-start">
                <span className="text-[#d44211] text-2xl font-display">01</span>
                <div>
                  <h4 className="text-lg font-bold mb-2">Ancestral Joinery</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Precision-milled mortise and tenon joints in Heritage Oak, designed to endure for centuries.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <span className="text-[#d44211] text-2xl font-display">02</span>
                <div>
                  <h4 className="text-lg font-bold mb-2">Lost-Wax Bronze Casting</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Sculptural table bases and hardware cast in solid bronze, finished with a signature dark patina.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <span className="text-[#d44211] text-2xl font-display">03</span>
                <div>
                  <h4 className="text-lg font-bold mb-2">Grain Selection</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Sourcing book-matched slabs of rare timbers that define the spatial geometry of the room.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative grid grid-cols-2 grid-rows-2 p-12 gap-8 bg-[#1a1a1a]">
            <div className="rounded-lg shadow-2xl bg-center bg-cover border border-white/5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="rounded-lg shadow-2xl bg-center bg-cover mt-12 border border-white/5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507473888900-52e1adad5452?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="rounded-lg shadow-2xl bg-center bg-cover mb-12 border border-white/5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1577140918692-788fa8a196b7?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="rounded-lg shadow-2xl bg-center bg-cover border border-white/5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000')" }}></div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROOM SCAPE (From Block 1) */}
      <section className="min-h-screen w-full relative flex items-center justify-center bg-[#0f0f0f] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Fully designed dining room" className="w-full h-full object-cover opacity-60" src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=2000"/>
        </div>
        <div className="relative z-10 w-full max-w-[1400px] h-full flex flex-col justify-between py-24 px-4 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-slate-100 tracking-tight text-4xl font-bold leading-tight lg:text-5xl drop-shadow-lg font-display">
              Interactive Room Scape
            </h2>
            <p className="text-slate-300 text-xl font-light mt-4 drop-shadow-md">Explore the curated pieces within this environment.</p>
          </div>
          <div className="relative flex-grow w-full h-[60vh]">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group">
              <div className="size-8 rounded-full bg-[#d44211]/80 border-2 border-white flex items-center justify-center cursor-pointer animate-pulse group-hover:animate-none group-hover:bg-[#d44211] transition-colors">
                <span className="material-symbols-outlined text-white text-sm">add</span>
              </div>
              <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 w-64 bg-[#0f0f0f]/95 backdrop-blur border border-[#d44211]/30 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <h4 className="text-slate-100 font-bold mb-1 font-display">Obsidian Oak Table</h4>
                <p className="text-slate-400 text-sm font-light mb-3">Hand-carved solid oak with bronze inlay.</p>
                <span className="text-[#d44211] text-sm font-bold uppercase tracking-wider border-b border-[#d44211] pb-1">View Details</span>
              </div>
            </div>
            <div className="absolute top-[60%] left-[30%] flex items-center justify-center group">
              <div className="size-8 rounded-full bg-[#d44211]/80 border-2 border-white flex items-center justify-center cursor-pointer animate-pulse group-hover:animate-none group-hover:bg-[#d44211] transition-colors">
                <span className="material-symbols-outlined text-white text-sm">add</span>
              </div>
              <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 w-64 bg-[#0f0f0f]/95 backdrop-blur border border-[#d44211]/30 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <h4 className="text-slate-100 font-bold mb-1 font-display">Atelier Dining Chair</h4>
                <p className="text-slate-400 text-sm font-light mb-3">Upholstered in Italian leather with bronze framing.</p>
                <span className="text-[#d44211] text-sm font-bold uppercase tracking-wider border-b border-[#d44211] pb-1">View Details</span>
              </div>
            </div>
            <div className="absolute top-[20%] left-[45%] flex items-center justify-center group">
              <div className="size-8 rounded-full bg-[#d44211]/80 border-2 border-white flex items-center justify-center cursor-pointer animate-pulse group-hover:animate-none group-hover:bg-[#d44211] transition-colors">
                <span className="material-symbols-outlined text-white text-sm">add</span>
              </div>
              <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 w-64 bg-[#0f0f0f]/95 backdrop-blur border border-[#d44211]/30 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <h4 className="text-slate-100 font-bold mb-1 font-display">Lumière Chandelier</h4>
                <p className="text-slate-400 text-sm font-light mb-3">Custom blown glass and cast bronze structure.</p>
                <span className="text-[#d44211] text-sm font-bold uppercase tracking-wider border-b border-[#d44211] pb-1">View Details</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACOUSTIC & SPATIAL FLOW (From Block 2) */}
      <section className="section-100vh bg-[#0f0f0f] px-16 py-24 flex flex-col justify-center items-center">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 space-y-12">
            <div className="space-y-4">
              <h2 className="text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase">Editorial Perspective</h2>
              <h3 className="text-5xl font-bold leading-tight font-display">Acoustic &amp; <br/>Spatial Flow</h3>
            </div>
            <div className="prose prose-invert prose-lg text-slate-400 font-light leading-relaxed">
              <p>Our furniture serves as the gravitational anchor for expansive architectural spaces. By understanding the harmonics of a room, we position each piece to optimize both conversational intimacy and grand perspective.</p>
              <p>Through architectural sketches and volume studies, we ensure the table doesn't just fill space, but commands it.</p>
            </div>
            <div className="flex gap-8 border-t border-[#d44211]/20 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#d44211]">0.4s</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Reverb Goal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#d44211]">12m</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Vista Axis</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#d44211]">24+</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">Guest Capacity</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 relative h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 border-[0.5px] border-[#d44211]/20 pointer-events-none"></div>
            <div className="absolute top-1/2 left-0 w-full h-px bg-[#d44211]/10"></div>
            <div className="absolute top-0 left-1/2 w-px h-full bg-[#d44211]/10"></div>
            <div className="relative w-4/5 h-4/5 bg-[#1a1a1a] z-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-[#d44211]/30 p-2 overflow-hidden">
              <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000')" }}></div>
            </div>
            <div className="absolute bottom-10 right-0 w-64 h-48 bg-[#0f0f0f] z-20 shadow-2xl border border-[#d44211]/20 p-1">
              <div className="w-full h-full bg-cover bg-center grayscale contrast-125 opacity-70" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY & GLOBAL PROJECTS (From Block 2) */}
      <section className="section-100vh bg-[#0f0f0f] border-t border-[#d44211]/10 grid grid-cols-1 md:grid-cols-2 gap-0 p-0">
        <div className="bg-[#1a1a1a] p-12 md:p-24 flex flex-col justify-center min-h-screen">
          <h2 className="text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase mb-6">Inquiry</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-10 leading-tight font-display">Begin Your <br/>Design Journey</h3>
          <form className="space-y-6 max-w-md">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">First Name</label>
                <input className="w-full bg-transparent border-0 border-b border-[#d44211]/30 focus:border-[#d44211] focus:ring-0 text-slate-200 py-2 placeholder:text-slate-700" placeholder="Julian" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Last Name</label>
                <input className="w-full bg-transparent border-0 border-b border-[#d44211]/30 focus:border-[#d44211] focus:ring-0 text-slate-200 py-2 placeholder:text-slate-700" placeholder="Bellevue" type="text"/>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Email Address</label>
              <input className="w-full bg-transparent border-0 border-b border-[#d44211]/30 focus:border-[#d44211] focus:ring-0 text-slate-200 py-2 placeholder:text-slate-700" placeholder="atelier@luxury.com" type="email"/>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Project Scale</label>
              <select className="w-full bg-transparent border-0 border-b border-[#d44211]/30 focus:border-[#d44211] focus:ring-0 text-slate-200 py-2">
                <option className="bg-[#0f0f0f]">Private Residential</option>
                <option className="bg-[#0f0f0f]">Hospitality & Estate</option>
                <option className="bg-[#0f0f0f]">Corporate Archive</option>
              </select>
            </div>
            <button className="mt-8 w-full md:w-auto bg-[#d44211] text-white px-12 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#d44211]/80 hover:scale-105 transition-all duration-300 shadow-lg shadow-[#d44211]/20">
              Request Consultation
            </button>
          </form>
        </div>
        <div className="relative bg-[#0f0f0f] flex flex-col justify-center items-center overflow-hidden p-12 min-h-screen">
          <h4 className="absolute top-12 left-12 text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase">Global Projects</h4>
          <div className="relative w-full aspect-square max-w-lg opacity-40">
            <svg className="text-slate-700" fill="none" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
              <path d="M150 200 Q 200 150, 250 180 T 350 220 T 450 180 T 600 250 T 800 200" stroke="currentColor" strokeDasharray="4 4" strokeWidth="0.5"></path>
              <circle className="animate-pulse" cx="210" cy="180" fill="#d44211" r="4"></circle>
              <circle className="animate-pulse" cx="480" cy="220" fill="#d44211" r="4"></circle>
              <circle className="animate-pulse" cx="720" cy="150" fill="#d44211" r="4"></circle>
              <circle className="animate-pulse" cx="350" cy="400" fill="#d44211" r="4"></circle>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-12 w-full max-w-lg mt-8">
            <div>
              <h5 className="text-slate-100 font-bold text-sm mb-2 font-display">London Atelier</h5>
              <p className="text-slate-500 text-xs font-light leading-relaxed uppercase tracking-tighter">Mayfair W1K, United Kingdom<br/>Consultation by Invitation</p>
            </div>
            <div>
              <h5 className="text-slate-100 font-bold text-sm mb-2 font-display">New York Lounge</h5>
              <p className="text-slate-500 text-xs font-light leading-relaxed uppercase tracking-tighter">TriBeCa, Hudson St<br/>Project Management Center</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dining;
