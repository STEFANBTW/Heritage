import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Archive', path: '/archive' },
    { name: 'Bespoke', path: '/bespoke' },
  ];

  const isDarkTheme = location.pathname === '/archive';
  
  // Determine text color based on state
  // If menu is open OR scrolled, use dark text (on light bg)
  // Otherwise, if it's dark theme (Archive), use light text
  // Default is dark text
  const useDarkText = isOpen || scrolled || !isDarkTheme;
  
  const textColorClass = useDarkText ? 'text-[#1a1a1a]' : 'text-[#f5f2ed]';
  const borderColorClass = useDarkText ? 'bg-[#1a1a1a]' : 'bg-[#f5f2ed]';

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen 
            ? 'bg-[#f5f2ed]/95 backdrop-blur-md border-b border-[#1a1a1a]/5 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="z-50 relative group">
            <span className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-300 ${textColorClass}`}>
              HERITAGE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative group overflow-hidden py-2"
              >
                <span className={`font-sans text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${textColorClass} ${location.pathname === link.path ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
                  {link.name}
                </span>
                <span className={`absolute bottom-0 left-0 w-full h-[1px] transform transition-transform duration-300 origin-left ${borderColorClass} ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden z-50 p-2 transition-colors duration-300 ${textColorClass}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#f5f2ed] flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`font-serif text-4xl text-[#1a1a1a] ${location.pathname === link.path ? 'italic' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
