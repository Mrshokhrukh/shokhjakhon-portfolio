
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ProjectSpotlight: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const yText = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  return (
    <div ref={ref} className="h-[300vh] relative bg-[#050505]">
      <section className="sticky top-0 h-screen w-full flex items-center justify-center p-4 md:p-12 overflow-hidden">
        <motion.div
          style={{ scale, opacity }}
          className="relative w-full h-[85vh] rounded-[32px] md:rounded-[56px] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)]"
        >
          <motion.img
            style={{ scale: imgScale }}
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop"
            className="w-full h-full object-cover grayscale brightness-[0.2]"
            alt="Spotlight Project"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
            <motion.div style={{ y: yText }} className="space-y-8">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-[9px] uppercase tracking-[1.2em] font-black text-[#00F6FF]"
              >
                Mission_Signature
              </motion.span>
              <h2 className="font-monument text-5xl md:text-[8vw] tracking-tighter leading-none text-white drop-shadow-2xl">
                NEON_CORE
              </h2>
              <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-[8px] md:text-[10px] uppercase font-black tracking-[0.4em] text-zinc-500 pt-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[#00F6FF]/60">System</span>
                  <span className="text-white">Immersive_OS</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[#00F6FF]/60">Release</span>
                  <span className="text-white">NOV_2024</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[#00F6FF]/60">Level</span>
                  <span className="text-white underline underline-offset-4 decoration-[#00F6FF]">Masterwork</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: '#00F6FF', color: '#000' }}
              className="px-12 py-5 bg-transparent border border-white/20 text-white font-monument text-[10px] transition-all duration-500 rounded-full flex items-center gap-4"
            >
              <span>ACCESS_FILES</span>
              <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default ProjectSpotlight;
