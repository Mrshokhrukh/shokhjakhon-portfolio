const AboutStat = ({ label, value }: any) => (
    <div>
        <div className="text-4xl font-black italic tracking-tighter mb-1 uppercase">{value}</div>
        <div className="text-[10px] font-mono-ui uppercase text-white/30 tracking-widest">{label}</div>
    </div>
);

export default AboutStat