import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SideNav from './SideNav';
import Footer from './Footer';
import FloatingCart from './FloatingCart';
import RotatingChatTrigger from './RotatingChatTrigger';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('heritage_sidebar_collapsed');
    return saved ? JSON.parse(saved) : false;
  });
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem('heritage_sidebar_collapsed', JSON.stringify(isCollapsed));
  }, [isCollapsed]);

  return (
    <div className="flex min-h-screen bg-[#141615] text-[#EBE6DA]">
      {/* Sidebar */}
      <SideNav isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main Content Area */}
      <motion.main 
        initial={false}
        animate={{ marginLeft: isCollapsed ? 65 : 256 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 relative overflow-x-hidden pt-24 md:pt-0 flex flex-col hidden md:flex"
      >
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer />
        <FloatingCart />
      </motion.main>

      {/* Mobile Main Content (No margin animation needed) */}
      <main className="flex-1 relative overflow-x-hidden pt-24 flex flex-col md:hidden">
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer />
        <FloatingCart />
      </main>
      
      <RotatingChatTrigger />
    </div>
  );
};

export default Layout;
