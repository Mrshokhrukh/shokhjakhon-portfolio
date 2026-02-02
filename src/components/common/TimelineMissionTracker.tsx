import { motion } from "framer-motion"

const TimelineMissionTracker = () => {
    const stages = [
        { n: '01', t: 'Discovery', d: 'In-depth audit and cinematic world-building to define the project DNA.' },
        { n: '02', t: 'Define', d: 'Visual art direction and editorial frameworks for high-end luxury feel.' },
        { n: '03', t: 'Design', d: 'Handcrafting pixel-perfect interactive panels with cinematic purpose.' },
        { n: '04', t: 'Develop', d: 'Next-gen engineering with buttery smooth motion and robust performance.' },
        { n: '05', t: 'Deliver', d: 'Final mission launch and global impact monitoring for sustained growth.' }
    ];

    return (
        <section className="py-60 px-6 md:px-24">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-black mb-32 tracking-tighter italic uppercase">MISSION TRACKER</h2>
                <div className="relative">
                    <div className="absolute left-[39px] top-0 w-[1px] h-full bg-white/5" />
                    <div className="space-y-32">
                        {stages.map((s, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="relative pl-24 group"
                            >
                                <div className="absolute left-0 top-0 w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center font-black italic text-xl group-hover:border-[#00F6FF] transition-all duration-700">
                                    {s.n}
                                </div>
                                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">{s.t}</h3>
                                <p className="text-white/40 leading-relaxed font-light italic max-w-lg">{s.d}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};


export default TimelineMissionTracker