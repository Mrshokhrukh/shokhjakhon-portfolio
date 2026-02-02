
import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: "STRATEGY", color: "#00FFFF" },
  { name: "UI DESIGN", color: "#BF00FF" },
  { name: "REACT JS", color: "#00FFFF" },
  { name: "MOTION", color: "#BF00FF" },
  { name: "WEBGL", color: "#00FFFF" },
  { name: "NEXT.JS", color: "#BF00FF" },
  { name: "TYPESCRIPT", color: "#00FFFF" },
  { name: "CREATIVE DEV", color: "#BF00FF" },
  { name: "CHOREOGRAPHY", color: "#00FFFF" },
  { name: "THREE.JS", color: "#BF00FF" },
  { name: "AESTHETICS", color: "#00FFFF" }
];

export const SkillsGalaxyMatrix: React.FC = () => {
  return (
    <section className="py-64 px-10 relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="text-center z-10 space-y-8">
        <span className="text-[10px] font-tech tracking-[0.8em] text-[#00FFFF] uppercase block">Neural Network</span>
        <h2 className="text-8xl md:text-[12vw] font-display font-black tracking-tighter uppercase leading-none text-white">
          CORE<br /><span className="text-[#BF00FF]">MATRIX.</span>
        </h2>
      </div>

      <div className="absolute inset-0">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth - (window.innerWidth / 2),
              y: Math.random() * window.innerHeight - (window.innerHeight / 2),
              opacity: 0
            }}
            animate={{
              x: [
                Math.random() * 300 - 150,
                Math.random() * 300 - 150,
                Math.random() * 300 - 150
              ],
              y: [
                Math.random() * 300 - 150,
                Math.random() * 300 - 150,
                Math.random() * 300 - 150
              ],
              opacity: [0.1, 0.6, 0.1]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.4, opacity: 1, zIndex: 50 }}
            className="absolute px-8 py-4 border border-white/10 bg-white/[0.02] backdrop-blur-xl rounded-full text-[11px] font-tech tracking-[0.4em] cursor-pointer whitespace-nowrap transition-all duration-500 hover:border-[#00FFFF]"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${15 + Math.random() * 70}%`,
              boxShadow: `0 0 20px ${skill.color}11`
            }}
          >
            <span style={{ color: skill.color }}>{skill.name}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00FFFF11_0%,transparent_60%)] pointer-events-none"
      />
    </section>
  );
};


export default SkillsGalaxyMatrix