import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { products } from '../data/products';

const Home = () => {
  const [activeSpace, setActiveSpace] = useState(0);

  // Get two featured products for the artifacts section
  const featuredArtifacts = products.slice(0, 2);

  const spaces = [
    { name: 'The Living', path: '/living', desc: 'Curating Conversation', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Dining', path: '/dining', desc: 'Architectural Gastronomy', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Sanctuary', path: '/sanctuary', desc: 'Restorative Quarters', image: 'https://images.unsplash.com/photo-1616594039964-40891a90b397?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Outdoor', path: '/outdoor', desc: 'En Plein Air', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2071' },
    { name: 'The Study', path: '/study', desc: 'Executive Focus', image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Cellar', path: '/cellar', desc: 'Subterranean Vault', image: 'https://images.unsplash.com/photo-1597547052628-40c1a1683802?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Wellness', path: '/wellness', desc: 'Restorative Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Entryway', path: '/entryway', desc: 'Grand Foyer', image: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=1000' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex min-h-screen w-full flex-col bg-[#0a0a0a] text-slate-100 font-sans selection:bg-[#d44211]/30 selection:text-white overflow-x-hidden antialiased"
    >
      {/* Act I: The Vision (Hero) */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="h-full w-full bg-cover bg-center object-cover" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000')" }}
          ></motion.div>
        </div>
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mb-6 font-sans text-xs font-light tracking-[0.4em] text-white/80 uppercase"
          >
            Est. 1924
          </motion.p>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="max-w-5xl font-serif text-6xl font-normal leading-tight tracking-tight text-white md:text-8xl lg:text-9xl"
          >
            Architectural <br /><span className="italic text-[#EBE6DA]">Living.</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
          </motion.div>
        </div>
      </section>

      {/* Act II: The Estate (Routing Hub) */}
      <section className="relative h-screen w-full bg-[#0f0f0f] flex flex-col lg:flex-row border-t border-white/5 overflow-hidden -mt-24 z-10">
        {/* Left Side: Navigation List */}
        <div className="w-full lg:w-5/12 flex flex-col justify-center px-12 z-20 bg-[#0f0f0f]/90 backdrop-blur-md lg:bg-[#0f0f0f]/80 lg:backdrop-blur-sm border-r border-white/5 shadow-[20px_0_40px_rgba(0,0,0,0.5)] h-full">
          <div className="max-w-md mx-auto w-full flex flex-col h-full justify-center py-12">
            <span className="text-[#D4AF37] font-sans tracking-[0.3em] uppercase text-[10px] mb-6 block">The Estate</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">Curated Spaces</h2>
            
            <div className="flex flex-col gap-4 flex-1 justify-center">
              {spaces.map((space, index) => (
                <div 
                  key={space.path}
                  className="group relative flex items-center cursor-pointer"
                  onMouseEnter={() => setActiveSpace(index)}
                >
                  <Link to={space.path} className="flex flex-col w-full">
                    <div className="flex items-center justify-between w-full">
                      <span className={`font-serif text-2xl md:text-3xl transition-all duration-500 ${activeSpace === index ? 'text-white italic translate-x-4' : 'text-[#54524F] group-hover:text-white'}`}>
                        {space.name}
                      </span>
                      <span className={`material-symbols-outlined transition-all duration-500 ${activeSpace === index ? 'text-[#D4AF37] opacity-100 translate-x-0' : 'text-[#54524F] opacity-0 -translate-x-4 group-hover:opacity-50'}`}>
                        arrow_forward
                      </span>
                    </div>
                    <span className={`font-sans text-[10px] tracking-[0.2em] uppercase mt-1 transition-all duration-500 ${activeSpace === index ? 'text-[#D4AF37] translate-x-4 opacity-100' : 'text-[#54524F] opacity-0'}`}>
                      {space.desc}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Dynamic Image Reveal */}
        <div className="w-full lg:w-7/12 h-full relative overflow-hidden lg:-ml-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpace}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${spaces[activeSpace].image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-transparent to-transparent lg:w-1/3"></div>
              <div className="absolute inset-0 bg-black/20"></div>
            </motion.div>
          </AnimatePresence>
          
          {/* Explore Button Overlay */}
          <div className="absolute bottom-12 right-12 z-30">
            <Link 
              to={spaces[activeSpace].path}
              className="group flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all duration-500"
            >
              <span className="font-sans text-xs font-bold tracking-widest uppercase">Explore Space</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Act III: The Artifacts (Collection Highlights) */}
      <section className="w-full bg-[#0a0a0a] py-32 px-6 md:px-12 border-t border-white/5 relative z-20 -mt-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 relative z-30">
            <div className="max-w-2xl bg-[#0a0a0a] p-8 -ml-8 border border-white/5 shadow-2xl">
              <span className="text-[#d44211] font-sans tracking-[0.3em] uppercase text-xs mb-6 block">The Collection</span>
              <h3 className="font-serif text-4xl md:text-6xl text-white mb-6">Masterpiece Artifacts</h3>
              <p className="font-sans text-slate-400 font-light leading-relaxed text-lg">
                While we design entire architectural environments, our foundation remains in the meticulous crafting of individual, standalone masterpieces.
              </p>
            </div>
            <Link to="/shop" className="group flex items-center gap-3 text-xs font-sans tracking-[0.2em] uppercase text-white hover:text-[#d44211] transition-colors pb-2">
              <span>View Full Gallery</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative -mt-16">
            {featuredArtifacts.map((artifact, index) => (
              <Link 
                key={artifact.id} 
                to={`/product/${artifact.slug}`}
                className={`group cursor-pointer ${index === 1 ? 'md:mt-32 md:-ml-12 relative z-10' : 'relative z-0'}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-6 border border-white/5">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
                    style={{ backgroundImage: `url('${artifact.images[0]}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-[#d44211] mb-2 block">{artifact.category}</span>
                    <h4 className="font-serif text-3xl text-white mb-2">{artifact.name}</h4>
                    <p className="text-slate-400 text-sm font-light">{artifact.materials}</p>
                  </div>
                  <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Act IV: The Master (Commission / CTA) */}
      <section className="relative w-full bg-[#0f0f0f] py-40 px-6 flex flex-col items-center justify-center border-t border-white/5 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#d44211]/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-3xl text-center z-10 relative">
          <span className="material-symbols-outlined text-5xl text-[#d44211] mb-8 opacity-80">architecture</span>
          <h2 className="font-serif text-5xl md:text-7xl text-white mb-8">Bespoke Commissions.</h2>
          <p className="font-sans text-slate-400 mb-12 font-light text-xl leading-relaxed">
            Engage our master artisans and architectural designers to create custom, site-specific installations for your private estate.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/bespoke" className="group relative overflow-hidden bg-white text-black px-10 py-5 flex items-center gap-3 w-full sm:w-auto justify-center">
              <span className="relative z-10 font-sans text-xs font-bold tracking-[0.2em] uppercase">Start a Dialogue</span>
              <span className="relative z-10 material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
              <div className="absolute inset-0 bg-[#d44211] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
            </Link>
            <Link to="/archive" className="group flex items-center gap-3 text-white border border-white/20 px-10 py-5 w-full sm:w-auto justify-center hover:border-white transition-colors">
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase">View Past Work</span>
            </Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default Home;
