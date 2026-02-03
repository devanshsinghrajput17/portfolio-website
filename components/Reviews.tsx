
import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-32 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#00f5ff] font-bold tracking-widest uppercase text-sm">Client Success</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4">
              Don't Just Take <span className="text-gradient">My Word</span> For It
            </h2>
          </div>
          <p className="text-white/50 text-lg max-w-sm">
            Proven results for businesses across India and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
          {/* Main Large Card */}
          <div className="md:col-span-8 md:row-span-2 glass-card rounded-[40px] p-10 flex flex-col justify-between border-[#C5FF55]/10 relative group overflow-hidden">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C5FF55]/10 blur-[80px] rounded-full group-hover:bg-[#C5FF55]/20 transition-all"></div>
             
             <div className="space-y-6 relative z-10">
               <div className="flex text-[#C5FF55] text-2xl">★★★★★</div>
               <blockquote className="text-2xl md:text-3xl font-bold leading-tight italic">
                 "Devansh transformed our entire digital presence. Revenue increased 10x in just 4 months. The ROI speaks for itself."
               </blockquote>
             </div>

             <div className="flex items-center justify-between mt-12 relative z-10">
               <div className="flex items-center gap-4">
                 <img src="https://picsum.photos/seed/rahul/100/100" alt="Avatar" className="w-16 h-16 rounded-2xl border-2 border-[#C5FF55]/20" />
                 <div>
                   <h4 className="font-bold text-xl">Rahul Kumar</h4>
                   <p className="text-white/40 text-sm">CEO, TechVentures India</p>
                 </div>
               </div>
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-3xl font-black text-[#C5FF55]">+1000%</span>
                  <span className="text-[10px] uppercase font-bold text-white/30">Growth In Revenue</span>
               </div>
             </div>
          </div>

          {/* Medium Card 1 */}
          <div className="md:col-span-4 md:row-span-1 glass-card rounded-[32px] p-8 flex flex-col justify-between hover:bg-white/5 transition-all">
            <div className="flex text-[#C5FF55]">★★★★★</div>
            <p className="text-sm text-white/70 line-clamp-3">"The Meta ads campaign exceeded all expectations. 6.3x ROAS with professional videos."</p>
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/seed/priya/100/100" alt="Avatar" className="w-10 h-10 rounded-xl" />
              <div>
                <div className="text-sm font-bold">Priya Sharma</div>
                <div className="text-[10px] text-white/40">Founder, StyleBox</div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="md:col-span-4 md:row-span-1 glass-card rounded-[32px] p-8 flex flex-col items-center justify-center text-center group border-[#00f5ff]/20">
            <div className="text-5xl font-black text-[#00f5ff] mb-2 group-hover:scale-110 transition-transform">4.9</div>
            <div className="flex text-[#00f5ff] mb-4">★★★★★</div>
            <p className="text-xs uppercase tracking-widest text-white/40">Average Client Rating</p>
            <p className="text-[10px] text-white/20 mt-1">Based on 47 reviews</p>
          </div>

          {/* Medium Card 2 */}
          <div className="md:col-span-4 md:row-span-1 glass-card rounded-[32px] p-8 flex flex-col justify-between hover:bg-white/5 transition-all border-[#a855f7]/20">
            <div className="flex text-[#C5FF55]">★★★★★</div>
            <p className="text-sm text-white/70 line-clamp-3">"Best developer I've worked with. Website is blazing fast and looks stunning."</p>
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/seed/amit/100/100" alt="Avatar" className="w-10 h-10 rounded-xl" />
              <div>
                <div className="text-sm font-bold">Amit Patel</div>
                <div className="text-[10px] text-white/40">Director, GrowthLabs</div>
              </div>
            </div>
          </div>

          {/* Large Social Card */}
          <div className="md:col-span-8 md:row-span-1 glass-card rounded-[32px] p-8 flex flex-col sm:flex-row items-center justify-between gap-8 border-[#a855f7]/10">
            <div className="flex-1 space-y-4">
              <div className="flex text-[#C5FF55]">★★★★★</div>
              <p className="text-lg font-bold">"Instagram growth has been insane! From 2K to 45K followers."</p>
              <p className="text-sm text-white/40">Neha Reddy, Influencer</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center p-4 bg-white/5 rounded-2xl w-24">
                <div className="text-xl font-bold text-[#a855f7]">45K</div>
                <div className="text-[10px] text-white/40 uppercase">Fans</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-2xl w-24">
                <div className="text-xl font-bold text-[#C5FF55]">8.2%</div>
                <div className="text-[10px] text-white/40 uppercase">Engage</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
          <span className="text-2xl font-black italic">Google</span>
          <span className="text-2xl font-black italic">Upwork</span>
          <span className="text-2xl font-black italic">Fiverr</span>
          <span className="text-2xl font-black italic">LinkedIn</span>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
