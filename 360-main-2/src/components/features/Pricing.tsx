"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export function Pricing() {
    return (
        <section className="relative py-32 bg-black overflow-hidden perspective-[1000px]">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, rotateX: 20, y: 100 }}
                    whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    {/* The Card */}
                    <div className="relative rounded-[40px] p-1 bg-gradient-to-b from-white/20 to-white/0 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-purple-500/20 blur-xl opacity-50" />

                        <div className="relative rounded-[36px] bg-[#0A0A0A] p-8 md:p-16 border border-white/5 overflow-hidden">

                            {/* Inner Grid Texture */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

                            <div className="relative flex flex-col md:flex-row gap-12 items-center">

                                {/* Left: The Offer */}
                                <div className="flex-1 space-y-8 text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                                        <Sparkles className="w-4 h-4" />
                                        <span>Limitovaná Kapacita</span>
                                    </div>

                                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none">
                                        Staň se <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-400">
                                            AI Architektem
                                        </span>
                                    </h2>

                                    <p className="text-lg text-neutral-400 leading-relaxed max-w-md">
                                        Přestaň o AI jen číst. Začni ji ovládat. Kompletní 8-týdenní transformace tvé kariéry.
                                    </p>

                                    <div className="flex flex-col gap-4 pt-4">
                                        <button className="group relative w-full md:w-auto px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-transform active:scale-95 hover:scale-105">
                                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg" />
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                Rezervovat Místo <ArrowRight className="w-5 h-5" />
                                            </span>
                                        </button>
                                        <p className="text-xs text-neutral-500 text-center md:text-left flex items-center justify-center md:justify-start gap-2">
                                            <ShieldCheck className="w-3 h-3" /> 100% Garance spokojenosti
                                        </p>
                                    </div>
                                </div>

                                {/* Right: The Value Stack */}
                                <div className="flex-1 w-full bg-white/5 rounded-3xl p-8 border border-white/5 backdrop-blur-sm">
                                    <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-center md:text-left opacity-80">
                                        Co získáš v balíčku
                                    </h3>
                                    <ul className="space-y-4">
                                        {[
                                            "8 týdnů intenzivního vedení",
                                            "Doživotní přístup k materiálům",
                                            "Vlastní AI Portfolio projektů",
                                            "Sada 100+ premium promptů",
                                            "Certifikace absolventa",
                                            "VIP Komunita absolventů"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-4 text-neutral-300">
                                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                                    <Check className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm md:text-base font-medium">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
