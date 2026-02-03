
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Column */}
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="text-[#C5FF55] mr-2">👋</span>
            <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-white/70">Welcome to My Digital Workshop</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
            Build Your <br />
            <span className="text-gradient">Digital Empire</span> <br />
            With Growth.
          </h1>

          <p className="text-white/60 text-lg md:text-xl max-w-lg leading-relaxed">
            Full-stack developer & digital marketer specializing in high-converting websites, profitable Meta Ads, and explosive social growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto bg-[#C5FF55] text-black px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center group hover:shadow-[0_0_30px_rgba(197,255,85,0.4)] transition-all">
              Get Started
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button className="w-full sm:w-auto border border-white/10 bg-white/5 backdrop-blur-md px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              View Projects
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-8 pt-6">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-[#C5FF55]">150+</span>
              <span className="text-xs uppercase tracking-widest text-white/40">Projects Delivered</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-[#00f5ff]">₹2.5Cr+</span>
              <span className="text-xs uppercase tracking-widest text-white/40">Revenue Generated</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-[#a855f7]">4.9★</span>
              <span className="text-xs uppercase tracking-widest text-white/40">Client Rating</span>
            </div>
          </div>
        </div>

        {/* Visual Column */}
        <div className="relative hidden lg:block animate-in fade-in zoom-in-95 duration-1000 delay-300">
          <div className="relative z-10 p-8 glass-card rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out group">
             <img 
               src="https://picsum.photos/seed/devhero/1200/800" 
               alt="Mockup" 
               className="rounded-2xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
             />
             
             {/* Floating Elements */}
             <div className="absolute -top-10 -left-10 glass-card p-6 rounded-2xl animate-bounce duration-[4000ms]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#C5FF55]/20 flex items-center justify-center rounded-lg text-xl">📈</div>
                  <div>
                    <div className="text-lg font-black text-[#C5FF55]">+350%</div>
                    <div className="text-[10px] text-white/40 uppercase font-bold">Traffic Growth</div>
                  </div>
                </div>
             </div>

             <div className="absolute -bottom-10 -right-10 glass-card p-6 rounded-2xl animate-bounce duration-[3000ms]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#00f5ff]/20 flex items-center justify-center rounded-lg text-xl">💰</div>
                  <div>
                    <div className="text-lg font-black text-[#00f5ff]">6.2x</div>
                    <div className="text-[10px] text-white/40 uppercase font-bold">ROAS</div>
                  </div>
                </div>
             </div>
          </div>

          {/* Background Glow */}
          <div className="absolute -inset-10 bg-[#C5FF55]/10 blur-[100px] rounded-full z-0 opacity-50"></div>
        </div>
      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-[#C5FF55] to-transparent rounded-full animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;
