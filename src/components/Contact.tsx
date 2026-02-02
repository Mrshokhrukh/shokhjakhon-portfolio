
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-[#00F6FF0a] via-transparent to-transparent opacity-50" />

      <div className="text-center z-10 space-y-8">
        <span className="text-[12px] uppercase tracking-[0.5em] font-bold text-zinc-500 mb-8 block">Project Inquiry</span>

        <div className="space-y-[-10px] md:space-y-[-20px] lg:space-y-[-30px]">
          {['LET\'S', 'CREATE', 'SOMETHING', 'ICONIC.'].map((word) => (
            <div key={word} className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="font-monument text-5xl md:text-9xl lg:text-[180px] leading-[0.9] text-white"
              >
                {word}
              </motion.h2>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <motion.a
            href="mailto:hello@cinematic.folio"
            className="group relative inline-flex items-center gap-8 px-12 py-6 border border-white/10 rounded-full bg-white/5 hover:bg-[#00F6FF] hover:border-[#00F6FF] transition-all duration-500 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-monument text-2xl text-white group-hover:text-black transition-colors z-10">Start the Journey</span>
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center group-hover:bg-black transition-colors z-10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-black group-hover:text-white transition-colors">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </div>
            {/* Magnetic Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.a>
        </motion.div>
      </div>

      {/* Footer Credits */}
      <footer className="absolute bottom-12 left-0 right-0 px-12 flex justify-between items-end text-[10px] uppercase font-bold tracking-widest text-zinc-600">
        <div className="flex flex-col gap-2">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Behance</a>
          <a href="#" className="hover:text-white transition-colors">Dribbble</a>
        </div>
        <div className="text-center hidden md:block">
          <span className="block mb-2">Designed for the future</span>
          <span className="text-zinc-400">© 2024 CINEMATIC FOLIO</span>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span>Uzbekistan / Tashkent</span>
          <span className="text-white">UTC +5:00</span>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
