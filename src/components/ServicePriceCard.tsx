import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const ServicePriceCard = ({ title, price, features, icon, isPopular = false, accent = "cyan" }: any) => {
    const accentColor = accent === "cyan" ? "#00F6FF" : "#A855F7";

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className={`group relative p-10 rounded-[40px] glass-card border transition-all duration-700 overflow-hidden flex flex-col ${isPopular ? 'border-[#A855F7]/50 shadow-[0_0_50px_rgba(168,85,247,0.1)] scale-105 z-10' : 'border-white/5'
                }`}
        >
            {isPopular && (
                <div className="absolute top-6 right-8 bg-[#A855F7] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
                    Most Popular
                </div>
            )}

            <div className="relative z-10 flex-1">
                <div
                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 transition-all group-hover:scale-110"
                    style={{ borderColor: isPopular ? '#A855F7' : 'rgba(255,255,255,0.1)' }}
                >
                    <div style={{ color: accentColor }}>{icon}</div>
                </div>

                <h3 className="text-3xl font-black mb-2 uppercase italic tracking-tighter">{title}</h3>
                <div className="flex items-baseline space-x-2 mb-10">
                    <span className="text-5xl font-black" style={{ color: accentColor }}>{price}</span>
                    <span className="text-xs font-mono-ui uppercase text-white/30">/ fixed</span>
                </div>

                <ul className="space-y-4 mb-12">
                    {features.map((f: string, i: number) => (
                        <li key={i} className="flex items-start space-x-3 text-sm text-white/50">
                            <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: accentColor }} />
                            <span className="group-hover:text-white transition-colors">{f}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <motion.button
                whileTap={{ scale: 0.95 }}
                className={`w-full py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all relative overflow-hidden group/btn ${isPopular ? 'bg-[#A855F7] text-white' : 'bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black'
                    }`}
            >
                <span className="relative z-10">Select Sequence</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </motion.button>

            {/* Decorative Glows */}
            <div className={`absolute -bottom-20 -right-20 w-40 h-40 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none`} style={{ backgroundColor: accentColor }} />
        </motion.div>
    );
};


export default ServicePriceCard