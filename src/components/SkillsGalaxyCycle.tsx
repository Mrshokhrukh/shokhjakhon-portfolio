import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const SkillsGalaxy = () => {
  return (
    <section className="py-32 px-10 flex flex-col items-center">
      <h2 className="text-[4vw] font-black mb-20 text-center headline">TECHNICAL GALAXY</h2>
      <div className="relative w-full max-w-4xl aspect-square flex items-center justify-center">
        {/* Central Core */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#00F6FF] to-[#A855F7] animate-pulse blur-xl" />

        {/* Orbital Rings & Skills */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            animate={{ rotate: 360 }}
            transition={{ duration: 20 + ring * 10, repeat: Infinity, ease: "linear" }}
            className="absolute border border-white/5 rounded-full"
            style={{
              width: `${ring * 250}px`,
              height: `${ring * 250}px`
            }}
          >
            {SKILLS.slice((ring - 1) * 2, ring * 2).map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="absolute p-4 glass-card rounded-2xl flex items-center gap-3 whitespace-nowrap"
                style={{
                  left: idx === 0 ? '-20px' : 'auto',
                  right: idx === 1 ? '-20px' : 'auto',
                  top: '50%'
                }}
              >
                <span className="text-xl">{skill.icon}</span>
                <span className="text-[10px] font-bold tracking-widest">{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};


export default SkillsGalaxy