
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Manifesto: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1, 0.7]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], ["10px", "0px", "0px", "10px"]);

  return (
    <section ref={container} className="h-screen flex items-center justify-center overflow-hidden bg-[#050505] relative px-6">
      <div className="max-w-[1200px] text-center z-10">
        <motion.div style={{ scale, opacity, filter: `blur(${blur})` }} className="space-y-8">
          <span className="text-[12px] uppercase tracking-[1em] font-black text-[#00F6FF] mb-12 block">Personal_Manifesto_v.42</span>
          <h2 className="font-monument text-3xl md:text-7xl lg:text-[6vw] leading-[0.9] tracking-tighter">
            DESIGN IS CINEMA. <br />
            PIXELS ARE <span className="text-[#00F6FF]">EMOTION.</span> <br />
            <span className="text-zinc-800">INTERFACES ARE STORYTELLING.</span>
          </h2>
          <motion.div
            className="mt-16 text-zinc-500 text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed uppercase tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Beyond the static grid. I craft digital souls for brands that dare to lead into the unknown.
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ x }}
        className="absolute top-1/2 left-0 -translate-y-1/2 text-[30vw] font-monument text-white/[0.01] whitespace-nowrap pointer-events-none select-none"
      >
        MASTERPIECE MASTERPIECE MASTERPIECE
      </motion.div>
    </section>
  );
};

export default Manifesto;
