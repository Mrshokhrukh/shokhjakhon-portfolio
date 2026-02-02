
import React from 'react';
import { motion } from 'framer-motion';


const SERVICES: any[] = [
  { number: '01', title: 'DISCOVER + ANALYSIS', description: 'Deep research into brand DNA and market positioning to build a foundation that lasts.' },
  { number: '02', title: 'DESIGN + IMPLEMENT', description: 'Crafting pixel-perfect interfaces with high-end motion and luxury aesthetics.' },
  { number: '03', title: 'DELIVER + MONITOR', description: 'Scaleable development with constant performance optimization and evolution.' },
];

const StepsOneByOne: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-[#050505] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-monument text-5xl md:text-7xl leading-none">THE <br /><span className="text-[#00F6FF]">PROCESS</span></h2>
            <p className="mt-12 text-zinc-400 text-lg max-w-sm">How we turn complex visions into award-winning digital experiences.</p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group p-12 bg-white/5 border border-white/10 rounded-[36px] hover:bg-white/[0.08] transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 text-8xl font-monument text-white/[0.02] pointer-events-none select-none">
                  {service.number}
                </div>
                <div className="relative z-10">
                  <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#00F6FF] mb-6 block">Phase {service.number}</span>
                  <h3 className="font-monument text-3xl mb-4 group-hover:translate-x-4 transition-transform duration-500">{service.title}</h3>
                  <p className="text-zinc-500 max-w-md text-sm leading-relaxed">{service.description}</p>
                </div>

                {/* Glow Edge */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#00F6FF] group-hover:w-full transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsOneByOne;
