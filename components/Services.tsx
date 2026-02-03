
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#C5FF55] font-bold tracking-widest uppercase text-sm">What I Do</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-6">
            Complete Digital <span className="text-gradient">Growth Stack</span>
          </h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto">
            Everything you need to dominate your market, from code to campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className={`group relative p-8 glass-card rounded-[32px] overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] ${service.featured ? 'border-[#C5FF55]/20' : ''}`}
            >
              {service.featured && (
                <div className="absolute top-6 right-6 bg-[#C5FF55] text-black text-[10px] font-black uppercase px-3 py-1 rounded-full z-10 shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl group-hover:bg-[#C5FF55] group-hover:text-black transition-colors duration-500">
                  {service.icon}
                </div>
                <span className="text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors">{service.number}</span>
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 mb-8 line-clamp-3">
                {service.description}
              </p>

              <ul className="space-y-3 mb-10">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-white/70">
                    <span className="text-[#C5FF55] mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${service.featured ? 'bg-[#C5FF55] text-black hover:shadow-[0_0_20px_rgba(197,255,85,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}>
                Get Started
                <span className="text-xl">→</span>
              </button>

              {/* Decorative Gradient Background on hover */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#C5FF55]/10 blur-[60px] rounded-full group-hover:bg-[#C5FF55]/20 transition-all"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-white/40 mb-6">Not sure which service you need?</p>
          <button className="border border-white/10 px-8 py-4 rounded-full font-bold hover:bg-white/5 transition-all">
            Schedule Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
