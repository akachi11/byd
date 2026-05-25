import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BYDModel } from "./AllModelsPage";
import { useParams } from "react-router-dom";
import { MODELS } from "../data/models";

interface ModelDetailsPageProps {
    model: BYDModel;
    onBack: () => void;
}

const SERIES_COLORS: Record<string, string> = {
    Ocean: "#0EA5E9",
    Dynasty: "#F97316",
    Yangwang: "#8B5CF6",
    Denza: "#10B981"
};

const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

function QuoteModal({ model, variant, onClose }: { model: BYDModel; variant: number; onClose: () => void }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                className="w-full max-w-lg rounded-2xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 p-8 backdrop-blur-xl"
            >
                {!submitted ? (
                    <>
                        <h2 className="text-2xl font-light tracking-wide mb-2">Request a Quote</h2>
                        <p className="text-white/50 text-sm mb-6">{model.name} • {model.variants[variant].name}</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                            />
                            <input
                                type="text"
                                placeholder="Country"
                                value={form.country}
                                onChange={(e) => setForm({ ...form, country: e.target.value })}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                            />
                            <textarea
                                placeholder="Message"
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none h-24"
                            />

                            <motion.button
                                type="submit"
                                className="w-full py-3 rounded-lg font-medium text-white transition-all"
                                style={{ background: model.color }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send Request
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={onClose}
                                className="w-full py-2 rounded-lg font-medium text-white/60 hover:text-white transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Close
                            </motion.button>
                        </form>
                    </>
                ) : (
                    <div className="text-center space-y-4">
                        <div className="text-4xl">✓</div>
                        <h3 className="text-xl font-light">Quote Request Sent!</h3>
                        <p className="text-white/50">We'll be in touch within 24 hours.</p>
                        <motion.button
                            onClick={onClose}
                            className="w-full py-2 rounded-lg font-medium text-white mt-6"
                            style={{ background: model.color }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Close
                        </motion.button>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}

export default function ModelDetailsPage() {
    const [activeVariant, setActiveVariant] = useState(0);
    const [activeGallery, setActiveGallery] = useState(0);
    const [quoteOpen, setQuoteOpen] = useState(false);

    const { id } = useParams()

    const model: BYDModel = MODELS.find(m => m.id === id) as BYDModel;

    const selectedVariant = model.variants[activeVariant];

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header Navigation */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/5 py-4"
            >
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium"
                            style={{ background: SERIES_COLORS[model.series] + "20", color: SERIES_COLORS[model.series] }}>
                            {model.series} Series
                        </span>
                        <span className="text-white/50">/</span>
                        <span>{model.name}</span>
                    </div>
                    <div className="w-20" />
                </div>
            </motion.div>

            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative h-96 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
                <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                <div className="absolute inset-0 flex items-end justify-between p-8">
                    <div>
                        <h1 className="text-5xl font-light tracking-wider mb-2">{model.name}</h1>
                        <p className="text-lg text-white/60">{model.tagline}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-white/50 mb-2">Starting from</div>
                        <div className="text-4xl font-light" style={{ color: model.color }}>
                            {fmt(Math.min(...model.variants.map((v: any) => v.startingPriceUSD)))}
                        </div>
                        <motion.button
                            className="mt-4 px-6 py-2 rounded-lg font-medium text-white"
                            style={{ background: model.color }}
                            onClick={() => setQuoteOpen(true)}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Request Quote
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Gallery */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="relative rounded-xl overflow-hidden h-64 md:h-96">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={activeGallery}
                            src={model.gallery[activeGallery]}
                            alt="Gallery"
                            className="w-full h-full object-cover"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                    </AnimatePresence>
                    <div className="absolute bottom-4 right-4 flex gap-2">
                        {model.gallery.map((_, i) => (
                            <motion.button
                                key={i}
                                className={`w-2 h-2 rounded-full transition-all ${activeGallery === i ? "w-8" : "bg-white/30"
                                    }`}
                                style={activeGallery === i ? { background: model.color } : {}}
                                onClick={() => setActiveGallery(i)}
                                whileHover={{ scale: 1.2 }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <motion.div
                className="max-w-7xl mx-auto px-4 py-12 border-t border-white/5"
            >
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    {[
                        { label: "0–100 km/h", value: `${selectedVariant.acceleration0to100s}s` },
                        { label: "Top Speed", value: `${selectedVariant.topSpeedKmh} km/h` },
                        { label: "Range", value: `${selectedVariant.rangeKm} km` },
                        { label: "Power", value: `${selectedVariant.powerHp} hp` },
                        { label: "Torque", value: `${selectedVariant.torqueNm} Nm` },
                        { label: "Battery", value: `${selectedVariant.batteryKwh} kWh` },
                    ].map((s) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center"
                        >
                            <div className="font-semibold text-lg" style={{ color: model.color }}>{s.value}</div>
                            <div className="text-xs text-white/50 mt-1">{s.label}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Variants Selection */}
            <div className="max-w-7xl mx-auto px-4 py-12 border-t border-white/5">
                <h2 className="text-2xl font-light tracking-wide mb-6">Choose Your Variant</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {model.variants.map((v, i) => (
                        <motion.button
                            key={v.name}
                            className={`text-left p-6 rounded-xl border transition-all ${activeVariant === i
                                ? "border-white/30 bg-white/5"
                                : "border-white/10 bg-white/5 hover:bg-white/10"
                                }`}
                            style={activeVariant === i ? { borderColor: model.color, backgroundColor: model.color + "12" } : {}}
                            onClick={() => setActiveVariant(i)}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <h3 className="font-medium text-lg mb-3">{v.name}</h3>
                            <div className="space-y-2 text-sm text-white/60">
                                <div className="flex justify-between">
                                    <span>Battery</span>
                                    <span className="font-medium text-white">{v.batteryKwh} kWh</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Power</span>
                                    <span className="font-medium text-white">{v.powerHp} hp</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Range</span>
                                    <span className="font-medium text-white">{v.rangeKm} km</span>
                                </div>
                                <div className="pt-3 border-t border-white/10 flex justify-between">
                                    <span>Starting Price</span>
                                    <span className="font-semibold" style={{ color: model.color }}>{fmt(v.startingPriceUSD)}</span>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Description & Features */}
            <div className="max-w-7xl mx-auto px-4 py-12 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-light tracking-wide mb-4">About</h2>
                        <p className="text-white/70 leading-relaxed mb-8">{model.description}</p>

                        <h3 className="text-lg font-light tracking-wide mb-4">Specifications</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-white/50">Series</span>
                                <div className="font-medium mt-1" style={{ color: SERIES_COLORS[model.series] }}>{model.series}</div>
                            </div>
                            <div>
                                <span className="text-white/50">Segment</span>
                                <div className="font-medium mt-1">{model.segment}</div>
                            </div>
                            <div>
                                <span className="text-white/50">Seating</span>
                                <div className="font-medium mt-1">{model.seatingCapacity} seats</div>
                            </div>
                            <div>
                                <span className="text-white/50">Boot</span>
                                <div className="font-medium mt-1">{model.trunkLiters} L</div>
                            </div>
                        </div>

                        <h3 className="text-lg font-light tracking-wide mt-8 mb-4">Dimensions</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-white/50">Length</span>
                                <div className="font-medium mt-1">{model.dimensions.length} mm</div>
                            </div>
                            <div>
                                <span className="text-white/50">Width</span>
                                <div className="font-medium mt-1">{model.dimensions.width} mm</div>
                            </div>
                            <div>
                                <span className="text-white/50">Height</span>
                                <div className="font-medium mt-1">{model.dimensions.height} mm</div>
                            </div>
                            <div>
                                <span className="text-white/50">Wheelbase</span>
                                <div className="font-medium mt-1">{model.dimensions.wheelbase} mm</div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-light tracking-wide mb-4">Key Features</h3>
                        <div className="space-y-3">
                            {model.keyFeatures.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: model.color }} />
                                    <p className="text-white/70 text-sm">{f}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl p-8 text-center"
                    style={{ background: model.color + "12", borderColor: model.color + "30" }}
                >
                    <h2 className="text-3xl font-light tracking-wide mb-2">Ready to drive the future?</h2>
                    <p className="text-white/60 mb-6">
                        The {model.name} starts from <strong style={{ color: model.color }}>{fmt(Math.min(...model.variants.map((v: any) => v.startingPriceUSD)))}</strong>. Request a personalised quote today.
                    </p>
                    <motion.button
                        className="px-8 py-3 rounded-lg font-medium text-white"
                        style={{ background: model.color }}
                        onClick={() => setQuoteOpen(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Get Quote
                    </motion.button>
                </motion.div>
            </div>

            {/* Footer spacing */}
            <div className="h-20" />

            {/* Quote Modal */}
            <AnimatePresence>
                {quoteOpen && (
                    <QuoteModal
                        model={model}
                        variant={activeVariant}
                        onClose={() => setQuoteOpen(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
