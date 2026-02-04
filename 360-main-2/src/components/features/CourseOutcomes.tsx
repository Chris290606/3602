"use client";

import { Package, Palette, Rocket, BarChart3, GraduationCap, ArrowUpRight, Check } from "lucide-react";

export function CourseOutcomes() {
    return (
        <section className="py-32 w-full bg-[#030303] relative overflow-hidden">

            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
                        Tvůj Digitální <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
                            Arzenál
                        </span>
                    </h2>
                    <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                        Tohle není jen školení. Je to kompletní upgrade tvého marketingového stacku.
                    </p>
                </div>

                {/* BENTO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">

                    {/* CARD 1: PLAYBOOK (Large - 2x2) */}
                    <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-blue-500/50 transition-colors duration-500 min-h-[400px] flex flex-col">
                        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute top-0 right-0 p-24 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative h-full p-8 md:p-12 flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start mb-8">
                                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                                    <Package className="w-8 h-8" />
                                </div>
                                <div className="text-xs font-mono text-blue-500/50 uppercase tracking-widest border border-blue-500/20 px-2 py-1 rounded">
                                    CORE ASSET
                                </div>
                            </div>

                            <div>
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">AI Marketing Playbook</h3>
                                <p className="text-neutral-400 mb-8 max-w-md">
                                    Tvoje nová bible. 100+ ověřených promptů, cheat sheety pro každý nástroj a workflows krok za krokem.
                                </p>
                                <ul className="space-y-3">
                                    {["100+ Promptů", "Detailní Workflows", "Cheat Sheety"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-white/80">
                                            <Check className="w-4 h-4 text-blue-500" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* CARD 2: CAMPAIGN (Tall - 1x2) */}
                    <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-orange-500/50 transition-colors duration-500 min-h-[400px] flex flex-col">
                        <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative h-full p-8 flex flex-col z-10">
                            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 w-fit mb-6">
                                <Rocket className="w-8 h-8" />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-2">Launch Kampaň</h3>
                            <p className="text-neutral-400 text-sm mb-6">Odcházíš s hotovou kampaní připravenou ke spuštění.</p>

                            <div className="mt-auto space-y-2">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-xs text-neutral-300">
                                    Landing Page Copy
                                </div>
                                <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-xs text-neutral-300">
                                    Ad Creatives
                                </div>
                                <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-xs text-neutral-300">
                                    Email Sequence
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CARD 3: PORTFOLIO (1x1) */}
                    <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-purple-500/50 transition-colors duration-500 min-h-[200px] flex flex-col justify-center items-center text-center">
                        <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative p-8 z-10">
                            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mb-4 mx-auto text-purple-400">
                                <Palette className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">Portfolio</h3>
                            <p className="text-xs text-neutral-400">Mini brandbook & vizuální identita</p>
                        </div>
                    </div>

                    {/* CARD 4: STRATEGY (1x1) */}
                    <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-green-500/50 transition-colors duration-500 min-h-[200px] flex flex-col justify-center items-center text-center">
                        <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative p-8 z-10">
                            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-4 mx-auto text-green-400">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">Strategie</h3>
                            <p className="text-xs text-neutral-400">Transformační plán na míru</p>
                        </div>
                    </div>

                    {/* CARD 5: CERTIFICATE (Full Width) */}
                    <div className="md:col-span-4 relative group overflow-hidden rounded-3xl bg-gradient-to-r from-neutral-900/40 to-neutral-800/40 border border-white/10 hover:border-amber-500/50 transition-colors duration-500 min-h-[120px] flex items-center">
                        <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative p-8 flex flex-col md:flex-row items-center justify-between gap-6 w-full z-10">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                                    <GraduationCap className="w-8 h-8" />
                                </div>
                                <div className="text-left">
                                    <h3 className="text-xl font-bold text-white">Oficiální Certifikát</h3>
                                    <p className="text-sm text-neutral-400">Potvrzení tvých nových kompetencí pro LinkedIn</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-white text-sm font-medium">
                                Zobrazit náhled <ArrowUpRight className="w-4 h-4" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
