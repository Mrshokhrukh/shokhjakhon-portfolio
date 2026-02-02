
import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    num: "01",
    title: "STRATEGIC ANALYSIS",
    desc: "Deep-diving into market psyche to extract the core brand DNA. We don't guess; we calculate.",
    features: ["Cultural Research", "Competitor Audit", "Narrative Strategy"]
  },
  {
    num: "02",
    title: "VISUAL CHOREOGRAPHY",
    desc: "Designing the look and feel of the future. High-end motion, cinematic layouts, and brutalist ethics.",
    features: ["UI Masterpieces", "Cinematic Motion", "3D Architecture"]
  },
  {
    num: "03",
    title: "TECHNICAL PREMIERE",
    desc: "Building bulletproof digital structures. Fast, secure, and ready for global scaling.",
    features: ["Clean Architecture", "Interactive Dev", "Fluid Performance"]
  }
];

const Purposes: React.FC = () => {
  return (
    <section className="px-10 max-w-[1800px] mx-auto py-48">
      <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
        <div className="space-y-6">
          <span className="text-[10px] font-tech tracking-[0.5em] opacity-40 uppercase">The Method</span>
          <h2 className="text-7xl md:text-9xl font-display font-black tracking-tighter leading-none">
            OUR PROCESS<br />REFINED.
          </h2>
        </div>
        <p className="max-w-sm text-lg opacity-40 leading-relaxed font-light mb-4">
          A surgical approach to digital experience design. We combine logic with raw creative intuition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="group relative p-12 bg-white/[0.02] border border-white/5 rounded-[40px] overflow-hidden hover:bg-white/[0.04] transition-all duration-700 hover:border-white/20"
          >
            {/* Hover visual details */}
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center opacity-20 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-700">
                <span className="text-xs font-mono">{service.num}</span>
              </div>
            </div>

            <div className="relative z-10 space-y-8 pt-12">
              <h3 className="text-3xl font-display font-bold tracking-tight">{service.title}</h3>
              <p className="text-base opacity-40 leading-relaxed font-light">
                {service.desc}
              </p>

              <div className="h-[1px] w-full bg-white/10 group-hover:bg-white/30 transition-colors" />

              <ul className="space-y-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-[11px] font-tech tracking-widest opacity-30 group-hover:opacity-80 transition-opacity">
                    <div className="w-1 h-1 bg-white rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(255,255,255,0.05)_0%,transparent_50%)] pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Purposes