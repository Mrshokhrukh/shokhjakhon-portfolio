
import React from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
  { name: 'Branding', size: 180, x: '15%', y: '25%', color: '#00F6FF' },
  { name: 'UI / UX', size: 240, x: '55%', y: '15%', color: '#A855F7' },
  { name: 'Motion', size: 200, x: '35%', y: '55%', color: '#00F6FF' },
  { name: 'React', size: 160, x: '75%', y: '65%', color: '#A855F7' },
  { name: 'Strategy', size: 140, x: '65%', y: '35%', color: '#F5F5F5' },
];

const SkillsGalaxyHoverableBubbles: React.FC = () => {
  return (
    <section className="h-screen bg-[#050505] flex flex-col justify-center px-6 relative overflow-hidden">
      <div className="absolute top-24 left-12 z-0">
         <h2 className="font-monument text-5xl md:text-[12vw] text-white/[0.02] leading-none tracking-tighter">CAPABILITIES</h2>
      </div>

      <div className="relative w-full h-[60vh] z-10">
        {SKILLS.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="absolute rounded-full flex items-center justify-center border border-white/10 glass-edge cursor-none group"
            style={{ 
              width: skill.size, 
              height: skill.size, 
              left: skill.x, 
              top: skill.y,
              background: `radial-gradient(circle, ${skill.color}10 0%, transparent 80%)`
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0]
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ 
              scale: 1.15, 
              zIndex: 50, 
              borderColor: skill.color,
              boxShadow: `0 0 50px ${skill.color}20` 
            }}
          >
            <div className="text-center p-4">
              <span className="block text-[8px] uppercase tracking-[0.4em] text-zinc-600 mb-3 font-black">Expertise_0x{i+1}</span>
              <span className="font-monument text-lg md:text-xl text-white group-hover:text-white transition-colors">{skill.name}</span>
            </div>
            
            {/* Orbital Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-10px] border border-white/5 rounded-full border-dashed"
            />
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-24 right-12 text-right">
        <p className="font-monument text-2xl text-zinc-800 max-w-sm uppercase leading-none tracking-tighter">
          Forged in <span className="text-[#00F6FF]">Code</span>, <br /> driven by <span className="text-[#A855F7]">Design</span>.
        </p>
      </div>
    </section>
  );
};

export default SkillsGalaxyHoverableBubbles;
