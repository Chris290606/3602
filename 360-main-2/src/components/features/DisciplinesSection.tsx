"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const disciplines = [
    { id: "vfx", label: "Visual Effects", color: "bg-purple-500" },
    { id: "fashion", label: "Fashion", color: "bg-emerald-500" },
    { id: "advertising", label: "Advertising", color: "bg-blue-500" },
    { id: "photography", label: "Photography", color: "bg-orange-500" },
    { id: "concepting", label: "Concepting", color: "bg-yellow-500" },
    { id: "branding", label: "Branding", color: "bg-pink-500" },
    { id: "motion", label: "Motion", color: "bg-red-500" },
    { id: "architecture", label: "Architecture", color: "bg-cyan-500" },
];

export function DisciplinesSection() {
    const [activeId, setActiveId] = useState<string | null>(null);

    // default to first item for mobile or initial state
    const activeItem = disciplines.find((d) => d.id === activeId) || disciplines[0];

    return (
        <section className="relative w-full py-32 bg-[#050505]">
            <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row gap-20">

                {/* Left: List */}
                <div className="flex-1 flex flex-col justify-center space-y-2">
                    <h2 className="text-sm text-neutral-500 uppercase tracking-widest mb-8">Capabilities</h2>
                    {disciplines.map((item) => (
                        <motion.div
                            key={item.id}
                            onHoverStart={() => setActiveId(item.id)}
                            className="group cursor-pointer flex items-center justify-between"
                        >
                            <span
                                className={`text-4xl md:text-6xl font-bold transition-all duration-300 ${activeId === item.id ? 'text-white translate-x-4' : 'text-neutral-800 hover:text-neutral-600'
                                    }`}
                            >
                                {item.label}
                            </span>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: activeId === item.id ? 1 : 0, x: activeId === item.id ? 0 : -20 }}
                                className="hidden md:block"
                            >
                                <ArrowRight className="text-white w-8 h-8" />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Right: Preview (Sticky) */}
                <div className="flex-1 relative h-[500px] hidden md:block">
                    <div className="sticky top-32 w-full h-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeItem.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.1 }}
                                transition={{ duration: 0.4 }}
                                className={`absolute inset-0 rounded-3xl ${activeItem.color}/20 border border-white/10 overflow-hidden`}
                            >
                                {/* Simulated Image Content */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-black/80`} />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className={`w-32 h-32 rounded-full ${activeItem.color} blur-[100px] opacity-50`} />
                                    <h3 className="relative z-10 text-3xl font-bold text-white tracking-widest uppercase">{activeItem.label}</h3>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </section>
    );
}
