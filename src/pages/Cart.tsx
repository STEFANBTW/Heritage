import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] pt-32 px-6 flex flex-col items-center justify-center text-center">
        <span className="material-symbols-outlined text-6xl text-slate-700 mb-6">shopping_bag</span>
        <h2 className="text-3xl font-serif text-white mb-4">Your collection is empty</h2>
        <p className="text-slate-500 mb-8">Discover our curated artifacts to begin.</p>
        <Link to="/shop" className="bg-[#d44211] text-white px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#d44211]/90 transition-colors">
          Explore Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-32 pb-24 px-6 md:px-12 font-sans text-slate-300">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-12 italic">Your Selection</h1>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-8">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-6 border-b border-white/5 pb-8"
              >
                <div className="w-24 h-32 bg-[#1a1a1a] shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-serif text-white">{item.name}</h3>
                      <span className="text-sm font-light text-slate-400">{item.price}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-[#d44211]">Ready to ship</p>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-4 border border-white/10 px-3 py-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-slate-500 hover:text-white transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-slate-500 hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[10px] uppercase tracking-widest text-slate-500 hover:text-red-400 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="bg-[#141615] p-8 border border-white/5 sticky top-32">
              <h3 className="text-lg font-serif text-white mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8 text-sm font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between text-white font-medium text-base">
                  <span>Total</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-[#d44211] text-white py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#d44211]/90 transition-colors flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              
              <p className="text-center text-[10px] text-slate-600 mt-4">
                Secure checkout powered by Heritage
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
