import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const { getUserOrders } = useOrder();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const orders = getUserOrders(user.id);

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-32 pb-24 px-6 md:px-12 font-sans text-slate-300">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <span className="text-[#d44211] text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">My Account</span>
            <h1 className="text-4xl md:text-5xl font-serif text-white italic">Welcome, {user.name.split(' ')[0]}</h1>
          </div>
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className="border border-white/10 px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Sidebar / Stats */}
          <div className="space-y-6">
            <div className="bg-[#141615] p-8 border border-white/5">
              <h3 className="text-lg font-serif text-white mb-6">Account Overview</h3>
              <div className="space-y-4 text-sm font-light">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">Email</span>
                  <span className="text-white">{user.email}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">Member Since</span>
                  <span className="text-white">2024</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">Total Orders</span>
                  <span className="text-white">{orders.length}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-[#d44211]/10 p-8 border border-[#d44211]/20">
              <h3 className="text-lg font-serif text-[#d44211] mb-2">Concierge Service</h3>
              <p className="text-xs text-slate-400 mb-4">Need assistance with your order or a bespoke commission?</p>
              <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-white border-b border-[#d44211] pb-1 hover:text-[#d44211] transition-colors">
                Contact Support
              </button>
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-serif text-white">Order History</h2>
            
            {orders.length === 0 ? (
              <div className="bg-[#141615] p-12 border border-white/5 text-center">
                <span className="material-symbols-outlined text-4xl text-slate-600 mb-4">history</span>
                <p className="text-slate-400 mb-6">You haven't placed any orders yet.</p>
                <Link to="/shop" className="text-[#d44211] text-[10px] font-bold uppercase tracking-[0.2em] hover:underline">
                  Browse Collection
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <motion.div 
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#141615] border border-white/5 overflow-hidden group"
                  >
                    <div className="p-6 border-b border-white/5 flex flex-wrap justify-between items-center gap-4 bg-white/[0.02]">
                      <div className="flex gap-8 text-xs">
                        <div>
                          <span className="block text-slate-500 uppercase tracking-wider mb-1">Order Placed</span>
                          <span className="text-white">{new Date(order.date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="block text-slate-500 uppercase tracking-wider mb-1">Total</span>
                          <span className="text-white">${order.total.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="block text-slate-500 uppercase tracking-wider mb-1">Order #</span>
                          <span className="text-white">{order.id}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full ${
                          order.status === 'Delivered' ? 'bg-green-500' : 
                          order.status === 'Shipped' ? 'bg-blue-500' : 
                          order.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'
                        }`}></span>
                        <span className="text-xs font-bold uppercase tracking-wider text-white">{order.status}</span>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center">
                          <div className="w-16 h-16 bg-[#1a1a1a] shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-serif">{item.name}</h4>
                            <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                          </div>
                          <Link to={`/product/${item.slug}`} className="text-[10px] uppercase tracking-widest text-[#d44211] hover:underline">
                            View Item
                          </Link>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
