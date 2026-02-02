
import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    num: "01",
    title: "NEURAL STRATEGY",
    desc: "Decoding brand legacy through data and intuition. We build cognitive maps for the future.",
    features: ["Digital DNA Mapping", "Audience Syncing", "Legacy Disruption"],
    glow: "rgba(0, 255, 255, 0.4)"
  },
  {
    num: "02",
    title: "AURA DESIGN",
    desc: "Designing visuals that resonate with human emotion. High-frequency motion and brutalist beauty.",
    features: ["Kinetic Interfaces", "Cinematic Motion", "Spatial Design"],
    glow: "rgba(191, 0, 255, 0.4)"
  },
  {
    num: "03",
    title: "QUANTUM BUILD",
    desc: "Engineering at the speed of light. Scalable, secure, and visually flawless code architecture.",
    features: ["Neural Architecture", "Real-time Sync", "Edge Optimization"],
    glow: "rgba(0, 255, 255, 0.4)"
  }
];

const ServicesCommon: React.FC = () => {
  return (
    <section className="px-10 max-w-[1800px] mx-auto py-64">
      <div className="flex flex-col md:flex-row justify-between items-end mb-48 gap-8">
        <div className="space-y-8">
          <span className="text-[10px] font-tech tracking-[0.6em] text-[#00FFFF] uppercase">The Protocol</span>
          <h2 className="text-7xl md:text-9xl font-display font-black tracking-tighter leading-none">
            ENGINEERED<br /><span className="text-[#BF00FF]">EXCELLENCE.</span>
          </h2>
        </div>
        <p className="max-w-md text-xl opacity-40 leading-relaxed font-light mb-4">
          A surgical fusion of creative intuition and technical precision. Every pixel is a calculated move.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="group relative p-14 bg-white/[0.02] border border-white/10 rounded-[50px] overflow-hidden hover:bg-white/[0.04] transition-all duration-700 hover:border-[#00FFFF]/30 shadow-2xl"
          >
            {/* Hover details */}
            <div className="absolute top-0 right-0 p-12">
              <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center opacity-30 group-hover:opacity-100 group-hover:border-[#00FFFF] transition-all duration-700 group-hover:scale-110">
                <span className="text-sm font-tech text-white group-hover:text-[#00FFFF]">{service.num}</span>
              </div>
            </div>

            <div className="relative z-10 space-y-12 pt-16">
              <h3 className="text-4xl font-display font-black tracking-tight text-white group-hover:text-[#00FFFF] transition-colors">{service.title}</h3>
              <p className="text-lg opacity-40 leading-relaxed font-light group-hover:opacity-70 transition-opacity">
                {service.desc}
              </p>

              <div className="h-[2px] w-full bg-white/10 group-hover:bg-[#00FFFF]/40 transition-colors shadow-[0_0_10px_rgba(0,255,255,0.2)]" />

              <ul className="space-y-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-6 text-[12px] font-tech tracking-[0.3em] opacity-30 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-2 h-2 bg-[#BF00FF] rounded-full shadow-[0_0_8px_rgba(191,0,255,0.8)]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Dynamic Glow Overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesCommon