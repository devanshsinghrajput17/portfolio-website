
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'E-commerce', 'SaaS', 'Agency'];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="projects" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#a855f7] font-bold tracking-widest uppercase text-sm">Portfolio</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${activeFilter === cat ? 'bg-[#C5FF55] text-black shadow-[0_0_20px_rgba(197,255,85,0.4)]' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative flex flex-col">
              <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden glass-card p-2 border-white/5">
                <div className="absolute inset-2 rounded-[28px] overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-center p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm">
                  <h3 className="text-3xl font-black mb-2">{project.title}</h3>
                  <p className="text-[#C5FF55] font-bold mb-6 capitalize">{project.category}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="bg-white/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">{tag}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {project.results.map((res, i) => (
                      <div key={i}>
                        <div className="text-xs text-white/40 uppercase font-bold tracking-tighter">{res.label}</div>
                        <div className="text-xl font-black text-[#00f5ff]">{res.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.liveUrl} className="flex-1 bg-white text-black py-3 rounded-xl font-bold text-center hover:bg-[#C5FF55] transition-colors">View Live</a>
                    <button className="flex-1 border border-white/20 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">Case Study</button>
                  </div>
                </div>
              </div>

              <div className="mt-6 px-2">
                <h4 className="text-xl font-bold">{project.title}</h4>
                <p className="text-white/40 text-sm mt-1">High conversion {project.category} solution</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="bg-white/5 border border-white/10 px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all text-lg">
            View All Projects On GitHub
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
