import { useMemo } from "react";

import { motion } from 'framer-motion';
import {
    Globe,
    Zap,
    Cpu,
    Layers,
    Monitor,
    Star,
} from 'lucide-react'


const RounedSkillsBackground = () => {
    const skills = useMemo(() => [
        { name: 'UI Engineering', r: 350, speed: 0.0003, color: '#00F6FF', icon: <Cpu size={16} /> },
        { name: 'Motion Design', r: 250, speed: 0.0006, color: '#A855F7', icon: <Zap size={16} /> },
        { name: 'Brand Systems', r: 450, speed: 0.0002, color: '#FFFFFF', icon: <Star size={16} /> },
        { name: 'Framer + Next.js', r: 300, speed: 0.0005, color: '#FF00C8', icon: <Monitor size={16} /> },
        { name: 'WebGL Interactions', r: 400, speed: 0.0001, color: '#B6FF3B', icon: <Globe size={16} /> },
        { name: 'Creative Dev', r: 200, speed: 0.0008, color: '#00F6FF', icon: <Layers size={16} /> }
    ], []);

    return (
        <section className="h-screen bg-[#070707] flex items-center justify-center relative overflow-hidden">
            <div className="text-center relative z-10 pointer-events-none px-6">
                <p className="text-[10px] font-mono-ui uppercase text-white/30 tracking-[1em] mb-4">Core Competencies</p>
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter italic uppercase">SKILLS UNIVERSE</h2>
            </div>

            {skills.map((s, i) => (
                <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1 / s.speed, repeat: Infinity, ease: 'linear' }}
                    className="absolute border border-white/5 rounded-full pointer-events-none"
                    style={{ width: s.r * 2, height: s.r * 2 }}
                >
                    <motion.div
                        className="absolute p-4 px-8 rounded-full border border-white/10 glass-panel pointer-events-auto cursor-pointer group flex items-center space-x-3"
                        style={{ top: '50%', left: -50, transform: 'translateY(-50%)' }}
                        whileHover={{ scale: 1.15, borderColor: s.color, boxShadow: `0 0 40px ${s.color}20` }}
                    >
                        <div style={{ color: s.color }}>{s.icon}</div>
                        <span className="text-xs font-mono-ui uppercase tracking-widest group-hover:text-white transition-colors">{s.name}</span>
                    </motion.div>
                </motion.div>
            ))}

            <div className="w-[1px] h-screen bg-white/5 absolute left-1/2 top-0" />
            <div className="w-screen h-[1px] bg-white/5 absolute left-0 top-1/2" />
        </section>
    );
};


export default RounedSkillsBackground