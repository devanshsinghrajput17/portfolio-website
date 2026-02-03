
import React from 'react';

const TrustBar: React.FC = () => {
  const items = [
    { icon: '⚡', text: '99% Client Retention' },
    { icon: '🏆', text: 'Meta Blueprint Certified' },
    { icon: '✓', text: 'Google Analytics Expert' },
    { icon: '🚀', text: 'Shopify Partner' },
    { icon: '💎', text: 'Top Rated on Upwork' },
    { icon: '🎯', text: '150+ Projects Completed' },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-black/40 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="inline-flex items-center px-12 group cursor-default">
            <span className="text-2xl mr-4 group-hover:scale-125 transition-transform duration-300">{item.icon}</span>
            <span className="text-lg font-bold text-white/60 group-hover:text-[#C5FF55] transition-colors uppercase tracking-widest">{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBar;
