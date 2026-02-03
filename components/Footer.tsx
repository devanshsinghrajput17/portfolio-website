
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <span className="text-2xl font-black text-gradient tracking-tighter">DEVANSH SINGH RAJPUT</span>
            <p className="text-white/30 text-sm mt-2 font-medium">Empowering brands through code and conversion.</p>
          </div>

          <div className="flex gap-8 text-sm font-bold text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
          </div>

          <div className="text-white/30 text-xs text-center md:text-right">
            © {new Date().getFullYear()} Devansh Singh Rajput. <br className="hidden md:block" /> All Rights Reserved.
          </div>
        </div>

        <div className="mt-16 flex justify-center opacity-10 select-none pointer-events-none">
          <span className="text-[8vw] font-black tracking-tighter whitespace-nowrap leading-none">Devansh Singh Rajput</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
