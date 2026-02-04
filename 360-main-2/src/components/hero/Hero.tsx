"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HeroNodeGraph } from "./HeroNodeGraph";

export function Hero() {
    return (
        <section className="relative min-h-[140vh] w-full flex flex-col items-center overflow-hidden pt-32 pb-20">
            <HeroNodeGraph />

            {/* Background Ambient */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/20 blur-[150px] rounded-full pointer-events-none" />

            <div className="z-10 container px-4 md:px-6 relative flex flex-col items-center text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-900/10 px-4 py-1.5 text-sm font-medium text-emerald-400 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                >
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
                    Praktické školení – 90% praxe, 10% teorie
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white mb-6 text-balance leading-[0.9]"
                >
                    AI Marketing <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 animate-gradient-x">
                        360°
                    </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl mx-auto text-xl md:text-2xl text-neutral-300 font-light mb-12 text-balance leading-relaxed"
                >
                    Marketingová revoluce začíná tady. Nauč se vytvářet kampaně <span className="text-white font-semibold">3× rychleji</span> s umělou inteligencí.
                    Od strategie po realizaci – vše v jednom školení.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
                >
                    <button className="h-14 px-8 rounded-full bg-white text-black text-lg font-bold hover:bg-gray-200 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                        Rezervovat místo
                        <ArrowUpRight className="w-5 h-5" />
                    </button>
                    <button className="h-14 px-8 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300 flex items-center gap-2 group">
                        <span>Stáhnout program (PDF)</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
                    </button>
                </motion.div>

                {/* Video / Visual Anchor - "Holodeck" Frame */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, rotateX: 20 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 1.2, delay: 0.6, ease: "circOut" }}
                    className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group perspective-[1000px]"
                >
                    <div className="absolute inset-0 bg-neutral-900/80 backdrop-blur-sm z-0" />

                    {/* Placeholder for Video - using gradient for now */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-black z-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-1000">
                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 cursor-pointer group/play hover:bg-white/20 transition-all">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1 group-hover/play:scale-110 transition-transform" />
                        </div>
                    </div>

                    {/* Overlay Tech Lines */}
                    <div className="absolute inset-0 border-[0.5px] border-white/5 z-20 pointer-events-none rounded-3xl" />
                    <div className="absolute bottom-6 left-6 z-20 flex gap-4">
                        <div className="px-3 py-1 rounded-md bg-black/60 border border-white/10 text-xs font-mono text-white/60 backdrop-blur-md uppercase tracking-wide">
                            AI Marketing 360 v2.0
                        </div>
                    </div>
                </motion.div>

                {/* Benefits Grid - Floating Cards Overlapping Bottom */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mt-12 text-left">
                    {[
                        { title: "Rychlost", text: "Kampaň za 3 hodiny místo 3 dnů", icon: "🚀" },
                        { title: "Úspora", text: "Ušetříš desetitisíce za agentury", icon: "💰" },
                        { title: "Nástroje", text: "15+ AI tools pro reálnou praxi", icon: "🛠️" },
                        { title: "Materiály", text: "Hotové šablony promptů a playbook", icon: "📚" }
                    ].map((benefit, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 + i * 0.1 }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors backdrop-blur-sm group"
                        >
                            <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:scale-110 origin-left transform">{benefit.icon}</div>
                            <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                            <p className="text-sm text-neutral-400 leading-relaxed font-light">{benefit.text}</p>
                        </motion.div>
                    ))}
                </div>

            </div>

            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none" />
        </section>
    );
}
