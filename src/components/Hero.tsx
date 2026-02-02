
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);

  const textVariants = {
    hidden: { opacity: 0, y: 100, skewY: 7 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        duration: 1.2,
        delay: 0.1 * i,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden relative">

      <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 z-10">
          <div className="flex flex-col space-y-[-10px] md:space-y-[-20px] lg:space-y-[-30px]">
            {['Designing', 'Digital', 'Experiences'].map((word, i) => (
              <div key={word} className="overflow-hidden">
                <motion.h1
                  custom={i}
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="font-monument text-5xl md:text-8xl lg:text-[140px] leading-[0.9] text-white"
                >
                  {word}
                </motion.h1>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="lg:col-span-4 relative mt-12 lg:mt-0"
          style={{ y: y1 }}
        >
          <div className="relative aspect-[3/4] w-full rounded-[36px] overflow-hidden group border border-white/10 glass-edge">
            <motion.img
              src="https://picsum.photos/800/1200?random=1"
              alt="Portrait"
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#00F6FF]">Est. 2016</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-[1px] h-12 bg-gradient-to-b from-[#00F6FF] to-transparent"
        />
        <span className="text-[10px] font-bold uppercase tracking-widest mt-4 text-zinc-500">Scroll to Explore</span>
      </div>
    </section>
  );
};

export default Hero;
