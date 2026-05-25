import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

export interface ModelVariant {
    name: string;
    drivetrain: string;
    batteryKwh: number;
    powerHp: number;
    torqueNm: number;
    acceleration0to100s: number;
    topSpeedKmh: number;
    rangeKm: number;
    rangeStandard: string;
    chargingDcKw: number;
    startingPriceUSD: number;
}

export interface BYDModel {
    id: string;
    name: string;
    series: "Ocean" | "Dynasty" | "Yangwang" | "Denza";
    bodyType: string;
    segment: string;
    tagline: string;
    description: string;
    launched: string;
    primaryRegions: string[];
    topRegion: string;
    trunkLiters: number;
    seatingCapacity: number;
    variants: ModelVariant[];
    keyFeatures: string[];
    color: string;
    accentColor: string;
    image: string;
    gallery: string[];
    dimensions: { length: number; width: number; height: number; wheelbase: number };
}

interface AllModelsPageProps {
    models: BYDModel[];
}

const SERIES_COLORS: Record<string, string> = {
    Ocean: "#0EA5E9",
    Dynasty: "#F97316",
    Yangwang: "#8B5CF6",
    Denza: "#10B981"
};

const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

function ModelCard({ model, index, onClick }: { model: BYDModel; index: number; onClick: (model: BYDModel) => void }) {
    const [hovered, setHovered] = useState(false);
    const lowestPrice = Math.min(...model.variants.map((v: any) => v.startingPriceUSD));
    const fastestVariant = model.variants.reduce((a: any, b: any) => a.acceleration0to100s < b.acceleration0to100s ? a : b);
    const bestRange = Math.max(...model.variants.map((v: any) => v.rangeKm));

    return (
        <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.07 }}
            className="group relative w-full overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent p-6 backdrop-blur-sm cursor-pointer"
            onClick={() => onClick(model)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <motion.div
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 -z-10"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${model.color}20, transparent 70%)` }}
            />

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-medium tracking-widest border"
                            style={{ background: SERIES_COLORS[model.series] + "20", color: SERIES_COLORS[model.series], borderColor: SERIES_COLORS[model.series] + "40" }}>
                            {model.series}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-medium text-white/70 border border-white/10 bg-white/5">
                            {model.bodyType}
                        </span>
                    </div>
                    <span className="text-sm text-white/50 font-light">{model.launched}</span>
                </div>

                <div className="relative h-48 overflow-hidden rounded-xl">
                    <motion.img
                        src={model.image}
                        alt={model.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        animate={{ scale: hovered ? 1.06 : 1 }}
                        transition={{ duration: 0.5 }}
                        onError={(e: any) => { (e.target as HTMLImageElement).style.opacity = "0.3"; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                </div>

                <div>
                    <h3 className="text-xl font-light tracking-wide">{model.name}</h3>
                    <p className="text-sm text-white/60 mt-1">{model.tagline}</p>
                </div>

                <div className="pt-2 border-t border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-white/50">Starting from</span>
                        <span className="font-semibold" style={{ color: model.color }}>{fmt(lowestPrice)}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs text-white/60 pt-2">
                        <div>
                            <div className="font-semibold" style={{ color: model.color }}>{fastestVariant.acceleration0to100s}s</div>
                            <div>0–100 km/h</div>
                        </div>
                        <div>
                            <div className="font-semibold" style={{ color: model.color }}>{bestRange} km</div>
                            <div>Range</div>
                        </div>
                        <div>
                            <div className="font-semibold" style={{ color: model.color }}>{model.variants[0].batteryKwh} kWh</div>
                            <div>Battery</div>
                        </div>
                    </div>
                </div>

                <motion.button
                    className="w-full py-2 rounded-lg font-medium text-white transition-all"
                    style={{ background: model.color }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    View Details →
                </motion.button>
            </div>
        </motion.div>
    );
}

export default function AllModelsPage({ models }: AllModelsPageProps) {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    const filters = ["All", "Ocean", "Dynasty", "Yangwang", "Sedan", "SUV", "Hatchback", "Supercar"];
    const filtered = models.filter(m => {
        const matchFilter = filter === "All" || m.series === filter || m.bodyType === filter;
        const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.segment.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <div ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-transparent to-transparent"
                    style={{ y: heroY }}
                />
                <motion.div
                    className="relative z-10 text-center px-4 space-y-6"
                    style={{ opacity: heroOpacity }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-light tracking-wider">The Future is Here</h1>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg text-white/60 max-w-2xl mx-auto"
                    >
                        Explore BYD's electric vehicle lineup. Innovation meets design in every model.
                    </motion.p>
                </motion.div>
            </div>

            {/* Filters and Search */}
            <div className="relative z-20 sticky top-0 bg-black/95 backdrop-blur-md border-b border-white/5 py-6">
                <div className="max-w-7xl mx-auto px-4 space-y-6">
                    <div>
                        <input
                            type="text"
                            placeholder="Search models..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {filters.map(f => (
                            <motion.button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-full font-medium text-sm transition-all ${filter === f
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {f}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Models Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((model, index) => (
                        <ModelCard
                            key={model.id}
                            model={model}
                            index={index}
                            onClick={() => navigate(`/models/${model.id}`)}
                        />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-white/50">No models found matching your criteria.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
