"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { carData } from "@/data/carData";
import clsx from "clsx";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -50]);
    const heroPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.33 ? "auto" : "none"));

    // Phase 2: Design (33% - 66%)
    const designOpacity = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [0, 1, 1, 0]);
    const designX = useTransform(scrollYProgress, [0.33, 0.4], [-50, 0]);
    const designPointerEvents = useTransform(scrollYProgress, (v) =>
        v > 0.33 && v < 0.66 ? "auto" : "none"
    );

    // Phase 3: Engine (66% - 100%)
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 0.75], [50, 0]);
    const enginePointerEvents = useTransform(scrollYProgress, (v) => (v > 0.66 ? "auto" : "none"));

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center">
            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
            >
                <span className="font-rajdhani text-pagani-gold tracking-[0.5em] text-sm md:text-base mb-4 uppercase">
                    Automotive Artistry
                </span>
                <h1 className="font-orbitron text-5xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                    {carData.name}
                </h1>
                <div className="flex flex-col items-center gap-2 mb-12">
                    <span className="font-rajdhani text-2xl text-white/80">{carData.price}</span>
                    <div className="w-12 h-[1px] bg-pagani-gold/50" />
                </div>
                <button className="px-8 py-3 bg-transparent border border-white/20 hover:border-pagani-gold hover:bg-pagani-gold/10 transition-all duration-300 group">
                    <span className="font-rajdhani uppercase tracking-widest text-sm group-hover:text-pagani-gold transition-colors">
                        Discover
                    </span>
                </button>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, x: designX, pointerEvents: designPointerEvents }}
                className="absolute left-0 top-0 h-full w-full md:w-1/3 flex flex-col justify-center p-12 md:pl-24 bg-gradient-to-r from-pagani-black/80 to-transparent"
            >
                <div className="border-l-2 border-pagani-gold/50 pl-6 space-y-4">
                    <h2 className="font-orbitron text-4xl md:text-6xl text-white uppercase mb-4">
                        Design
                    </h2>
                    <p className="font-rajdhani text-lg text-gray-300 leading-relaxed max-w-md">
                        {carData.description}
                    </p>
                    <div className="pt-4 flex gap-4">
                        <div className="flex flex-col">
                            <span className="text-xs text-pagani-gold tracking-widest uppercase mb-1">Weight</span>
                            <span className="font-orbitron text-xl">{carData.weight}</span>
                        </div>
                        <div className="w-[1px] h-10 bg-white/20" />
                        <div className="flex flex-col">
                            <span className="text-xs text-pagani-gold tracking-widest uppercase mb-1">Body</span>
                            <span className="font-orbitron text-xl">Carbo-Titanium</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY, pointerEvents: enginePointerEvents }}
                className="absolute right-0 top-0 h-full w-full md:w-1/3 flex flex-col justify-center p-12 md:pr-24 items-end text-right bg-gradient-to-l from-pagani-black/80 to-transparent"
            >
                <div className="border-r-2 border-pagani-gold/50 pr-6 space-y-6">
                    <h2 className="font-orbitron text-4xl md:text-6xl text-white uppercase">
                        Performance
                    </h2>

                    <div className="space-y-6">
                        <SpecItem label="Engine" value={carData.engine} />
                        <SpecItem label="Power" value={carData.horsepower} />
                        <SpecItem label="Torque" value={carData.torque} />
                        <SpecItem label="0-100 km/h" value={carData.acceleration} />
                        <SpecItem label="Top Speed" value={carData.topSpeed} />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function SpecItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col items-end">
            <span className="text-xs text-pagani-gold tracking-widest uppercase mb-1">{label}</span>
            <span className="font-orbitron text-xl md:text-2xl">{value}</span>
        </div>
    );
}
