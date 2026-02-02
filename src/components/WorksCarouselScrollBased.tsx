
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';


const PROJECTS: any[] = [
  { id: '1', title: 'Aether OS', category: 'Product Design', year: '2024', image: 'https://picsum.photos/1200/800?random=10' },
  { id: '2', title: 'Lumina Lab', category: 'Creative Tech', year: '2023', image: 'https://picsum.photos/1200/800?random=11' },
  { id: '3', title: 'Oasis Eco', category: 'Sustainability', year: '2024', image: 'https://picsum.photos/1200/800?random=12' },
  { id: '4', title: 'Quantum X', category: 'Brand Identity', year: '2023', image: 'https://picsum.photos/1200/800?random=13' },
];

const WorksCarousel: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-12 mb-12 flex justify-between items-end">
          <h2 className="font-monument text-6xl md:text-8xl tracking-tighter">SELECTED WORKS</h2>
          <div className="hidden md:flex flex-col text-right">
            <span className="text-[10px] uppercase tracking-widest text-[#00F6FF] font-bold mb-1">Interactive Gallery</span>
            <span className="text-zinc-500 font-mono text-xs">VIEW 01 — 04</span>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-12 px-12">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              className="group relative h-[60vh] min-w-[350px] md:min-w-[600px] lg:min-w-[900px] rounded-[36px] overflow-hidden border border-white/10"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

              <div className="absolute inset-0 flex flex-col justify-end p-12 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#00F6FF] mb-4">
                  {project.category} / {project.year}
                </span>
                <h3 className="font-monument text-4xl md:text-6xl text-white">{project.title}</h3>

                <div className="mt-8 overflow-hidden">
                  <motion.button
                    className="flex items-center gap-4 text-[12px] uppercase tracking-widest font-bold text-white/50 hover:text-[#00F6FF] transition-colors"
                    whileHover={{ x: 10 }}
                  >
                    Explore Case Study
                    <div className="w-8 h-[1px] bg-current" />
                  </motion.button>
                </div>
              </div>

              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity mix-blend-screen overflow-hidden">
                <img src={project.image} className="w-full h-full object-cover scale-105 blur-[1px] translate-x-1" style={{ filter: 'hue-rotate(90deg)' }} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorksCarousel;
