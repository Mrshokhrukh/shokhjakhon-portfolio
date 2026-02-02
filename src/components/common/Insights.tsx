
import React from 'react';
import { motion } from 'framer-motion';

const posts = [
  { title: "DESIGNING WITH EMOTION", date: "02.25", cat: "Theory" },
  { title: "MOTION AS STORYTELLING", date: "01.25", cat: "Motion" },
  { title: "FUTURE OF INTERFACES", date: "12.24", cat: "Tech" }
];

 const Insights: React.FC = () => {
  return (
    <section className="py-48 px-10 max-w-[1800px] mx-auto border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
        <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase leading-none">
          EDITORIAL<br />INSIGHTS.
        </h2>
        <span className="text-[10px] font-tech opacity-40 tracking-[0.5em] uppercase pb-2">The Digital Perspective</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {posts.map((post, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group cursor-pointer border-b border-white/10 pb-12 hover:border-white transition-colors"
          >
            <div className="aspect-[4/3] rounded-3xl bg-white/5 overflow-hidden mb-8">
              <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-[9px] font-mono opacity-40 uppercase tracking-widest">
                <span>{post.cat}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-2xl font-display font-bold group-hover:italic transition-all uppercase tracking-tight leading-none">
                {post.title}
              </h3>
              <p className="text-sm opacity-30 leading-relaxed font-light line-clamp-2">
                Exploring the intersection of human psychology and digital interactions in the modern age.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Insights