
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#C5FF55]/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00f5ff]/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-8">
            <span className="text-[#C5FF55] font-bold tracking-widest uppercase text-sm">Let's Connect</span>
            <h2 className="text-5xl md:text-7xl font-black">
              Ready to <br />
              <span className="text-gradient">Scale Your</span> <br />
              Business?
            </h2>
            <p className="text-white/50 text-xl max-w-md">
              Whether you need a high-performance website or a scalable advertising strategy, I'm here to help.
            </p>

            <div className="space-y-6 pt-6">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">✉️</div>
                <div>
                  <div className="text-xs text-white/40 uppercase font-bold tracking-widest">Email Me</div>
                  <div className="text-xl font-bold">hello@devanshrajput.com</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">📱</div>
                <div>
                  <div className="text-xs text-white/40 uppercase font-bold tracking-widest">WhatsApp</div>
                  <div className="text-xl font-bold">+91 99999-XXXXX</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-8">
              {['Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map(social => (
                <a key={social} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#C5FF55] hover:text-black transition-all">
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card p-10 rounded-[40px] border-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#C5FF55] transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#C5FF55] transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Service</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#C5FF55] transition-colors appearance-none">
                  <option className="bg-[#1a1a1a]">Web Development</option>
                  <option className="bg-[#1a1a1a]">Meta Ads</option>
                  <option className="bg-[#1a1a1a]">Social Growth</option>
                  <option className="bg-[#1a1a1a]">Full Bundle</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Message</label>
                <textarea rows={4} placeholder="Tell me about your project..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#C5FF55] transition-colors resize-none"></textarea>
              </div>
              
              <button className="w-full bg-[#C5FF55] text-black py-5 rounded-2xl font-black text-lg hover:shadow-[0_0_40px_rgba(197,255,85,0.4)] transition-all flex items-center justify-center gap-3">
                Send Proposal
                <span className="text-2xl">⚡</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
