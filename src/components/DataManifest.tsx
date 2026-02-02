
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DataManifest: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={container} className="h-screen flex items-center justify-center overflow-hidden bg-[#050505] relative px-6">
      <div className="max-w-[1200px] text-center z-10">
        <motion.div style={{ scale, opacity }} className="space-y-4">
          <p className="text-[12px] uppercase tracking-[0.5em] font-bold text-[#00F6FF] mb-8">Personal Manifesto</p>
          <h2 className="font-monument text-3xl md:text-6xl lg:text-7xl leading-tight">
            Design is not decoration. <br />
            <span className="text-zinc-600">It is emotion, story, identity.</span>
          </h2>
          <motion.div
            className="mt-12 text-zinc-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            I build interfaces that move people. Beyond the pixel, I craft digital souls for brands that dare to lead.
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ x }}
        className="absolute top-1/2 left-0 -translate-y-1/2 text-[300px] font-monument text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        MANIFESTO MANIFESTO MANIFESTO MANIFESTO
      </motion.div>
    </section>
  );
};

export default DataManifest;
