
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const BigManifestoSection: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleText = useTransform(scrollYProgress, [0.1, 0.3], [1, 1.1]);

  return (
    <section className="px-10 max-w-[1800px] mx-auto py-80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-center">
        <div className="lg:col-span-8 space-y-24">
          <motion.div
            style={{ scale: scaleText }}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <span className="text-[12px] font-tech tracking-[1.2em] text-[#00FFFF] uppercase font-bold">The Neural Creed</span>
            <h2 className="text-7xl md:text-[9vw] font-display font-black leading-[0.8] tracking-[-0.06em] uppercase text-white">
              WE ARCHITECT<br />
              <span className="text-[#BF00FF]">EMOTIONAL</span><br />
              AESTHETICS.
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-24 border-l border-white/10 pl-12">
            <div className="space-y-6">
              <span className="text-6xl font-display font-black block text-white">MMXV</span>
              <p className="text-[11px] font-tech text-[#00FFFF] uppercase tracking-[0.4em]">ORIGIN_POINT</p>
            </div>
            <div className="space-y-6">
              <span className="text-6xl font-display font-black block text-white">042+</span>
              <p className="text-[11px] font-tech text-[#BF00FF] uppercase tracking-[0.4em]">NEURAL_WINS</p>
            </div>
            <div className="space-y-6">
              <span className="text-6xl font-display font-black block text-white">0.01%</span>
              <p className="text-[11px] font-tech text-[#00FFFF] uppercase tracking-[0.4em]">RARE_SYNTH</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative aspect-[2/3] rounded-[80px] overflow-hidden group border border-[#00FFFF]/20 shadow-[0_0_50px_rgba(0,255,255,0.1)]"
        >
          <img
            src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1000"
            alt="Manifesto"
            className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[3000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#BF00FF]/30 via-transparent to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex flex-col justify-end p-16 text-left space-y-10">
            <p className="text-3xl font-light italic opacity-90 leading-relaxed text-white">
              "Every pixel must pulse with life. Every scroll must be a story."
            </p>
            <div className="flex items-center gap-6">
              <div className="w-12 h-[1px] bg-[#00FFFF]" />
              <span className="text-[10px] font-tech tracking-[0.5em] text-[#00FFFF]">CHIEF_ARCHITECT</span>
            </div>
          </div>

          {/* Neon corners */}
          <div className="absolute top-12 left-12 w-10 h-10 border-t-2 border-l-2 border-[#00FFFF]/50 group-hover:border-[#00FFFF] transition-all" />
          <div className="absolute bottom-12 right-12 w-10 h-10 border-b-2 border-r-2 border-[#BF00FF]/50 group-hover:border-[#BF00FF] transition-all" />
        </motion.div>
      </div>
    </section>
  );
};


export default BigManifestoSection