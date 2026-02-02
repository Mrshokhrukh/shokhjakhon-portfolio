import { Feather, Monitor, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import ServicePriceCard from "./ServicePriceCard";

const ServicePriceSection = () => {
    return (
        <section className="py-40 px-6 md:px-24">

            <div className="mb-40">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <p className="text-[10px] font-mono-ui uppercase text-[#00F6FF] tracking-[0.5em] mb-4">Package 01</p>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter italic uppercase">BRAND GUIDELINES</h2>
                        <p className="text-white/40 mt-4 max-w-lg font-light">Luxury identity systems for premium brands looking for perfection.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
                    <ServicePriceCard
                        title="BASIC"
                        price="$99"
                        features={['Logo usage rules', 'Colors & typography', 'PDF (5–7 pages)']}
                        icon={<Feather size={24} />}
                    />
                    <ServicePriceCard
                        title="ADVANCED"
                        price="$149"
                        features={['Complete brand guidelines', 'Visual examples', 'Social media design system', 'PDF (12–15 pages)']}
                        icon={<ShieldCheck size={24} />}
                        accent="purple"
                    />
                </div>
            </div>

            <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <p className="text-[10px] font-mono-ui uppercase text-[#A855F7] tracking-[0.5em] mb-4">Package 02</p>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter italic uppercase">SOCIAL MEDIA DESIGN</h2>
                        <p className="text-white/40 mt-4 max-w-lg font-light">Content systems that feel like a high-fashion luxury campaign.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ServicePriceCard
                        title="Starter Pack"
                        price="$70"
                        features={['Social media design materials', '10 visual assets', '1 unified visual style', 'Brand-aligned design']}
                        icon={<Monitor size={20} />}
                    />
                    <ServicePriceCard
                        title="Growth Pack"
                        price="$130"
                        features={['Social media design materials', '20 visual assets', 'Content visual system', 'Target-focused designs', 'Platform-ready formats']}
                        icon={<TrendingUp size={20} />}
                        isPopular
                        accent="purple"
                    />
                    <ServicePriceCard
                        title="Pro Pack"
                        price="$200"
                        features={['Social media design materials', '35 visual assets', 'Advanced visual system', 'Conversion-focused designs', 'Priority delivery', 'Unlimited revisions']}
                        icon={<Zap size={20} />}
                    />
                </div>
            </div>
        </section>
    );
};

export default ServicePriceSection