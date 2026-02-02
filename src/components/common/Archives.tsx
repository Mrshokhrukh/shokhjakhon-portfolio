
import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { title: "ONYX", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200", cat: "Branding" },
  { title: "AETHER", img: "https://images.unsplash.com/photo-1635776062127-d379bfcbb9c8?auto=format&fit=crop&q=80&w=1200", cat: "UI/UX" },
  { title: "VOID", img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200", cat: "Motion" },
  { title: "LUMEN", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200", cat: "Web3" },
  { title: "TITAN", img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1200", cat: "E-comm" },
];

const Archives: React.FC = () => {
  return (
    <section className="py-48 bg-black overflow-hidden border-y border-white/5">
      <div className="px-10 mb-24 flex justify-between items-end">
        <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase leading-none">
          SELECTED<br />PREMIERES.
        </h2>
        <span className="text-[10px] font-tech opacity-40 tracking-[0.5em] hidden md:block">DRAG TO EXPLORE GALLERY</span>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -1500, right: 0 }}
        className="flex gap-12 px-10 cursor-grab active:cursor-grabbing"
      >
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="flex-shrink-0 w-[80vw] md:w-[45vw] aspect-[16/10] relative group rounded-[40px] overflow-hidden border border-white/10"
          >
            <img
              src={project.img}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1 grayscale group-hover:grayscale-0"
              alt={project.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

            <div className="absolute bottom-10 left-10 space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[10px] font-tech tracking-[0.3em] opacity-40">{project.cat}</span>
              <h3 className="text-4xl md:text-5xl font-display font-black tracking-tight">{project.title}</h3>
            </div>

            <div className="absolute top-10 right-10 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M1 14L14 1M14 1H5M14 1V10" stroke="white" strokeWidth="2" /></svg>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Archives