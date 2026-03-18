import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const [isAdded, setIsAdded] = useState(false);

  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    if (!product) {
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-serif italic mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-[#d44211] underline uppercase tracking-widest text-xs">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const toggleWishlist = () => {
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
    <div className="bg-[#0f0f0f] text-slate-300 antialiased overflow-x-hidden selection:bg-[#d44211]/30 selection:text-white font-sans">
      {/* Breadcrumbs */}
      <div className="pt-32 px-6 md:px-12 max-w-[1440px] mx-auto mb-8">
        <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-slate-100">{product.name}</span>
        </div>
      </div>

      <main className="relative min-h-screen pb-32">
        <div className="layout-container max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            {/* Left: Product Images */}
            <div className="lg:w-[60%] w-full">
              <div className="w-full aspect-[4/5] bg-[#1a1a1a] relative group overflow-hidden border border-white/5">
                <img 
                  src={product.images[activeImage]}
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                />
                <button 
                  onClick={toggleWishlist}
                  className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white hover:text-[#d44211] transition-all group/heart"
                >
                  <span className={`material-symbols-outlined text-lg transition-colors ${isInWishlist(product.id) ? 'text-[#d44211] fill-current' : 'text-white group-hover/heart:text-[#d44211]'}`}>
                    favorite
                  </span>
                </button>
              </div>
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="mt-4 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {product.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-24 h-24 shrink-0 border transition-all ${activeImage === idx ? 'border-[#d44211] opacity-100' : 'border-transparent opacity-40 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info */}
            <div className="lg:w-[40%] w-full flex flex-col sticky top-32 self-start">
              <div className="mb-8 border-b border-white/10 pb-8">
                <div className="flex justify-between items-start mb-4">
                  <h1 className="text-slate-100 font-serif text-4xl md:text-5xl lg:text-6xl italic leading-tight">
                    {product.name}
                  </h1>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#d44211] text-xs font-bold tracking-[0.2em] uppercase">{product.category}</span>
                  <span className="text-slate-100 text-xl font-light">{product.price}</span>
                </div>
              </div>

              <div className="mb-10 space-y-6">
                <p className="text-slate-300 text-xl leading-relaxed font-light italic">
                  {product.description}
                </p>
                <p className="text-slate-400 text-lg leading-relaxed font-light">
                  {product.details}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    addToCart(product);
                    setIsAdded(true);
                    setTimeout(() => setIsAdded(false), 2000);
                  }}
                  className={`w-full h-16 ${isAdded ? 'bg-green-700' : 'bg-[#d44211]'} text-white hover:opacity-90 transition-all duration-300 text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-3`}
                >
                  <span>{isAdded ? 'Added to Bag' : 'Add to Bag'}</span>
                  <span className="material-symbols-outlined text-sm">{isAdded ? 'check' : 'shopping_bag'}</span>
                </button>
                <p className="text-center italic text-slate-500 text-sm">
                  Handcrafted to order. Lead times vary by region.
                </p>
              </div>

              {/* Specs Accordion */}
              <div className="mt-12 border-t border-white/10">
                <details className="group py-6 border-b border-white/10 cursor-pointer">
                  <summary className="flex justify-between items-center list-none outline-none">
                    <span className="text-[10px] font-bold tracking-widest text-slate-100 uppercase">Dimensions</span>
                    <span className="material-symbols-outlined text-slate-500 group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-6 text-slate-400 text-sm space-y-2">
                    <p className="flex justify-between"><span>Height</span> <span>{product.dimensions.height}</span></p>
                    <p className="flex justify-between"><span>Width</span> <span>{product.dimensions.width}</span></p>
                    <p className="flex justify-between"><span>Depth</span> <span>{product.dimensions.depth}</span></p>
                    {product.dimensions.seatHeight && (
                      <p className="flex justify-between"><span>Seat Height</span> <span>{product.dimensions.seatHeight}</span></p>
                    )}
                  </div>
                </details>
                <details className="group py-6 border-b border-white/10 cursor-pointer">
                  <summary className="flex justify-between items-center list-none outline-none">
                    <span className="text-[10px] font-bold tracking-widest text-slate-100 uppercase">Materials & Origin</span>
                    <span className="material-symbols-outlined text-slate-500 group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-6 text-slate-400 text-sm leading-relaxed">
                    <p>{product.materials}</p>
                    <p className="mt-4 italic">Sourced and assembled in our European ateliers.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="layout-container max-w-[1440px] mx-auto px-6 md:px-12 mt-32">
          <div className="flex justify-between items-end mb-12 border-b border-white/5 pb-4">
            <h3 className="text-3xl font-serif italic text-slate-100">Complementary Pieces</h3>
            <Link to="/shop" className="text-[#d44211] text-[10px] font-bold tracking-widest uppercase hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {products.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="group block">
                <div className="aspect-square bg-[#1a1a1a] mb-4 overflow-hidden relative border border-white/5">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-100" />
                </div>
                <h5 className="font-serif text-lg text-slate-100 italic group-hover:text-[#d44211] transition-colors">{p.name}</h5>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mt-1 block">{p.price}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
