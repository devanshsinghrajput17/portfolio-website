
import React, { useState } from 'react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-[#1a1a1a]/70 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-black text-gradient tracking-tighter">
            DEVANSH SINGH RAJPUT
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide">
          {['Home', 'Services', 'Projects', 'Reviews', 'Contact'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="text-white/70 hover:text-[#C5FF55] transition-colors"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="bg-[#C5FF55] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 hover:shadow-[0_0_20px_rgba(197,255,85,0.4)] transition-all duration-300">
            Book a Call
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 z-50 md:hidden transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {['Home', 'Services', 'Projects', 'Reviews', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-bold hover:text-[#C5FF55]"
            >
              {item}
            </a>
          ))}
          <button className="bg-[#C5FF55] text-black px-10 py-4 rounded-full font-bold text-lg">
            Book a Call
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
