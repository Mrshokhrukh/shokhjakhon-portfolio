import React from 'react'
import { SERVICES } from '../../constants'
import { motion } from "framer-motion";
import { ArrowDownRight } from 'lucide-react';

const ServiceStepsProccess = () => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES.map((service, i) => (
                    <motion.div
                        key={service.id}
                        whileHover={{ y: -10 }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-10 min-h-[400px] flex flex-col justify-between group relative overflow-hidden"
                    >
                        <div className="absolute -right-10 -bottom-10 text-[10rem] font-black text-white/5 group-hover:text-[#00F6FF]/10 transition-colors">
                            {service.number}
                        </div>
                        <div className="text-[10px] font-black text-[#00F6FF] mb-4 tracking-widest">PHASE {service.number}</div>
                        <h3 className="text-3xl font-black mb-6 headline">{service.title}</h3>
                        <p className="text-sm text-white/50 leading-relaxed">
                            Merging deep strategic insight with cutting-edge aesthetics to build world-class digital brands.
                        </p>
                        <motion.div
                            className="mt-10 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"
                        >
                            <ArrowDownRight size={18} />
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default ServiceStepsProccess