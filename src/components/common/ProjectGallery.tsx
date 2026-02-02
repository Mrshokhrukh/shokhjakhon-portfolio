
import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "NEO TOKYO REBORN",
    year: "2025",
    category: "CREATIVE TECH",
    img: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1200",
    large: true
  },
  {
    title: "VIRTUAL ARCHIVE",
    year: "2024",
    category: "EXHIBITION",
    img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800",
    large: false
  },
  {
    title: "LUMINA IDENTITY",
    year: "2024",
    category: "BRANDING",
    img: "https://images.unsplash.com/photo-1541363111435-5c1b7d867904?auto=format&fit=crop&q=80&w=800",
    large: false
  },
  {
    title: "QUANTUM INTERFACE",
    year: "2025",
    category: "UX/UI DESIGN",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
    large: true
  }
];

const ProjectGallery: React.FC = () => {
  return (
    <section className="px-10 max-w-[1800px] mx-auto py-32">
      <div className="flex flex-col mb-48">
        <span className="text-[10px] font-tech tracking-[1em] opacity-40 mb-6 uppercase">Featured Works</span>
        <h2 className="text-[10vw] font-display font-black tracking-[-0.05em] leading-[0.85] uppercase">
          SELECTED<br />PREMIERES.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-32 md:gap-x-16">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative cursor-pointer ${project.large
              ? 'md:col-span-8 overflow-hidden'
              : 'md:col-span-4 md:mt-48 self-start'
              }`}
          >
            <div className="relative aspect-[4/5] md:aspect-[16/10] lg:aspect-[16/9] rounded-[40px] overflow-hidden border border-white/10 group-hover:border-white/30 transition-all duration-700 shadow-2xl">
              <motion.img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 group-hover:scale-110"
              />

              {/* RGB Split Overlay on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none mix-blend-screen transition-opacity duration-700 bg-gradient-to-tr from-red-500 via-green-500 to-blue-500" />

              {/* Project Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-12 translate-y-8 group-hover:translate-y-0 transition-all duration-700">
                <div className="flex items-center gap-4 mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-tech tracking-[0.3em] uppercase">{project.category}</span>
                  <div className="h-[1px] w-12 bg-white" />
                  <span className="text-[10px] font-tech tracking-widest">{project.year}</span>
                </div>
                <h3 className="text-4xl md:text-6xl font-display font-black tracking-tight text-white mb-8">
                  {project.title}
                </h3>

                <div className="flex items-center gap-4 text-[9px] font-tech tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200">
                  <span>VIEW CASE STUDY</span>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Index Micro Detail */}
            <div className="mt-8 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity px-4">
              <span className="font-mono text-[9px]">ID: PRJ_{i + 1}_0025</span>
              <span className="font-mono text-[9px]">STATUS: LIVE</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectGallery
