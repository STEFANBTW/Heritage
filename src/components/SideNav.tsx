import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingBag, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface SideNavProps {
  isCollapsed?: boolean;
  setIsCollapsed?: (collapsed: boolean) => void;
}

const SideNav = ({ isCollapsed = false, setIsCollapsed }: SideNavProps) => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { user } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', label: 'Atelier' },
    { name: 'Shop', path: '/shop', label: 'Gallery' },
    { name: 'Archive', path: '/archive', label: 'History' },
    { name: 'Bespoke', path: '/bespoke', label: 'Commission' },
  ];

  const curatedItems = [
    { name: 'The Dining', path: '/dining', label: 'Gastronomy', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Living', path: '/living', label: 'Parlor', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Outdoor', path: '/outdoor', label: 'Landscape', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2071' },
    { name: 'The Cellar', path: '/cellar', label: 'Cellar', image: 'https://images.unsplash.com/photo-1597547052628-40c1a1683802?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Sanctuary', path: '/sanctuary', label: 'Master Suite', image: 'https://images.unsplash.com/photo-1616594039964-40891a90b397?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Study', path: '/study', label: 'Executive', image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Wellness', path: '/wellness', label: 'Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000' },
    { name: 'The Entryway', path: '/entryway', label: 'Foyer', image: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=1000' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isEstateActive = curatedItems.some(item => location.pathname === item.path);

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#141615] border-b border-white/10">
        <Link to="/" className="font-serif font-bold tracking-[0.2em] uppercase text-lg text-white">Heritage</Link>
        <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-white">
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#141615] pt-24 px-6 md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-8">
              {navItems.map((item) => (
                <Link 
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-3xl font-serif text-white hover:text-[#d44211] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-4" />
              <Link to="/cart" onClick={() => setIsMobileOpen(false)} className="text-xl font-serif text-white flex items-center gap-4">
                Cart ({itemCount})
              </Link>
              <Link to={user ? "/dashboard" : "/login"} onClick={() => setIsMobileOpen(false)} className="text-xl font-serif text-white flex items-center gap-4">
                {user ? "My Account" : "Sign In"}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Navigation Container */}
      <div 
        className="hidden md:block fixed left-0 top-0 bottom-0 z-50"
        onMouseLeave={() => setIsMegaMenuOpen(false)}
      >
        {/* Desktop Sidebar */}
        <motion.aside 
          initial={{ width: 256 }}
          animate={{ width: isCollapsed ? 65 : 256 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`flex h-full flex-col justify-between border-r border-[#333333] bg-[#141615] text-[#EBE6DA] py-12 relative z-50 overflow-hidden ${isCollapsed ? 'px-0' : 'px-8'}`}
        >
          {/* Logo Area */}
          <div 
            className={`flex flex-col gap-4 ${isCollapsed ? 'items-center' : 'items-start'}`}
            onMouseEnter={() => setIsMegaMenuOpen(false)}
          >
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border border-[#333333] rounded-full flex items-center justify-center group-hover:border-[#d44211] transition-colors shrink-0">
                <span className="material-symbols-outlined text-[#d44211] text-xl">chair</span>
              </div>
              {!isCollapsed && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col whitespace-nowrap"
                >
                  <span className="font-serif font-bold tracking-[0.2em] uppercase text-lg leading-none">Heritage</span>
                  <span className="text-[0.6rem] font-sans tracking-[0.3em] text-[#A8A6A1] uppercase mt-1">Est. 1924</span>
                </motion.div>
              )}
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-8 flex-1 justify-center">
            <div className={`flex flex-col gap-6 ${isCollapsed ? 'items-center w-full' : 'items-start'}`}>
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onMouseEnter={() => setIsMegaMenuOpen(false)}
                    className={`group relative flex items-center ${isCollapsed ? 'justify-center w-full' : 'justify-start'}`}
                  >
                    {active && !isCollapsed && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -left-8 w-1 h-full bg-[#d44211]"
                      />
                    )}
                    <div className={`flex flex-col ${isCollapsed ? 'items-center w-full' : 'items-start'} ${isCollapsed && active ? 'py-4 border-y border-[#d44211]' : ''}`}>
                      {!isCollapsed && (
                        <span className={`font-sans text-[0.65rem] tracking-[0.2em] uppercase mb-1 transition-colors ${active ? 'text-[#A8A6A1]' : 'text-[#54524F] group-hover:text-[#A8A6A1]'}`}>
                          {item.label}
                        </span>
                      )}
                      <span className={`font-serif text-xl transition-all ${active ? (isCollapsed ? 'text-[#d44211] italic' : 'text-[#EBE6DA] italic translate-x-2') : 'text-[#A8A6A1] group-hover:text-[#EBE6DA] group-hover:translate-x-2'} ${isCollapsed ? 'text-center' : ''}`}>
                        {isCollapsed ? item.name.charAt(0) : item.name}
                      </span>
                    </div>
                  </Link>
                );
              })}

              {/* The Estate Mega Menu Trigger */}
              <div 
                className={`group relative flex items-center cursor-pointer mt-4 pt-6 ${isCollapsed ? 'border-t-0 justify-center w-full' : 'border-t border-[#333333] justify-start'}`}
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                {isEstateActive && !isActive('/') && !isCollapsed && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -left-8 w-1 h-full bg-[#d44211]"
                  />
                )}
                <div className={`flex flex-col ${isCollapsed ? 'items-center w-full' : 'items-start'} ${isCollapsed && isEstateActive ? 'py-4 border-y border-[#d44211]' : ''}`}>
                  {!isCollapsed && (
                    <span className={`font-sans text-[0.65rem] tracking-[0.2em] uppercase mb-1 transition-colors ${isEstateActive ? 'text-[#A8A6A1]' : 'text-[#54524F] group-hover:text-[#A8A6A1]'}`}>
                      Curated Spaces
                    </span>
                  )}
                  <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between w-full'}`}>
                    <span className={`font-serif text-xl transition-all ${isEstateActive ? (isCollapsed ? 'text-[#d44211] italic' : 'text-[#EBE6DA] italic translate-x-2') : 'text-[#A8A6A1] group-hover:text-[#EBE6DA] group-hover:translate-x-2'} ${isCollapsed ? 'text-center' : ''}`}>
                      {isCollapsed ? 'TE' : 'The Estate'}
                    </span>
                    {!isCollapsed && (
                      <span className="material-symbols-outlined text-[#54524F] group-hover:text-[#EBE6DA] transition-colors text-sm">
                        chevron_right
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Footer / Utility */}
          <div 
            className={`flex flex-col gap-8 items-center ${isCollapsed ? 'w-full' : ''}`}
            onMouseEnter={() => setIsMegaMenuOpen(false)}
          >
            <div className={`flex ${isCollapsed ? 'flex-col' : 'flex-row'} gap-4 ${isCollapsed ? 'px-4' : ''}`}>
              <button className="w-10 h-10 border border-[#333333] flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all">
                <Search size={16} />
              </button>
              <Link to="/cart" className="w-10 h-10 border border-[#333333] flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all relative">
                <ShoppingBag size={16} />
                {itemCount > 0 && (
                  <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#d44211] rounded-full"></span>
                )}
              </Link>
              <Link to={user ? "/dashboard" : "/login"} className="w-10 h-10 border border-[#333333] flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all">
                <User size={16} />
              </Link>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              {/* Toggle Button - Repositioned to bottom for better aesthetics */}
              <button 
                onClick={() => setIsCollapsed && setIsCollapsed(!isCollapsed)}
                className="w-8 h-8 bg-[#1a1a1a] border border-white/10 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#d44211] hover:border-[#d44211] transition-all shadow-lg"
                title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </button>

              {!isCollapsed && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[0.6rem] font-sans text-[#54524F] tracking-widest uppercase whitespace-nowrap"
                >
                  © 2024 Heritage
                </motion.div>
              )}
            </div>
          </div>
        </motion.aside>

        {/* Desktop Mega Menu Drawer */}
        <AnimatePresence>
          {isMegaMenuOpen && (
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: 'tween', duration: 0.5, ease: 'easeInOut' }}
              className={`absolute top-0 bottom-0 w-[800px] max-w-[calc(100vw-16rem)] bg-[#0a0a0a] z-40 border-r border-[#333333] shadow-2xl overflow-y-auto ${isCollapsed ? 'left-[65px]' : 'left-64'}`}
            >
              <div className="p-12 w-full flex flex-col">
                <div className="mb-10">
                  <span className="text-[#d44211] text-xs font-bold tracking-[0.3em] uppercase mb-2 block">Architectural Environments</span>
                  <h2 className="text-4xl font-serif text-[#EBE6DA]">Explore The Estate</h2>
                </div>
                <div className="grid grid-cols-2 gap-6 flex-1 pb-12">
                  {curatedItems.map((item, index) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMegaMenuOpen(false)}
                      className="group relative overflow-hidden rounded-sm aspect-[4/3] flex items-end p-6 border border-white/5"
                    >
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-[#d44211] text-[10px] tracking-[0.2em] uppercase mb-1 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                          {item.label}
                        </span>
                        <h3 className="text-xl font-serif text-white">{item.name}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default SideNav;
