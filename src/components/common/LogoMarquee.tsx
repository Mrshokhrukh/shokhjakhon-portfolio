
import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  "DIOR", "APPLE", "VOGUE", "CHANEL", "MERCEDES", "NIKE", "PORSCHE", "BALENCIAGA", "BALMAIN"
];

export const LogoMarquee: React.FC = () => {
  return (
    <section className="w-full overflow-hidden border-y border-white/5 py-12 relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

      <motion.div
        className="flex whitespace-nowrap gap-24 items-center"
        animate={{ x: [0, -1000] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {[...brands, ...brands].map((brand, i) => (
          <span
            key={i}
            className="text-2xl md:text-4xl font-display font-black tracking-widest text-white/10 hover:text-white transition-colors cursor-default"
          >
            {brand}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default LogoMarquee