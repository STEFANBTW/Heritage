import React from 'react';

const Wellness = () => {
  return (
    <div className="bg-[#0f172a] font-['Manrope'] text-[#e2e8f0] min-h-[500vh]">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <main className="flex flex-col flex-1">
          <section className="h-screen w-full relative flex items-center justify-center overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
              data-alt="Minimalist home spa with teak tub facing garden" 
              style={{backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.8) 100%), url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000')"}}
            ></div>
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
              <h1 className="text-[#f8fafc] text-5xl md:text-7xl font-black leading-tight tracking-[-0.033em] mb-6 drop-shadow-xl">
                The Wellness Suite
              </h1>
              <p className="text-[#cbd5e1] text-lg md:text-xl font-normal leading-relaxed mb-10 max-w-2xl drop-shadow-lg">
                A sanctuary of restorative materials and clarity of space. Discover a midnight spa experience where every element is designed to foster deep relaxation and privacy.
              </p>
              <button className="flex items-center justify-center rounded-full h-14 px-8 bg-[#d4a373] text-[#0f172a] text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#d4a373]/90 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,163,115,0.3)]">
                Explore the Suite
              </button>
            </div>
          </section>
          <section className="py-24 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto w-full">
            <div className="mb-16 md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em] mb-4 text-[#f8fafc]">Restorative Materials</h2>
              <p className="text-[#cbd5e1] text-lg">Curated elements that breathe and age gracefully alongside you, glowing in low-key warmth.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-4 group">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 relative" 
                  data-alt="Waterproof teak bench close up"
                >
                  <div className="absolute inset-0 bg-[#0f172a]/20 transition-opacity duration-500 group-hover:bg-transparent z-10"></div>
                  <div 
                    className="absolute inset-0 bg-center bg-no-repeat bg-cover filter sepia-[0.2] brightness-90 contrast-125" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&q=80&w=1000')"}}
                  ></div>
                </div>
                <div>
                  <p className="text-xl font-medium leading-normal mb-1 text-[#e2e8f0]">Waterproof Teak</p>
                  <p className="text-[#cbd5e1] text-base font-normal leading-relaxed">Durable and warm to the touch, naturally resistant to moisture.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 group">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 relative" 
                  data-alt="Natural stone surface texture"
                >
                  <div className="absolute inset-0 bg-[#0f172a]/20 transition-opacity duration-500 group-hover:bg-transparent z-10"></div>
                  <div 
                    className="absolute inset-0 bg-center bg-no-repeat bg-cover filter sepia-[0.1] brightness-75 contrast-125" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1519974719765-e6559e63b0b0?auto=format&fit=crop&q=80&w=1000')"}}
                  ></div>
                </div>
                <div>
                  <p className="text-xl font-medium leading-normal mb-1 text-[#e2e8f0]">Natural Stone</p>
                  <p className="text-[#cbd5e1] text-base font-normal leading-relaxed">Textured surfaces that age beautifully and ground the space.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 group">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2 relative" 
                  data-alt="Folded linen storage in spa"
                >
                  <div className="absolute inset-0 bg-[#0f172a]/20 transition-opacity duration-500 group-hover:bg-transparent z-10"></div>
                  <div 
                    className="absolute inset-0 bg-center bg-no-repeat bg-cover filter sepia-[0.15] brightness-90 contrast-110" 
                    style={{backgroundImage: "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000')"}}
                  ></div>
                </div>
                <div>
                  <p className="text-xl font-medium leading-normal mb-1 text-[#e2e8f0]">Linen Storage</p>
                  <p className="text-[#cbd5e1] text-base font-normal leading-relaxed">Breathable and elegant organization for your daily rituals.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Wellness;
