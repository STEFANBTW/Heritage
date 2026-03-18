import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const Shop = () => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const toggleWishlist = (e: React.MouseEvent, product: any) => {
    e.preventDefault(); // Prevent navigation
    if (!user) {
      navigate('/login');
      return;
    }
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#0f0f0f] text-slate-300 font-sans antialiased selection:bg-[#d44211]/30 selection:text-white">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000" 
              alt="Hero image" 
              className="h-full w-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
            <span className="text-[#d44211] text-xs font-bold tracking-[0.4em] uppercase mb-6 block">The Gallery</span>
            <h1 className="text-6xl md:text-8xl font-serif italic font-normal text-slate-100 mb-8 leading-tight">
              Curated Artifacts
            </h1>
            <p className="text-slate-200 text-xl md:text-2xl max-w-3xl font-light leading-relaxed mx-auto">
              A definitive archive of sculptural form and architectural precision. 
              Available for acquisition.
            </p>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="sticky top-0 z-40 bg-[#0f0f0f]/95 backdrop-blur border-b border-white/5 mb-16">
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
            <div className="flex items-center gap-12">
              {['All', 'Seating', 'Tables', 'Lighting', 'Office'].map((cat) => (
                <button key={cat} className="text-[10px] font-bold tracking-widest uppercase text-slate-500 hover:text-white transition-colors">
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
              Showing {products.length} Masterpieces
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <div className="px-6 md:px-12 max-w-[1600px] mx-auto pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product) => (
              <Link 
                key={product.id} 
                to={`/product/${product.slug}`}
                className="group flex flex-col relative"
              >
                <div className="relative overflow-hidden bg-[#1a1a1a] aspect-[3/4] mb-6 border border-white/5">
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                    <span className="border border-white text-white px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
                      View Details
                    </span>
                  </div>
                  <button 
                    onClick={(e) => toggleWishlist(e, product)}
                    className="absolute top-4 right-4 z-20 w-8 h-8 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white hover:text-[#d44211] transition-all opacity-0 group-hover:opacity-100 duration-300"
                  >
                    <span className={`material-symbols-outlined text-sm transition-colors ${isInWishlist(product.id) ? 'text-[#d44211] fill-current' : 'text-white'}`}>
                      favorite
                    </span>
                  </button>
                  {product.featured && (
                    <div className="absolute top-4 left-4 bg-[#d44211] text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1">
                      Featured
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[#d44211] text-[10px] uppercase tracking-widest font-bold">
                      {product.category}
                    </span>
                    <span className="text-slate-100 text-sm font-light">
                      {product.price}
                    </span>
                  </div>
                  <h3 className="text-2xl text-slate-100 font-serif italic group-hover:text-[#d44211] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-light tracking-wide truncate">
                    {product.materials}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More / Discovery */}
          <div className="flex flex-col items-center justify-center gap-8 py-32 border-t border-white/5 mt-16">
            <p className="text-slate-500 text-sm font-light italic">End of current curation</p>
            <button className="border border-white/10 text-slate-100 hover:border-[#d44211] hover:text-[#d44211] transition-all duration-500 px-16 py-5 uppercase tracking-[0.3em] text-[10px] font-bold">
              Request Archive Access
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Shop;
