import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#141615] text-[#A8A6A1] border-t border-[#333333] py-16 md:py-24 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="w-8 h-8 border border-[#333333] rounded-full flex items-center justify-center group-hover:border-[#d44211] transition-colors">
                <span className="material-symbols-outlined text-[#d44211] text-lg">chair</span>
              </div>
              <span className="font-serif font-bold tracking-[0.2em] uppercase text-lg text-[#EBE6DA]">Heritage</span>
            </Link>
            <p className="text-sm font-light leading-relaxed max-w-xs">
              Crafting artifacts for the living space since 1924. We reconcile the structural rigor of architecture with the inviting warmth of artisanal craftsmanship.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="w-10 h-10 border border-[#333333] rounded-full flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all" aria-label="Instagram">
                <span className="font-bold text-xs">IG</span>
              </a>
              <a href="#" className="w-10 h-10 border border-[#333333] rounded-full flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all" aria-label="Pinterest">
                <span className="font-bold text-xs">PT</span>
              </a>
              <a href="#" className="w-10 h-10 border border-[#333333] rounded-full flex items-center justify-center hover:bg-[#EBE6DA] hover:text-[#141615] transition-all" aria-label="LinkedIn">
                <span className="font-bold text-xs">LI</span>
              </a>
            </div>
          </div>

          {/* Collections Column */}
          <div>
            <h4 className="text-[#EBE6DA] font-bold uppercase tracking-widest text-xs mb-6">Curated Spaces</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li><Link to="/dining" className="hover:text-[#d44211] transition-colors">The Dining</Link></li>
              <li><Link to="/living" className="hover:text-[#d44211] transition-colors">The Living</Link></li>
              <li><Link to="/outdoor" className="hover:text-[#d44211] transition-colors">The Outdoor</Link></li>
              <li><Link to="/sanctuary" className="hover:text-[#d44211] transition-colors">The Sanctuary Master Suite</Link></li>
              <li><Link to="/study" className="hover:text-[#d44211] transition-colors">The Executive Study</Link></li>
              <li><Link to="/cellar" className="hover:text-[#d44211] transition-colors">The Connoisseur's Cellar</Link></li>
              <li><Link to="/wellness" className="hover:text-[#d44211] transition-colors">The Wellness Suite</Link></li>
              <li><Link to="/entryway" className="hover:text-[#d44211] transition-colors">The Grand Entryway</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-[#EBE6DA] font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li><Link to="/bespoke" className="hover:text-[#d44211] transition-colors">Bespoke Commissions</Link></li>
              <li><a href="#" className="hover:text-[#d44211] transition-colors">Interior Consultation</a></li>
              <li><a href="#" className="hover:text-[#d44211] transition-colors">Trade Program</a></li>
              <li><a href="#" className="hover:text-[#d44211] transition-colors">Restoration & Care</a></li>
              <li><Link to="/archive" className="hover:text-[#d44211] transition-colors">The Archive</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-[#EBE6DA] font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li>
                <span className="block text-[#54524F] text-xs uppercase tracking-wider mb-1">Headquarters</span>
                4821 Saint-Germain Blvd<br />
                Paris, France 75006
              </li>
              <li>
                <span className="block text-[#54524F] text-xs uppercase tracking-wider mb-1">Inquiries</span>
                <a href="mailto:atelier@heritage-luxury.com" className="hover:text-[#d44211] transition-colors">atelier@heritage-luxury.com</a>
              </li>
              <li>
                <span className="block text-[#54524F] text-xs uppercase tracking-wider mb-1">Concierge</span>
                <a href="tel:+33140294821" className="hover:text-[#d44211] transition-colors">+33 1 40 29 48 21</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#333333] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-[#54524F]">
          <p>© 2024 Heritage Luxury Furniture. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#EBE6DA] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#EBE6DA] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#EBE6DA] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
