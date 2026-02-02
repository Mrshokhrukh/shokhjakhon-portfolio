
import React from 'react';
import { motion } from 'framer-motion';

const ArchitectureCreed: React.FC = () => {
  return (
    <section className="px-10 max-w-[1800px] mx-auto py-48">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
        <div className="lg:col-span-7 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-[10px] font-tech tracking-[1em] opacity-40 uppercase">The Creed</span>
            <h2 className="text-6xl md:text-[8vw] font-display font-black leading-[0.85] tracking-[-0.05em] uppercase">
              WE ARE THE<br />
              ARCHITECTS<br />
              OF AESTHETICS.
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <span className="text-5xl font-display font-black block">MMXV</span>
              <p className="text-[10px] font-tech opacity-30 uppercase tracking-[0.3em]">Established</p>
            </div>
            <div className="space-y-4">
              <span className="text-5xl font-display font-black block">024+</span>
              <p className="text-[10px] font-tech opacity-30 uppercase tracking-[0.3em]">Awards Won</p>
            </div>
            <div className="space-y-4">
              <span className="text-5xl font-display font-black block">001%</span>
              <p className="text-[10px] font-tech opacity-30 uppercase tracking-[0.3em]">Top Tier Only</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative aspect-[3/4] rounded-[60px] overflow-hidden group border border-white/5"
        >
          <img
            src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1000"
            alt="Manifesto Cinematic"
            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply pointer-events-none" />

          <div className="absolute inset-0 flex flex-col justify-end p-12 text-left space-y-8">
            <p className="text-2xl font-light italic opacity-90 leading-relaxed border-l-2 border-white pl-8">
              "We believe that every scroll should evoke a feeling. Every click should tell a story. Perfection is not the goal; iconic status is."
            </p>
            <span className="text-[10px] font-tech tracking-widest opacity-40">— CHIEF DIRECTOR</span>
          </div>

          {/* Decorative frame corners */}
          <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-white/20" />
          <div className="absolute top-8 right-8 w-8 h-8 border-t border-r border-white/20" />
          <div className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-white/20" />
          <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-white/20" />
        </motion.div>
      </div>
    </section>
  );
};

export default ArchitectureCreed