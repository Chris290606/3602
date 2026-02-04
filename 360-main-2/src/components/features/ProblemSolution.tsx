"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { X, Check, Clock, Zap, Brain, TrendingUp, AlertCircle, Coins, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProblemSolution() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <section ref={containerRef} className="relative w-full py-32 overflow-hidden bg-neutral-950">

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Header */}
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6"
                    >
                        Stíháš všechno, co marketing <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-white">
                            v roce 2026 vyžaduje?
                        </span>
                    </motion.h2>
                </div>

                {/* Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 relative max-w-6xl mx-auto">

                    {/* PROBLEM SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative p-8 md:p-12 rounded-3xl lg:rounded-r-none bg-red-950/20 border border-red-500/10 backdrop-blur-sm overflow-hidden group"
                    >
                        {/* Background Noise/Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-50" />
                        <div className="absolute top-0 right-0 p-32 bg-red-600/5 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500">
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-red-100/90 uppercase tracking-widest">Bez AI</h3>
                            </div>

                            <ul className="space-y-6">
                                {[
                                    { text: "Tvorba jednoho vizuálu trvá hodiny", icon: Clock },
                                    { text: "Copywriting pro kampaň zabere celý den", icon: Layers },
                                    { text: "Analýza dat je časově náročná a nepřesná", icon: Brain },
                                    { text: "Agentury stojí desítky tisíc měsíčně", icon: Coins },
                                    { text: "Konkurence tě předbíhá v rychlosti a inovaci", icon: TrendingUp },
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-red-100/60 group-hover:text-red-100/80 transition-colors">
                                        <X className="w-5 h-5 text-red-500 mt-1 shrink-0" />
                                        <span className="text-lg font-light leading-relaxed">{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* VS BADGE (Absolute Center) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:flex items-center justify-center w-16 h-16 rounded-full bg-black border border-white/10 shadow-2xl">
                        <span className="text-lg font-black text-white/20 italic">VS</span>
                    </div>


                    {/* SOLUTION SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative p-8 md:p-12 rounded-3xl lg:rounded-l-none bg-emerald-950/20 border border-emerald-500/20 backdrop-blur-md overflow-hidden group shadow-[0_0_50px_rgba(16,185,129,0.05)]"
                    >
                        {/* Highlights */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-green-400" />
                        <div className="absolute inset-0 bg-gradient-to-bl from-emerald-900/10 to-transparent opacity-50" />
                        <div className="absolute bottom-0 left-0 p-32 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-white uppercase tracking-widest">S AI Marketing 360°</h3>
                            </div>

                            <ul className="space-y-6">
                                {[
                                    { text: "Vizuály vytvoříš za 5 minut", highlight: "5 minut" },
                                    { text: "Texty pro celý měsíc máš hotové za 1 hodinu", highlight: "1 hodinu" },
                                    { text: "AI ti analyzuje data a navrhne optimalizace", highlight: "analyzuje" },
                                    { text: "Všechno zvládneš sám – bez velkého týmu", highlight: "sám" },
                                    { text: "Budeš rychlejší než 95% konkurence", highlight: "95% konkurence" },
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-emerald-50 group-hover:text-white transition-colors">
                                        <div className="mt-1 p-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/50">
                                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                                        </div>
                                        <span className="text-lg font-light leading-relaxed">
                                            {item.text.split(item.highlight).map((part, idx, arr) => (
                                                <span key={idx}>
                                                    {part}
                                                    {idx < arr.length - 1 && <span className="font-bold text-emerald-400">{item.highlight}</span>}
                                                </span>
                                            ))}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                </div>

                {/* Final Punchline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-neutral-500 text-sm italic tracking-wide uppercase">Výsledek?</p>
                    <p className="text-2xl md:text-3xl text-white font-medium mt-2">Ušetříš stovky hodin a statisíce korun.</p>
                </motion.div>

            </div>
        </section>
    );
}
