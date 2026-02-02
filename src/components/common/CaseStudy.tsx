
import React from 'react';
import { motion } from 'framer-motion';

export const CaseStudy: React.FC = () => {
  return (
    <section className="py-48 px-10 max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-24">
      <div className="md:col-span-4 space-y-12">
        <div className="space-y-4">
          <span className="text-[10px] font-tech tracking-[0.5em] opacity-30 uppercase">The Challenge</span>
          <h3 className="text-4xl font-display font-bold">REDEFINING THE DIGITAL LUXURY.</h3>
        </div>
        <p className="text-lg opacity-40 font-light leading-relaxed">
          The goal was to create a digital experience for a high-end fashion label that transcended the normal e-commerce grid. We focused on emotion, fluidity, and cinematic storytelling.
        </p>
        <div className="pt-12 border-t border-white/5 space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <span className="text-[9px] opacity-20 uppercase font-mono tracking-widest">Typography</span>
              <p className="text-sm font-display font-black">Monument Extended</p>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] opacity-20 uppercase font-mono tracking-widest">Aesthetic</span>
              <p className="text-sm font-display font-black">Minimal / Brutalist</p>
            </div>
          </div>
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`w-8 h-8 rounded-full border border-white/10 ${i === 1 ? 'bg-white' : i === 2 ? 'bg-[#222]' : 'bg-transparent'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="md:col-span-8 grid grid-cols-2 gap-8">
        <motion.div
          whileInView={{ y: -50 }}
          className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/5"
        >
          <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Detail 1" />
        </motion.div>
        <motion.div
          whileInView={{ y: 50 }}
          className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/5 mt-24"
        >
          <img src="https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Detail 2" />
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy