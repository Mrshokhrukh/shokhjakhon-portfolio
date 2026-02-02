
import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const sectionIndices = [
  "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16"
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[#00FFFF] selection:text-black">

      <div className="fixed inset-0 blueprint-grid pointer-events-none z-0" />

      <motion.div
        className="fixed w-[500px] h-[500px] bg-[#00FFFF]/[0.05] rounded-full blur-[100px] pointer-events-none z-[1]"
        animate={{
          x: mousePos.x - 250,
          y: mousePos.y - 250,
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 60 }}
      />
      <motion.div
        className="fixed w-[300px] h-[300px] bg-[#BF00FF]/[0.05] rounded-full blur-[80px] pointer-events-none z-[1]"
        animate={{
          x: mousePos.x - 150,
          y: mousePos.y - 150,
        }}
        transition={{ type: 'spring', damping: 45, stiffness: 50, delay: 0.05 }}
      />


      <div className="fixed left-6 top-1/2 -translate-y-1/2 h-1/2 w-[1px] bg-white/5 z-[100] hidden lg:flex flex-col items-center justify-between py-8">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#00FFFF] to-[#BF00FF] origin-top shadow-[0_0_10px_rgba(0,255,255,0.5)]"
          style={{ height: '100%', scaleY }}
        />
        {sectionIndices.map((idx) => (
          <div key={idx} className="relative group flex items-center">
            <span className="absolute left-6 text-[8px] font-mono opacity-0 group-hover:opacity-60 transition-all tracking-widest text-[#00FFFF] whitespace-nowrap">
              LOG_DATA_{idx}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-[#00FFFF] transition-all group-hover:shadow-[0_0_10px_rgba(0,255,255,1)]" />
          </div>
        ))}
      </div>


      <nav className="fixed top-0 left-0 w-full z-[90] px-10 py-8 flex justify-between items-start mix-blend-difference pointer-events-none">
        <div className="flex flex-col gap-1 pointer-events-auto">
          <span className="text-[10px] font-tech tracking-[0.4em] text-[#00FFFF]">📍 Uzbekistan</span>
          <span className="text-[8px] font-mono uppercase tracking-widest">Portfolio</span>
        </div>

        <div className="flex flex-col items-center pointer-events-auto cursor-pointer group">
          <h1 className="text-2xl font-tech font-bold tracking-[-0.1em] group-hover:tracking-[0.2em] transition-all duration-700 text-white">
          <span className="text-red-400">.</span>Shokhjakhon<span className="text-red-400">.</span>
          </h1>
          <div className="h-[1px] w-0 group-hover:w-full bg-[#00FFFF] transition-all duration-700 shadow-[0_0_8px_rgba(0,255,255,0.5)]" />
        </div>

        <div className="flex flex-col items-end gap-1 pointer-events-auto text-right">
          <span className="text-[10px] font-tech tracking-[0.4em] text-blue-300">STATUS</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_12px_rgba(0,255,255,0.8)]" />
            <span className="text-[9px] font-tech tracking-widest text-green-300">Live</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {children}
      </main>

     
    </div>
  );
};
