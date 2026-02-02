import AboutStat from "./AboutStat";

const AboutCreator = () => {
    return (
        <section className="py-60 px-6 md:px-24">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-start">
                <div className="lg:w-1/2">
                    <p className="text-[10px] font-mono-ui uppercase text-[#00F6FF] tracking-[0.5em] mb-8">Personnel File</p>
                    <h2 className="text-6xl md:text-9xl font-black tracking-tighter italic uppercase leading-[0.85] mb-12">
                        SHOKHRUKH<br />ABDUVOKHIDOV
                    </h2>
                    <p className="text-2xl font-light text-white/60 leading-relaxed italic max-w-2xl mb-12">
                        Visionary Digital Designer & Developer based in Uzbekistan. I build high-fidelity interfaces that move people. Interfaces are storytelling, and pixels are the narrative.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/5 pt-12">
                        <AboutStat label="Experience" value="8+ YRS" />
                        <AboutStat label="Projects" value="120+" />
                        <AboutStat label="Location" value="UZB" />
                    </div>
                </div>
                <div className="lg:w-1/2 aspect-[4/5] rounded-[40px] glass-panel overflow-hidden relative group">
                    <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000"
                        className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-[2s]"
                        alt="Creator Portrait"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                    <div className="absolute bottom-10 left-10 p-8 glass-panel rounded-3xl border-white/10">
                        <span className="text-[10px] font-mono-ui uppercase text-[#A855F7] tracking-widest block mb-1">Focus Mode</span>
                        <span className="text-xl font-black uppercase italic">CREATIVE ENGINEERING</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutCreator