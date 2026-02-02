
import React from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-[#050505] z-[999] flex flex-col items-center justify-center p-8 overflow-hidden"
      exit={{
        opacity: 0,
        scale: 1.1,
        filter: 'blur(20px)',
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
      }}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '300px' }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent shadow-[0_0_15px_rgba(0,255,255,0.8)]"
        />

        <div className="overflow-hidden mt-8">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl md:text-4xl font-tech font-bold tracking-[0.5em] text-white uppercase"
          >
            INITIATING <span className="text-red-400">Shokhjakhon</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-4 text-[10px] font-mono tracking-[0.3em] opacity-40 uppercase"
        >
          Establishing portfolio Link...
        </motion.div>
      </div>

      <div className="absolute bottom-24 flex gap-12 text-[8px] font-mono opacity-50 uppercase tracking-[0.4em]">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-[#00FFFF] animate-pulse" />
          <span>Buffer: Loaded</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-green-300 animate-pulse" />
          <span>Aura: Active</span>
        </div>
      </div>
    </motion.div>
  );
};
